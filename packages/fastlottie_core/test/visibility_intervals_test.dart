import 'package:fastlottie_core/diagnostics.dart';
import 'package:fastlottie_core/fastlottie_core.dart' show FastLottieOptions;
import 'package:fastvector/fastvector.dart';
import 'package:test/test.dart';

import '../../../test/fixture_support.dart';

void main() {
  test('empty and disjoint layer ranges match full traversal on seeks', () {
    final document = fixture('static');
    final layer = document['layers'][0] as Map<String, dynamic>;
    // Alternate visible layers in painter order, leaving a gap at [10, 20).
    document['layers'] = [
      for (var i = 0; i < 24; i++)
        {
          ...layer,
          'ind': i + 1,
          'ip': i.isEven ? 0 : 20,
          'op': i.isEven ? 10 : 40,
          'ks': {
            ...layer['ks'] as Map<String, dynamic>,
            'p': {
              'a': 0,
              'k': [i * 9 - 100, i.isEven ? -60 : 60],
            },
          },
        },
    ];
    final scene = LottieScene.compile(document, const FastLottieOptions());
    final ws = RasterWorkspace(preferNative: false);
    final expected = NativePixelBuffer(64 * 64);
    final actual = NativePixelBuffer(64 * 64);
    addTearDown(scene.dispose);
    addTearDown(ws.dispose);
    addTearDown(expected.dispose);
    addTearDown(actual.dispose);
    for (final frame in [0.0, 10.0, 20.0, 39.5, 40.0, 60.0, 9.5, -1.0]) {
      debugRenderSceneSoftwareLegacyTree(scene, frame, expected, 64, 64, ws);
      renderSceneSoftware(scene, frame, actual, 64, 64, ws);
      expect(
        actual.typedList,
        orderedEquals(expected.typedList),
        reason: 'frame=$frame',
      );
      expect(
        actual.typedList.any((p) => p != 0),
        (frame >= 0 && frame < 10) || (frame >= 20 && frame < 40),
      );
    }
  });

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
