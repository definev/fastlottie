import 'dart:math' as math;
import 'dart:typed_data';
import 'dart:ui' as ui;

import 'package:fastvector/fastvector.dart';
import 'package:fastvector_flutter/fastvector_flutter.dart';
import 'package:flutter_test/flutter_test.dart';

const _size = 16;
const _full = Rect2D.fromLTWH(0, 0, 16, 16);
const _red = 0xffff0000;
VectorPaint get _paint => VectorPaint()..color = const Color32(_red);

typedef _Golden = int Function(int x, int y);
typedef _Fixture = ({VectorDraw draw, _Golden pixel, int tolerance});

// Analytical reference images in premultiplied ARGB. No renderer generates
// the expected pixels. Integer-aligned edges avoid AA-dependent coverage.
_Fixture _gradient(bool radial) => (
  draw: (canvas) {
    const colors = [Color32(0xff000000), Color32(0xffffffff)];
    const stops = [0.0, 1.0];
    final shader = radial
        ? VectorGradient.radial(const Offset2D(8, 8), 8, colors, stops)
        : VectorGradient.linear(
            Offset2D.zero,
            const Offset2D(16, 0),
            colors,
            stops,
          );
    canvas.drawRect(_full, VectorPaint()..shader = shader);
  },
  pixel: (x, y) {
    final dx = x - 7.5, dy = y - 7.5;
    final t = radial ? math.sqrt(dx * dx + dy * dy) / 8 : (x + .5) / 16;
    return 0xff000000 | (math.min(1.0, t) * 255).round() * 0x10101;
  },
  tolerance: 2, // 1024-entry LUT, shader quantization and dithering.
);

final _fixtures = <String, _Fixture>{
  'translated even-odd path': (
    draw: (c) {
      c.save();
      c.translate(2, 3);
      final path = c.paths.create()
        ..fillType = FillRule2D.evenOdd
        ..addRect(const Rect2D.fromLTWH(0, 0, 12, 10))
        ..addRect(const Rect2D.fromLTWH(3, 3, 6, 4));
      c.drawBezierPath(path, _paint);
      c.restore();
    },
    pixel: (x, y) =>
        x >= 2 &&
            x < 14 &&
            y >= 3 &&
            y < 13 &&
            !(x >= 5 && x < 11 && y >= 6 && y < 10)
        ? _red
        : 0,
    tolerance: 0,
  ),
  'butt stroke': (
    draw: (c) {
      final path = c.paths.create()
        ..moveTo(3, 8)
        ..lineTo(13, 8);
      c.drawBezierPath(
        path,
        _paint
          ..style = VectorStyle.stroke
          ..strokeWidth = 4,
      );
    },
    pixel: (x, y) => x >= 3 && x < 13 && y >= 6 && y < 10 ? _red : 0,
    tolerance: 0,
  ),
  'nested clips and group opacity': (
    draw: (c) {
      c.save();
      c.clipRect(const Rect2D.fromLTWH(4, 0, 8, 16));
      c.saveLayer(
        const Rect2D.fromLTWH(2, 2, 12, 12),
        VectorPaint()..color = const Color32(0x80ffffff),
      );
      c.clipPath(c.paths.create()..addRect(const Rect2D.fromLTWH(0, 5, 16, 6)));
      c.drawRect(_full, _paint);
      c.drawRect(const Rect2D.fromLTWH(6, 6, 4, 4), _paint);
      c.restore();
      c.restore();
    },
    pixel: (x, y) => x >= 4 && x < 12 && y >= 5 && y < 11 ? 0x80800000 : 0,
    tolerance: 1,
  ),
  'alpha matte': (
    draw: (c) => c.compositeMatte(
      _full,
      content: (c) => c.drawRect(const Rect2D.fromLTWH(3, 0, 10, 16), _paint),
      matte: (c) => c.drawRect(const Rect2D.fromLTWH(0, 3, 16, 10), _paint),
    ),
    pixel: (x, y) => x >= 3 && x < 13 && y >= 3 && y < 13 ? _red : 0,
    tolerance: 0,
  ),
  'clip with a hole followed by a rectangular clip': (
    draw: (c) {
      c.save();
      c.clipRect(const Rect2D.fromLTWH(1, 1, 14, 14));
      c.save();
      c.clipPath(
        c.paths.create()
          ..fillType = FillRule2D.evenOdd
          ..addRect(_full)
          ..addRect(const Rect2D.fromLTWH(5, 4, 6, 8)),
      );
      c.drawRect(_full, _paint);
      c.restore();
      c.drawRect(const Rect2D.fromLTWH(0, 7, 16, 2), _paint);
      c.restore();
    },
    pixel: (x, y) {
      if (x < 1 || y < 1 || x >= 15 || y >= 15) return 0;
      if (x >= 5 && x < 11 && y >= 4 && y < 12 && y != 7 && y != 8) return 0;
      return _red;
    },
    tolerance: 0,
  ),
  'linear gradient': _gradient(false),
  'radial gradient': _gradient(true),
};

