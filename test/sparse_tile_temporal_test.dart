import 'package:fastlottie/src/platform/simd_stub.dart'
    if (dart.library.ffi) 'package:fastlottie/src/platform/simd_io.dart';
import 'package:fastlottie/src/raster/raster_core.dart';
import 'package:fastlottie/src/scene/options.dart';
import 'package:flutter_test/flutter_test.dart';

import 'fastlottie_test.dart' show fixture;
import 'fused_fill_test.dart' show morphFill;
import 'path_ops_test.dart' show matteScene;

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  test('Default Bit-Exact Back-to-Front Temporal Engine matches direct FLDense across aligned and odd sizes', () {
    if (!isSimdSupported) return;
    final scenes = [
      (
        name: 'morph_fill',
        scene: RasterScene.compile(morphFill(), const FastLottieOptions()),
        frames: [0.0, 12.0, 30.0, 58.0],
      ),
      (
        name: 'morph_stroke',
        scene: RasterScene.compile(
          morphFill(stroked: true),
          const FastLottieOptions(),
        ),
        frames: [0.0, 15.0, 40.0],
      ),
      (
        name: 'matte',
        scene: RasterScene.compile(matteScene(1), const FastLottieOptions()),
        frames: [0.0, 10.0],
      ),
      (
        name: 'features',
        scene: RasterScene.compile(
          fixture('features'),
          const FastLottieOptions(),
        ),
        frames: [0.0, 5.0, 15.0],
      ),
    ];

    try {
      for (final dims in const [(128, 128), (127, 105), (131, 93)]) {
        final w = dims.$1;
        final h = dims.$2;
        final refPix = NativePixelBuffer(w * h);
        final tilePix = NativePixelBuffer(w * h);
        final refWs = RasterWorkspace(
          initialHeight: h,
          preferNative: true,
          retainCoverage: false,
          temporalTiles: false,
        );
        final tileWs = RasterWorkspace(
          initialHeight: h,
          preferNative: true,
          retainCoverage: false,
        );
        try {
          expect(tileWs.temporalTiles, isTrue);
          for (final item in scenes) {
            for (final f in item.frames) {
              renderSceneSoftware(item.scene, f, refPix, w, h, refWs);
              renderSceneSoftware(item.scene, f, tilePix, w, h, tileWs);
              expect(
                tilePix.typedList,
                orderedEquals(refPix.typedList),
                reason: '${item.name} ${w}x$h frame=$f mismatch',
              );
            }
          }
        } finally {
          refWs.dispose();
          tileWs.dispose();
          refPix.dispose();
          tilePix.dispose();
        }
      }
    } finally {
      for (final item in scenes) {
        item.scene.dispose();
      }
    }
  });

  test('Bit-Exact Dirty-Tile Temporal matches direct FLDense across consecutive frames, scene switches, poisoned buffers, and resizes', () {
    if (!isSimdSupported) return;
    final sceneA = RasterScene.compile(morphFill(), const FastLottieOptions());
    final sceneB = RasterScene.compile(
      morphFill(stroked: true),
      const FastLottieOptions(),
    );
    final sceneM = RasterScene.compile(
      matteScene(1),
      const FastLottieOptions(),
    );

    try {
      for (final reuseDst in [false, true]) {
        final tempWs = RasterWorkspace(
          initialHeight: 128,
          preferNative: true,
          retainCoverage: false,
          temporalTiles: true,
          temporalReuseDst: reuseDst,
        );
        final freshWs = RasterWorkspace(
          initialHeight: 128,
          preferNative: true,
          retainCoverage: false,
          temporalTiles: false,
        );
        try {
          for (final dims in const [(128, 128), (127, 105)]) {
            final w = dims.$1;
            final h = dims.$2;
            final tempPix = NativePixelBuffer(w * h);
            final freshPix = NativePixelBuffer(w * h);
            try {
              for (final scene in [sceneA, sceneB, sceneM, sceneA]) {
                for (var f = 0; f < 10; f++) {
                  if (!reuseDst) {
                    // Poison dst with non-zero garbage when temporalReuseDst=false
                    // to verify prev_fb copy restores clean tiles accurately.
                    tempPix.typedList.fillRange(0, w * h, 0xDEADBEEF);
                  }
                  renderSceneSoftware(
                    scene,
                    f.toDouble(),
                    freshPix,
                    w,
                    h,
                    freshWs,
                  );
                  renderSceneSoftware(
                    scene,
                    f.toDouble(),
                    tempPix,
                    w,
                    h,
                    tempWs,
                  );
                  expect(
                    tempPix.typedList,
                    orderedEquals(freshPix.typedList),
                    reason: 'reuseDst=$reuseDst ${w}x$h frame=$f mismatch',
                  );
                }
              }
            } finally {
              tempPix.dispose();
              freshPix.dispose();
            }
          }
        } finally {
          tempWs.dispose();
          freshWs.dispose();
        }
      }
    } finally {
      sceneA.dispose();
      sceneB.dispose();
      sceneM.dispose();
    }
  });
}
