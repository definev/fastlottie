import 'dart:math' as math;
import 'dart:typed_data';

import '../core/paint.dart';
import 'pixel_buffer_surface.dart';
import 'swar_blender.dart';

@pragma('vm:prefer-inline')
int premultiplyColor(Color32 color) {
  final argb = color.argb;
  return SwarBlender.premulBgra(
    argb >>> 24,
    (argb >>> 16) & 255,
    (argb >>> 8) & 255,
    argb & 255,
  );
}

int _mulChannels(int a, int b) {
  var result = 0;
  for (var shift = 0; shift <= 24; shift += 8) {
    result |=
        SwarBlender.div255(((a >>> shift) & 255) * ((b >>> shift) & 255)) <<
        shift;
  }
  return result;
}

@pragma('vm:prefer-inline')
int blendVectorPixel(int source, int destination, BlendMode2D mode) {
  return switch (mode) {
    BlendMode2D.srcOver => SwarBlender.blendSrcOver(source, destination),
    BlendMode2D.srcIn => SwarBlender.scalePremul255(source, destination >>> 24),
    BlendMode2D.dstIn => SwarBlender.scalePremul255(destination, source >>> 24),
    BlendMode2D.dstOut => SwarBlender.scalePremul255(
      destination,
      255 - (source >>> 24),
    ),
    BlendMode2D.modulate => _mulChannels(source, destination),
    BlendMode2D.xor =>
      SwarBlender.scalePremul255(source, 255 - (destination >>> 24)) +
          SwarBlender.scalePremul255(destination, 255 - (source >>> 24)),
    _ => SwarBlender.blendPixel(
      source,
      destination,
      mode.index - BlendMode2D.multiply.index + 1,
    ),
  };
}

/// Interpolates the complete blend result by geometric coverage.
@pragma('vm:prefer-inline')
int blendCovered(int source, int destination, BlendMode2D mode, int coverage) {
  if (coverage == 256) return blendVectorPixel(source, destination, mode);
  // Coverage can be folded into the source for source-over.
  if (mode == BlendMode2D.srcOver) {
    return SwarBlender.blendSrcOver(
      SwarBlender.scalePremul(source, coverage),
      destination,
    );
  }
  final result = blendVectorPixel(source, destination, mode);
  var pixel = 0;
  for (var shift = 0; shift <= 24; shift += 8) {
    final from = (destination >>> shift) & 255;
    final to = (result >>> shift) & 255;
    pixel |= ((from * (256 - coverage) + to * coverage + 128) >> 8) << shift;
  }
  return pixel;
}

int filterVectorPixel(int pixel, VectorColorFilter? filter) {
  switch (filter) {
    case null:
      return pixel;
    case VectorModeFilter(:final color, :final mode):
      return blendVectorPixel(premultiplyColor(color), pixel, mode);
    case VectorMatrixFilter(:final matrix):
      final a = pixel >>> 24;
      double straight(int shift) =>
          a == 0 ? 0 : math.min(255.0, ((pixel >>> shift) & 255) * 255.0 / a);
      final r = straight(16), g = straight(8), b = straight(0);
      int row(int i) =>
          (r * matrix[i] +
                  g * matrix[i + 1] +
                  b * matrix[i + 2] +
                  a * matrix[i + 3] +
                  matrix[i + 4])
              .round()
              .clamp(0, 255);
      return SwarBlender.premulBgra(row(15), row(0), row(5), row(10));
  }
}

// Separable Gaussian convolution in premultiplied color space.
void blurSurface(PixelBufferSurface surface, double sigmaX, double sigmaY) {
  final width = surface.width, height = surface.height;
  if (width == 0 || height == 0 || sigmaX == 0 && sigmaY == 0) return;
  final pixels = surface.buffer.typedList;
  final scratch = Uint32List(pixels.length);
  void pass(
    Uint32List source,
    Uint32List target,
    double sigma,
    bool horizontal,
  ) {
    if (sigma == 0) {
      target.setAll(0, source);
      return;
    }
    final dimension = horizontal ? width : height;
    final stride = horizontal ? 1 : surface.rowStride;
    final radius = (sigma * 3).clamp(0, dimension).ceil();
    final weights = Float64List(radius + 1);
    weights[0] = 1.0;
    var sum = 1.0;
    for (var i = 1; i <= radius; i++) {
      final v = i / sigma;
      final weight = math.exp(-.5 * v * v);
      weights[i] = weight;
      sum += 2 * weight;
    }
    for (var y = 0; y < height; y++) {
      for (var x = 0; x < width; x++) {
        final i = y * surface.rowStride + x, pos = horizontal ? x : y;
        var a = 0.0, r = 0.0, g = 0.0, b = 0.0;
        final lo = math.max(-radius, -pos),
            hi = math.min(radius, dimension - pos - 1);
        for (var offset = lo; offset <= hi; offset++) {
          final pixel = source[i + offset * stride],
              weight = weights[offset.abs()];
          a += (pixel >>> 24) * weight;
          r += ((pixel >>> 16) & 255) * weight;
          g += ((pixel >>> 8) & 255) * weight;
          b += (pixel & 255) * weight;
        }
        target[i] =
            ((a / sum).round() << 24) |
            ((r / sum).round() << 16) |
            ((g / sum).round() << 8) |
            (b / sum).round();
      }
    }
  }

  pass(pixels, scratch, sigmaX, true);
  pass(scratch, pixels, sigmaY, false);
}
