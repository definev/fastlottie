@TestOn('vm')
library;

import 'dart:math';
import 'dart:typed_data';

import 'package:fastvector/kernels.dart';
import 'package:test/test.dart';

void main() {
  test(
    'transformed edges match general coverage across grid and clip boundaries',
    () {
      final workspace = NativeCoverageWorkspace.tryCreate()!;
      addTearDown(workspace.dispose);
      const stride = 83, height = 24;
      final actual = NativePixelBuffer(stride * height);
      final expected = NativePixelBuffer(stride * height);
      addTearDown(actual.dispose);
      addTearDown(expected.dispose);
      final random = Random(58);

      for (var sample = 0; sample < 256; sample++) {
        // Force a crossing between adjacent 64-bit row words. Include exact
        // grid boundaries, half-subpixel ties, both directions and long edges.
        final xs = <double>[0, 63, 64 + 255 / 256, 64, 63 + 255 / 256, 0];
        final ys = <double>[0, 2, 3 + 255 / 256, 4, 3, 6];
        final n = 7 + random.nextInt(64);
        for (var i = 0; i < n; i++) {
          xs.add(64 + (random.nextInt(1024) - 512) / 512);
          ys.add(10 + (random.nextInt(1024) - 512) / 512);
        }
        final x = Float32List.fromList(xs), y = Float32List.fromList(ys);
        final starts = Int32List.fromList([0, 6]);
        final ends = Int32List.fromList([6, xs.length]);
        final a = sample % 3 == 0 ? -1.0 : 1.0;
        final c = sample % 3 == 1 ? .125 : 0.0;
        final tx = a < 0 ? 71.0 : 5.0;
        final projected = Float32List.fromList([
          for (var i = 0; i < x.length; i++) a * x[i] + c * y[i] + tx,
        ]);
        final shifted = Float32List.fromList([for (final v in y) v + 3]);
        final left = sample % 4 == 0 ? 8 : 3;
        final bottom = sample % 5 == 0 ? 13 : 22;
        final odd = sample.isOdd;
        final color = sample % 7 == 0 ? 0x80552040 : 0xff257bb5;
        for (final buffer in [actual, expected]) {
          buffer.typedList.fillRange(0, stride * height, 0xff112233);
        }
        expect(
          workspace.rasterSolidTransformed(
            x,
            y,
            starts,
            ends,
            x.length,
            2,
            a,
            0,
            c,
            1,
            tx,
            3,
            odd,
            left,
            2,
            77,
            bottom,
            actual,
            1,
            1,
            stride,
            color,
          ),
          0,
        );
        expect(
          workspace.rasterSolid(
            projected,
            shifted,
            starts,
            ends,
            x.length,
            2,
            odd,
            left,
            2,
            77,
            bottom,
            null,
            expected,
            1,
            1,
            stride,
            color,
          ),
          0,
        );
        expect(
          actual.typedList,
          orderedEquals(expected.typedList),
          reason: 'sample $sample',
        );
      }
    },
  );
}
