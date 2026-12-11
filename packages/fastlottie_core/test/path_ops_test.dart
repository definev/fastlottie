import 'package:fastlottie_core/fastlottie_core.dart';
import 'package:test/test.dart';

import '../../../test/path_fixtures.dart';

LottieScene _compile(Map<String, dynamic> doc) {
  final scene = LottieScene.compile(doc, const FastLottieOptions());
  addTearDown(scene.dispose);
  return scene;
}

void main() {
  test('invalid matte links, trim mode and dash names fail explicitly', () {
    final invalid = [
      matteScene(1)..['layers'][0]['tt'] = 1,
      matteScene(1)..['layers'][1]['tt'] = 5,
      scene([
        line(80),
        stroke(),
        trim(constant(0), constant(50), constant(0), mode: 3),
      ]),
      scene([
        line(80),
        stroke()
          ..['d'] = [
            {'n': 'g', 'v': constant(5)},
          ],
      ]),
    ];
    for (final json in invalid) {
      expect(() => _compile(json), throwsA(isA<UnsupportedLottieException>()));
    }
  });
}
