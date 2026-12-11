import 'package:fastlottie/fastlottie.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';

import '../../../test/fixture_support.dart' show fixture;
import '../../../test/path_fixtures.dart' show constant, fill, scene;
import 'fastlottie_test.dart' show compare, render;

Map<String, dynamic> _morphShape(double offset) => {
  'c': true,
  'v': [
    [30 + offset, 40],
    [100, 25 + offset],
    [180, 40 + offset],
    [220 - offset, 100],
    [190, 200 - offset],
    [100 + offset, 220],
    [40, 170],
  ],
  'i': List.generate(7, (_) => [0, 0]),
  'o': List.generate(7, (_) => [0, 0]),
};

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  test(
    'packed SIMD strides handle 42 floats, implicit ends and holds',
    () async {
      final json = scene([
        {
          'ty': 'sh',
          'ks': {
            'a': 1,
            'k': [
              {
                't': 5,
                's': [_morphShape(0)],
              },
              {
                't': 20,
                's': [_morphShape(12)],
                'h': 1,
              },
              {
                't': 35,
                's': [_morphShape(25)],
              },
              {
                't': 55,
                's': [_morphShape(4)],
              },
            ],
          },
        },
        fill([.1, .6, .9]),
      ]);
      for (final simd in [false, true]) {
        await compare(json, [
          0,
          5,
          12.25,
          20,
          34.9,
          35,
          47.5,
          59,
          7,
        ], simd: simd);
      }
      final scalar = FastLottieComposition.fromJson(
        json,
        options: const FastLottieOptions(useSimd: false),
      );
      final simd = FastLottieComposition.fromJson(json);
      expect(simd.contentKey, scalar.contentKey);
    },
  );

  test('packed RGB values share canonical constant black fallback', () async {
    final json = fixture('icon');
    final paint = json['layers'][0]['shapes'][0]['it'][1];
    paint.remove('c');
    final player = FastLottiePlayer(
      FastLottieComposition.fromJson(json),
      mode: const FastLottieRenderMode.vector(cache: FastLottieCache.none),
    );
    addTearDown(player.dispose);
    final frame = await render(
      (c) => player.draw(c, const Rect.fromLTWH(0, 0, 256, 256), 0.0),
    );
    expect(frame, isNotEmpty);
  });

  test('empty animated paths retain zero-width packed tracks', () async {
    final empty = {'c': true, 'v': [], 'i': [], 'o': []};
    final json = scene([
      {
        'ty': 'sh',
        'ks': {
          'a': 1,
          'k': [
            {
              't': 0,
              's': [empty],
            },
            {
              't': 59,
              's': [empty],
            },
          ],
        },
      },
      fill([.1, .6, .9]),
    ]);
    final player = FastLottiePlayer(
      FastLottieComposition.fromJson(json),
      mode: const FastLottieRenderMode.vector(cache: FastLottieCache.none),
    );
    addTearDown(player.dispose);
    final blank = await render((_) {});
    for (final progress in [0.0, .5, 1.0, .1]) {
      expect(
        await render(
          (c) => player.draw(c, const Rect.fromLTWH(0, 0, 256, 256), progress),
        ),
        blank,
      );
    }
    // Constant empty paths use the same geometry consumer.
    json['layers'][0]['shapes'][0]['ks'] = constant(empty);
    expect(FastLottieComposition.fromJson(json).isStatic, isTrue);
  });
}
