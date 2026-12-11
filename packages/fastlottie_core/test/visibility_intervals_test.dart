import 'package:fastlottie_core/diagnostics.dart';
import 'package:fastvector/fastvector.dart';
import 'package:test/test.dart';

import '../../../test/fixture_support.dart';

void main() {
  test(
    'visibility index keeps adjacent intervals and their layers distinct',
    () {
      final scene = LottieScene.fromBytes(
        repositoryFile('test/fixtures/tgs/NotoEmoji/emoji_u1f32e.tgs')
            .readAsBytesSync(),
      );
      final workspace = RasterWorkspace(preferNative: false);
      final expected = NativePixelBuffer(128 * 128);
      final actual = NativePixelBuffer(128 * 128);
      addTearDown(scene.dispose);
      addTearDown(workspace.dispose);
      addTearDown(expected.dispose);
      addTearDown(actual.dispose);

      for (final frame in [0.0, 17.9, 18.0, 22.0, 17.9]) {
        debugRenderSceneSoftwareLegacyTree(
          scene,
          frame,
          expected,
          128,
          128,
          workspace,
        );
        renderSceneSoftware(scene, frame, actual, 128, 128, workspace);
        expect(
          actual.typedList,
          orderedEquals(expected.typedList),
          reason: 'Frame $frame',
        );
      }
    },
  );
}
