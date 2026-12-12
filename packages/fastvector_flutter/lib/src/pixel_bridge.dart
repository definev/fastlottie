import 'dart:async';
import 'dart:typed_data';
import 'dart:ui' as ui;

import 'package:fastvector/fastvector.dart';

/// Flutter image conversion for premultiplied BGRA8888 vector surfaces.
abstract final class FlutterPixelBridge {
  /// Returns an image which the caller must dispose.
  static Future<ui.Image> toImage(PixelBufferSurface surface) async {
    final width = surface.width, height = surface.height;
    if (width == 0 || height == 0) {
      throw ArgumentError('An image requires a nonempty pixel surface');
    }
    if (const bool.fromEnvironment('dart.library.js_interop')) {
      // Web ImageDescriptor.raw routes through a BMP codec that indexes
      // Uint32 pixels by byte stride. Decode premultiplied rows directly.
      final image = Completer<ui.Image>();
      decodeBgra(
        surface.copyBgraBytes(),
        width,
        height,
        image.complete,
        rowBytes: surface.rowStride * 4,
      );
      return image.future;
    }
    final buffer = await ui.ImmutableBuffer.fromUint8List(
      surface.copyBgraBytes(),
    );
    try {
      final descriptor = ui.ImageDescriptor.raw(
        buffer,
        width: width,
        height: height,
        rowBytes: surface.rowStride * 4,
        pixelFormat: ui.PixelFormat.bgra8888,
      );
      try {
        final codec = await descriptor.instantiateCodec();
        try {
          return (await codec.getNextFrame()).image;
        } finally {
          codec.dispose();
        }
      } finally {
        descriptor.dispose();
      }
    } finally {
      buffer.dispose();
    }
  }

  static void decodeBgra(
    Uint8List bytes,
    int width,
    int height,
    void Function(ui.Image) onImage, {
    int? rowBytes,
  }) => ui.decodeImageFromPixels(
    bytes,
    width,
    height,
    ui.PixelFormat.bgra8888,
    onImage,
    rowBytes: rowBytes,
  );

  /// Returns an owned buffer which the caller must dispose.
  static Future<PixelBufferSurface> fromImage(ui.Image image) async {
    final data = await image.toByteData(format: ui.ImageByteFormat.rawRgba);
    if (data == null) {
      throw StateError('Flutter could not read the image pixels');
    }
    final surface = PixelBufferSurface(image.width, image.height);
    final pixels = surface.buffer.typedList;
    for (var i = 0; i < pixels.length; i++) {
      final rgba = data.getUint32(i * 4, Endian.big);
      pixels[i] = (rgba << 24) | (rgba >>> 8);
    }
    return surface;
  }
}
