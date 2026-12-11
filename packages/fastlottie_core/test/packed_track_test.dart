import 'package:fastlottie_core/fastlottie_core.dart';
import 'package:test/test.dart';

import '../../../test/fixture_support.dart' show fixture;

LottieScene _compile(Map<String, dynamic> json) {
  final scene = LottieScene.compile(json, const FastLottieOptions());
  addTearDown(scene.dispose);
  return scene;
}

void main() {
  test('packed keyframes preserve deterministic prefix-free content keys', () {
    // Recorded with prefix-free AST hashing (FLK4) + compact Float32 track
    // digest, folded holds/empty tangents, and canonical IR normalization.
    const expected = {
      'icon': 'e3bc6b8d1ef4a44449328f6b8febb7a3',
      'many_shapes': 'acf16afea04c03d16a64605cc858e9f0',
      'morph': 'e25ac94518bddc537a9661f47d802487',
    };
    const fused = bool.fromEnvironment(
      'FASTLOTTIE_FUSED_FILL',
      defaultValue: true,
    );
    expect(
      {for (final key in expected.keys) key: _compile(fixture(key)).contentKey},
      {
        for (final entry in expected.entries)
          entry.key: fused ? '${entry.value}_fused1' : entry.value,
      },
    );
  });

  test('reports the exact JSON path of a malformed keyframe component', () {
    final json = fixture('static');
    json['layers'][0]['ks']['p'] = {
      'a': 1,
      'k': [
        {
          't': 0,
          's': [0, 0],
        },
        {
          't': 59,
          's': [30, 'bad coordinate'],
        },
      ],
    };
    expect(
      () => _compile(json),
      throwsA(
        isA<UnsupportedLottieException>().having(
          (e) => e.jsonPath,
          'path',
          r'$.layers[0].ks.p.k[1].s[1]',
        ),
      ),
    );
  });
}
