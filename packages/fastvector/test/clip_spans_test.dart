import 'dart:math';
import 'dart:typed_data';

import 'package:fastvector/fastvector.dart';
import 'package:test/test.dart';

RleSpans _spans() {
  final spans = RleSpans(initialSpans: 0);
  addTearDown(spans.dispose);
  return spans;
}

void _expectSame(RleSpans actual, RleSpans expected) {
  expect(
    actual.data.take(2 * actual.spanCount),
    orderedEquals(expected.data.take(2 * expected.spanCount)),
  );
  expect(
    (actual.minX, actual.minY, actual.maxX, actual.maxY),
    (expected.minX, expected.minY, expected.maxX, expected.maxY),
  );
}

void main() {
  test('raster bounds exclude rows cancelled by the even-odd rule', () {
    final raster = FtScanlineRasterizer(64);
    final out = _spans();
    const outer = Rect2D.fromLTWH(2, 1, 31, 40);
    final path = DartVectorPath()
      ..addRect(outer)
      ..addRect(outer);
    raster.rasterizePolyPath(path.flatten(), true, out, 0, 0, 64, 64);
    _expectSame(out, _spans());
    path.addRect(const Rect2D.fromLTWH(9, 15, 12, 3));
    raster.rasterizePolyPath(path.flatten(), true, out, 0, 0, 64, 64);
    final expected = _spans();
    for (var row = 15; row < 18; row++) {
      expected.addSpan(row, 9, 12, 256);
    }
    _expectSame(out, expected);
  });

  test(
    'intersection matches per-pixel coverage across growth, gaps and reuse',
    () {
      final a = _spans(), b = _spans(), out = _spans(), expected = _spans();
      final random = Random(42);
      const values = [0, 0, 0, 1, 2, 57, 127, 128, 129, 255, 256];
      for (final rows in [51, 2, 73, 1, 0, 12]) {
        a.clear();
        b.clear();
        expected.clear();
        for (var y = 0; y < rows; y++) {
          for (var x = 0; x < 35; x++) {
            final u = values[random.nextInt(values.length)];
            final v = y < rows ~/ 3 ? 0 : values[random.nextInt(values.length)];
            a.addSpan(y, x, 1, u);
            b.addSpan(y, x, 1, v);
            expected.addSpan(y, x, 1, (u * v + 128) ~/ 256);
          }
        }
        RleSpans.intersect(a, b, out);
        _expectSame(out, expected);
        RleSpans.intersect(b, a, out);
        _expectSame(out, expected);
      }
    },
  );

  test(
    'packed rows above 32767 retain exact bounds and merge rounded runs',
    () {
      final shape = _spans(), mask = _spans(), out = _spans();
      for (var y = 32720; y <= 32790; y++) {
        shape.addSpan(y, 0, 4, 127);
        shape.addSpan(y, 4, 3, 128);
      }
      mask.addSpan(32789, 2, 7, 2);
      RleSpans.intersect(shape, mask, out);
      _expectSame(out, _spans()..addSpan(32789, 2, 5, 1));
      final row = Uint32List(9);
      SwarBlender.fillSolidSpans(row, 0, 32789, 9, out, 0xffffffff);
      expect(row, [0, 0, ...List.filled(5, 0x01010101), 0, 0]);
    },
  );

  for (final native in [false, true]) {
    test(
      'clipped solids match scalar coverage and padding, native=$native',
      () {
        const w = 71, h = 55, stride = 77;
        final backend = SoftwareVectorBackend(preferNative: native);
        addTearDown(backend.dispose);
        final surface = PixelBufferSurface(w, h, rowStride: stride);
        addTearDown(surface.dispose);
        Uint32List render(Rect2D bounds, bool aa, bool scalar) {
          final canvas = backend.openCanvas(surface);
          try {
            surface.buffer.typedList.fillRange(0, h * stride, 0xff723d26);
            canvas.clipRect(const Rect2D.fromLTWH(5, 1, 61, 52));
            canvas.clipRect(bounds);
            final paint = VectorPaint()
              ..color = const Color32(0x97f473cb)
              ..isAntiAlias = aa;
            if (scalar) {
              // An identity filter keeps the original per-pixel path.
              paint.colorFilter = const VectorColorFilter.mode(
                Color32(0),
                BlendMode2D.dstOut,
              );
            }
            canvas.drawRect(const Rect2D.fromLTWH(-4, 3.25, 90, 38), paint);
            canvas.transform(const Affine2D(1, -.17, .3, 1, -2.25, 3.71));
            canvas.drawRoundedRect(
              const Rect2D.fromLTWH(-6, 4, 80, 50),
              14,
              paint,
            );
            canvas.drawBezierPath(
              canvas.paths.create()
                ..moveTo(0, 0)
                ..cubicTo(40, 37, 22, 80, 71, 44)
                ..lineTo(27, -9)
                ..close(),
              paint,
            );
            return Uint32List.fromList(surface.buffer.typedList);
          } finally {
            canvas.dispose();
          }
        }

        for (final bounds in const [
          Rect2D.fromLTWH(9, 6, 53, 43),
          Rect2D.fromLTWH(7.25, 5.5, 54, 39.25),
          Rect2D.fromLTWH(15, 10, 1, 1),
          Rect2D.fromLTWH(100, 1, 1, 1),
        ]) {
          for (final aa in [true, false]) {
            final actual = render(bounds, aa, false);
            expect(
              actual,
              orderedEquals(render(bounds, aa, true)),
              reason: 'clip at ${bounds.left}, aa=$aa',
            );
            for (var y = 0; y < h; y++) {
              expect(
                actual.getRange(y * stride + w, (y + 1) * stride),
                everyElement(0xff723d26),
              );
            }
          }
        }
      },
    );
  }
}
