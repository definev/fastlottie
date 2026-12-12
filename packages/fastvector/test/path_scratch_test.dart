import 'package:fastvector/fastvector.dart';
import 'package:test/test.dart';

void main() {
  test('flatten returns independent geometry after path edits', () {
    final path = DartVectorPath()..addRect(const Rect2D.fromLTWH(2, 3, 5, 7));
    final first = path.flatten();
    path
      ..reset()
      ..moveTo(9, 8)
      ..lineTo(4, 5);
    final second = path.flatten();
    expect(first.vx.take(first.vertexCount), [2, 7, 7, 2]);
    expect(first.contourClosed.first, 1);
    expect(second.vx.take(second.vertexCount), [9, 4]);
    expect(second.contourClosed.first, 0);
  });

  for (final native in [false, true]) {
    test(
      'rectangle and path agree across clips and transforms (native=$native)',
      () {
        final backend = SoftwareVectorBackend(preferNative: native);
        addTearDown(backend.dispose);
        final actual = PixelBufferSurface(56, 48, rowStride: 61);
        final expected = PixelBufferSurface(56, 48, rowStride: 61);
        addTearDown(actual.dispose);
        addTearDown(expected.dispose);
        final a = backend.openCanvas(actual), b = backend.openCanvas(expected);
        addTearDown(a.dispose);
        addTearDown(b.dispose);
        const rect = Rect2D.fromLTWH(3.25, 2.75, 19, 24);
        const clip = Rect2D.fromLTWH(4, 1.25, 25, 21);
        final path = DartVectorPath()..addRect(rect);
        for (final m in const [
          Affine2D(1.25, .15, -.22, .82, 4.2, 1.4),
          Affine2D(-1.5, 0, 0, 1, 42, 6),
          Affine2D(0, 1, -1, 0, 41, 3),
        ]) {
          for (final style in VectorStyle.values) {
            final paint = VectorPaint()
              ..style = style
              ..strokeWidth = 2.75
              ..color = const Color32(0xacdd4400);
            a
              ..save()
              ..transform(m)
              ..clipRect(clip);
            b
              ..save()
              ..transform(m)
              ..clipPath(DartVectorPath()..addRect(clip));
            a
              ..drawRect(rect, paint)
              ..restore();
            b
              ..drawBezierPath(path, paint)
              ..restore();
            expect(
              actual.copyBgraBytes(),
              orderedEquals(expected.copyBgraBytes()),
            );
          }
        }
        a.clipRect(const Rect2D.fromLTRB(18, 2, 5, 32));
        a.drawRect(rect, VectorPaint());
        expect(actual.copyBgraBytes(), orderedEquals(expected.copyBgraBytes()));
      },
    );

    test(
      'oversized path followed by an implicit move resets the sink (native=$native)',
      () {
        final backend = SoftwareVectorBackend(preferNative: native);
        final surface = PixelBufferSurface(32, 32);
        final canvas = backend.openCanvas(surface);
        addTearDown(backend.dispose);
        addTearDown(surface.dispose);
        addTearDown(canvas.dispose);
        final path = DartVectorPath();
        for (var i = 0; i <= PolyPath.softMaxContours; i++) {
          path.addRect(Rect2D.fromLTWH(40 + i.toDouble(), 40, 1, 1));
        }
        path.addRect(const Rect2D.fromLTWH(21, 21, 4, 4));
        canvas.drawBezierPath(path, VectorPaint());
        expect(surface.buffer.typedList[22 * 32 + 22], 0xff000000);
        canvas.drawBezierPath(
          DartVectorPath()
            ..moveTo(19, 21)
            ..lineTo(24, 22),
          VectorPaint(),
        );
        path
          ..reset()
          ..lineTo(14, 0)
          ..lineTo(0, 14)
          ..close();
        canvas.drawBezierPath(path, VectorPaint());
        expect(surface.buffer.typedList[2 * 32 + 2], 0xff000000);
        expect(surface.buffer.typedList[10 * 32 + 10], 0);
      },
    );
  }
}
