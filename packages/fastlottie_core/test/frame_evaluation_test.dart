import 'dart:typed_data';

import 'package:fastlottie_core/fastlottie_core.dart';
import 'package:fastlottie_core/src/scene/track.dart';
import 'package:test/test.dart';

Track _track(EasingTable curves, int offset) => Track.animated(
  Keyframes(
    Float64List.fromList([5, 15, 25, 35]),
    1,
    1,
    Int32List.fromList([
      Keyframes.holdFlag,
      1 << 4,
      Keyframes.holdFlag,
      0,
      1,
      2,
      3,
      3,
      0,
      offset,
      0,
      0,
    ]),
    Float32List.fromList([10, 20, 40, 80]),
    curves,
    null,
    false,
  ),
  false,
);

Map<String, dynamic> _morph() {
  Map<String, dynamic> shape(int x) => {
    'v': [
      [x, 20],
      [x + 12, 20],
      [x + 12, 40],
      [x, 40],
    ],
    'i': List.filled(4, [0, 0]),
    'o': List.filled(4, [0, 0]),
    'c': true,
  };
  return {
    'v': '5.7.0',
    'w': 100,
    'h': 60,
    'ip': 0,
    'op': 60,
    'fr': 30,
    'layers': [
      {
        'ty': 4,
        'ind': 1,
        'ip': 0,
        'op': 60,
        'ks': <String, dynamic>{},
        'shapes': [
          {
            'ty': 'sh',
            'ks': {
              'a': 1,
              'k': [
                {
                  't': 5,
                  'h': 1,
                  's': [shape(4)],
                },
                {
                  't': 15,
                  's': [shape(20)],
                  'e': [shape(40)],
                },
                {
                  't': 25,
                  'h': 1,
                  's': [shape(56)],
                },
                {
                  't': 35,
                  's': [shape(80)],
                },
              ],
            },
          },
          {
            'ty': 'fl',
            'c': {
              'k': [1, 0, 0],
            },
            'o': {'k': 100},
          },
          {
            'ty': 'st',
            'w': {'k': 4},
            'c': {
              'k': [0, 0, 1],
            },
            'o': {'k': 100},
          },
        ],
      },
    ],
  };
}

void main() {
  test('held samples survive seeks to opposite tails and back', () {
    final track = _track(EasingTable(Float64List.fromList([0, 0, 1, 1])), 0);
    for (final (frame, value, key) in [
      (26.0, 40, 25.0),
      (34.9, 40, 25.0),
      (35.0, 80, double.infinity),
      (49.0, 80, double.infinity),
      (29.0, 40, 25.0),
      (1.0, 10, double.negativeInfinity),
      (2.0, 10, double.negativeInfinity),
      (25.0, 40, 25.0),
      (20.0, 30, 20.0),
      (5.0, 10, 5.0),
      (14.9, 10, 5.0),
      (15.0, 20, 15.0),
      (5.0, 10, 5.0),
    ]) {
      expect(track.scalar(frame), value, reason: 'frame=$frame');
      expect(track.sampleKey, key);
    }
  });

  test('easing reuse distinguishes table, curve and exact progress', () {
    final curves = EasingTable(
      Float64List.fromList([.5, 0, .5, 0, .5, 1, .5, 1]),
    );
    final first = _track(curves, 0);
    final fork = Track.fork(first);
    final second = _track(curves, 4);
    final other = _track(EasingTable(Float64List.fromList([.5, 1, .5, 1])), 0);
    expect(first.scalar(20), 22.5);
    expect(fork.scalar(20), 22.5);
    expect(other.scalar(20), 37.5);
    expect(second.scalar(20), 37.5);
    expect(fork.scalar(20.01), greaterThan(22.5));
    expect(first.scalar(20), 22.5);
    expect(fork.scalar(20), 22.5);
  });

  test('fill and stroke share local bounds across holds, seeks and forks', () {
    final scene = LottieScene.compile(_morph(), const FastLottieOptions());
    addTearDown(scene.dispose);
    for (final native in [false, true]) {
      final player = LottieSoftwareSession(
        scene,
        pixelWidth: 100,
        pixelHeight: 60,
        preferNative: native,
        retainCoverage: false,
      );
      addTearDown(player.dispose);
      for (final (frame, x) in [
        (1.0, 4),
        (6.0, 4),
        (15.0, 20),
        (20.0, 30),
        (25.0, 56),
        (34.5, 56),
        (35.0, 80),
        (50.0, 80),
        (30.0, 56),
        (0.0, 4),
        (28.0, 56),
        (17.5, 25),
        (5.0, 4),
      ]) {
        final row = player.renderFrame(frame).sublist(3000, 3100);
        expect(row.indexWhere((p) => p != 0), x - 2, reason: 'frame=$frame');
        expect(row.lastIndexWhere((p) => p != 0), x + 13);
        expect(row[x + 5], 0xffff0000);
      }
    }
  });
}
