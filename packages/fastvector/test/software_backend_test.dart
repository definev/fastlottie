import 'package:fastvector/fastvector.dart';
import 'package:test/test.dart';

void main() {
  test('software polyline backend draws into a padded pixel surface', () {
    final backend = SoftwareVectorBackend(preferNative: false);
    final surface = PixelBufferSurface(3, 2, rowStride: 4);
    addTearDown(backend.dispose);
    addTearDown(surface.dispose);
    final path = PolyPath()
      ..beginContour(true)
      ..addVertex(0, 0)
      ..addVertex(2, 0)
      ..addVertex(2, 2)
      ..addVertex(0, 2)
      ..endContour();
    final paint = VectorPaint()..color = const Color32(0xffaabbcc);
    backend.drawPolyPath(surface, path, paint);

    expect(surface.buffer.typedList, [
      0xffaabbcc,
      0xffaabbcc,
      0,
      0,
      0xffaabbcc,
      0xffaabbcc,
      0,
      0,
    ]);
  });

  test('borrowed pixel surface and canvas release only their own storage', () {
    final buffer = NativePixelBuffer(5);
    addTearDown(buffer.dispose);
    final backend = SoftwareVectorBackend();
    addTearDown(backend.dispose);
    final surface = PixelBufferSurface.borrowed(2, 1, buffer, rowStride: 4);
    final VectorCanvas canvas = backend.openCanvas(surface);
    final paint = VectorPaint()..color = const Color32(0xffaabbcc);
    buffer.typedList[4] = 0x12345678;
    canvas.drawRect(const Rect2D.fromLTWH(0, 0, 1, 1), paint);
    canvas.saveLayer(null, paint);
    canvas.drawRect(const Rect2D.fromLTWH(0, 0, 2, 1), paint);
    canvas.dispose();

    final bytes = surface.copyBgraBytes();
    surface.dispose();
    expect(bytes, [0xcc, 0xbb, 0xaa, 0xff, ...List.filled(12, 0)]);
    expect(buffer.typedList, [0xffaabbcc, 0, 0, 0, 0x12345678]);
    expect(surface.copyBgraBytes, throwsStateError);
    expect(() => canvas.saveLayer(null, paint), throwsStateError);
  });

  test('a hard-edged paint retains the antialiasing of the clip', () {
    for (final preferNative in [false, true]) {
      final backend = SoftwareVectorBackend(preferNative: preferNative);
      final surface = PixelBufferSurface(2, 1);
      final canvas = backend.openCanvas(surface);
      addTearDown(backend.dispose);
      addTearDown(surface.dispose);
      addTearDown(canvas.dispose);

      canvas.clipRect(const Rect2D.fromLTRB(.25, 0, 1.25, 1));
      canvas.drawRect(
        const Rect2D.fromLTWH(0, 0, 2, 1),
        VectorPaint()..isAntiAlias = false,
      );
      expect(surface.buffer.typedList, [0xbf000000, 0x40000000]);
    }
  });

  test('magnified Bézier fills use destination-space subdivision', () {
    final backend = SoftwareVectorBackend(preferNative: false);
    final transformed = PixelBufferSurface(64, 64);
    final reference = PixelBufferSurface(64, 64);
    final scaled = backend.openCanvas(transformed);
    final direct = backend.openCanvas(reference);
    addTearDown(backend.dispose);
    addTearDown(transformed.dispose);
    addTearDown(reference.dispose);
    addTearDown(scaled.dispose);
    addTearDown(direct.dispose);

    VectorPath arch(VectorCanvas canvas, double size) => canvas.paths.create()
      ..moveTo(0, size)
      ..cubicTo(0, 0, size, 0, size, size)
      ..close();
    scaled.transform(const Affine2D(64, 0, 0, 64, 0, 0));
    scaled.drawBezierPath(arch(scaled, 1), VectorPaint());
    direct.drawBezierPath(arch(direct, 64), VectorPaint());
    expect(transformed.copyBgraBytes(), reference.copyBgraBytes());
  });

  test('an anisotropic blur follows a quarter-turn transform', () {
    final backend = SoftwareVectorBackend(preferNative: false);
    final surface = PixelBufferSurface(7, 7);
    final canvas = backend.openCanvas(surface);
    addTearDown(backend.dispose);
    addTearDown(surface.dispose);
    addTearDown(canvas.dispose);

    canvas.transform(const Affine2D(0, 1, -1, 0, 7, 0));
    canvas.applyBlur(null, 1, 0, (canvas) {
      canvas.drawRect(const Rect2D.fromLTWH(3, 3, 1, 1), VectorPaint());
    });
    final pixels = surface.buffer.typedList;
    expect(pixels[2 * 7 + 3], isNonZero);
    expect(pixels[3 * 7 + 2], isZero);
  });
}
