import 'package:fastvector/fastvector.dart';
import 'package:test/test.dart';

PolyPath _stripes(int count, {required bool vertical}) {
  final path = DartVectorPath();
  for (var i = 0; i < count; i++) {
    final start = i * 4.0 - 50;
    path.addRect(
      vertical
          ? Rect2D.fromLTWH(start, -51, 2, count * 4.0)
          : Rect2D.fromLTWH(-51, start, count * 4.0, 2),
    );
  }
  return path.flatten();
}

void main() {
  test('split-heavy paths preserve every island after reuse and trimming', () {
    final scratch = PolygonBooleanScratch();
    final out = PolyPath();
    for (final count in [2, 25, 3, 1, 12, 2]) {
      final lhs = _stripes(count, vertical: true);
      final rhs = _stripes(count, vertical: false);
      expect(
        PolygonBoolean.combine(PathOp2D.intersect, lhs, rhs, out, scratch),
        isTrue,
      );
      expect(out.contourCount, count * count);
      final corners = <(double, double)>{};
      for (var i = 0; i < out.contourCount; i++) {
        final start = out.contourStart[i], end = out.contourEnd[i];
        expect(end - start, 4);
        expect(out.contourClosed[i], 1);
        for (var j = start; j < end; j++) {
          corners.add((out.vx[j], out.vy[j]));
        }
      }
      final coords = [for (var i = 0; i < 2 * count; i++) i * 2.0 - 50];
      expect(corners, {
        for (final x in coords)
          for (final y in coords) (x, y),
      });
      if (count == 3 || count == 12) {
        scratch.trimIfOversized(aggressive: count == 12);
      }
    }
  });

  test('coincident edges retain winding on a reused table', () {
    final scratch = PolygonBooleanScratch();
    final out = PolyPath();
    const box = Rect2D.fromLTWH(-30000, 40000, 32, 64);
    final single = (DartVectorPath()..addRect(box)).flatten();
    final twice =
        (DartVectorPath()
              ..addRect(box)
              ..addRect(box))
            .flatten();
    for (final rule in [...FillRule2D.values, FillRule2D.nonZero]) {
      expect(
        PolygonBoolean.combine(
          PathOp2D.intersect,
          twice,
          single,
          out,
          scratch,
          lhsFillRule: rule,
        ),
        isTrue,
      );
      expect(out.vertexCount, rule == FillRule2D.evenOdd ? 0 : 4);
    }
  });
}