Uint32List _software(VectorDraw draw, bool native) {
  final backend = SoftwareVectorBackend(preferNative: native);
  final surface = PixelBufferSurface(_size, _size);
  final canvas = backend.openCanvas(surface);
  try {
    if (native) expect(backend.workspace.nativeCoverage, isNotNull);
    draw(canvas);
    return Uint32List.fromList(surface.buffer.typedList);
  } finally {
    canvas.dispose();
    surface.dispose();
    backend.dispose();
  }
}

Future<Uint32List> _flutter(VectorDraw draw) async {
  final recorder = ui.PictureRecorder();
  final canvas = FlutterVectorCanvas(ui.Canvas(recorder));
  addTearDown(canvas.dispose);
  draw(canvas);
  final picture = recorder.endRecording();
  addTearDown(picture.dispose);
  final image = await picture.toImage(_size, _size);
  addTearDown(image.dispose);
  final surface = await FlutterPixelBridge.fromImage(image);
  addTearDown(surface.dispose);
  return Uint32List.fromList(surface.buffer.typedList);
}

void _check(_Fixture scene, Uint32List pixels, String target) {
  for (var i = 0; i < pixels.length; i++) {
    final x = i % _size, y = i ~/ _size;
    final expected = scene.pixel(x, y);
    for (var s = 0; s < 32; s += 8) {
      final delta = ((pixels[i] >>> s) & 255) - ((expected >>> s) & 255);
      if (delta.abs() > scene.tolerance) {
        fail(
          '$target ($x, $y) expected ${expected.toRadixString(16)}, '
          'got ${pixels[i].toRadixString(16)} (tolerance ${scene.tolerance})',
        );
      }
    }
  }
}

// A unit-sigma discrete Gaussian on the software backends. Flutter's image
// filter uses a different approximation, so it has no byte-exact reference.
final _boundedBlur = (
  draw: (VectorCanvas c) {
    for (final x in [4.0, 11.0]) {
      final point = Rect2D.fromLTWH(x, 6, 1, 1);
      c.applyBlur(point, 1, 0, (layer) => layer.drawRect(point, _paint));
    }
  },
  pixel: (int x, int y) {
    if (y != 6 || x < 1 || x > 14) return 0;
    return const [1, 14, 62, 102, 62, 14, 1][(x - 1) % 7] * 0x1010000;
  },
  tolerance: 0,
);

void conformanceTests({required bool native, bool flutter = false}) {
  test('bounded blur', () {
    final commands = VectorCommandRecorder.portable();
    addTearDown(commands.dispose);
    _boundedBlur.draw(commands);
    final direct = _software(_boundedBlur.draw, native);
    _check(_boundedBlur, direct, 'software');
    expect(_software(commands.replay, native), orderedEquals(direct));
  });
  for (final entry in _fixtures.entries) {
    test(entry.key, () async {
      final scene = entry.value;
      final commands = VectorCommandRecorder.portable();
      addTearDown(commands.dispose);
      scene.draw(commands);
      final direct = _software(scene.draw, native);
      _check(scene, direct, 'software');
      expect(_software(commands.replay, native), orderedEquals(direct));
      if (flutter) {
        final picture = await _flutter(scene.draw);
        _check(scene, picture, 'Flutter');
        expect(await _flutter(commands.replay), orderedEquals(picture));
      }
    });
  }
}
