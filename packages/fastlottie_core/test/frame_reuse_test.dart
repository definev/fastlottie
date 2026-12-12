import 'dart:convert';

import 'package:fastlottie_core/fastlottie_core.dart';
import 'package:fastvector/fastvector.dart' show NativePixelBuffer;
import 'package:test/test.dart';

Map<String, dynamic> _hold(double at, List<int> before, List<int> after) => {
  'a': 1,
  'k': [
    {'t': 0, 's': before, 'h': 1},
    {'t': at, 's': after},
  ],
};

Map<String, dynamic> _box({int id = 1, int? parent}) => {
  'ind': id,
  'ty': 1,
  'sw': 6,
  'sh': 6,
  'sc': '#ff0000',
  'parent': ?parent,
  'ks': <String, dynamic>{},
};

Map<String, dynamic> _document(List<Map<String, dynamic>> layers) => {
  'w': 32,
  'h': 32,
  'fr': 10,
  'ip': 0,
  'op': 10,
  'layers': layers,
};

Map<String, dynamic> _child() => {
  'ind': 1,
  'ty': 0,
  'refId': 'child',
  'w': 32,
  'h': 32,
  'ks': <String, dynamic>{},
};

Map<String, dynamic> _nested(
  Map<String, dynamic> child,
  List<Map<String, dynamic>> layers,
) => _document([child])
  ..['assets'] = [
    {'id': 'child', 'layers': layers},
  ];

LottieScene _compile(Map<String, dynamic> doc) {
  final scene = LottieScene.compile(doc, const FastLottieOptions());
  addTearDown(scene.dispose);
  return scene;
}

List<int> _keys(LottieScene scene, [int n = 10]) => [
  for (var i = 0; i < n; i++) scene.canonicalSourceFrame(i, n),
];

void main() {
  test('nested shared trims preserve changes in inputs and modifiers', () {
    // Each of the 32 parts refers to the same trim at each level. A walk
    // that revisits every input per part would visit 32^7 leaf paths.
    final doc = _document([
      {
        'ty': 4,
        'ind': 1,
        'ks': <String, dynamic>{},
        'shapes': [
          for (var i = 0; i < 32; i++)
            {
              'ty': 'rc',
              'p': i == 31
                  ? _hold(2, [28, 20], [28, 28])
                  : {
                      'k': [2 + i % 8 * 4, 2 + i ~/ 8 * 4],
                    },
              's': {
                'k': [2, 2],
              },
              'r': {'k': 0},
            },
          for (var i = 0; i < 7; i++)
            {
              'ty': 'tm',
              'm': i == 0 ? 2 : 1,
              's': {'k': 0},
              'e': _hold(i == 0 ? 4 : 7, [100], [80]),
              'o': {'k': 0},
            },
          {
            'ty': 'st',
            'c': {
              'k': [1, 0, 0, 1],
            },
            'w': {'k': 1},
            'o': {'k': 100},
            'lc': 1,
            'lj': 1,
          },
        ],
      },
    ]);
    final streamed = LottieScene.fromBytes(utf8.encode(jsonEncode(doc)));
    addTearDown(streamed.dispose);
    for (final scene in [_compile(doc), streamed]) {
      expect(_keys(scene), [0, 0, 2, 2, 4, 4, 4, 7, 7, 7]);
      final session = LottieSoftwareSession(
        scene,
        pixelWidth: 32,
        pixelHeight: 32,
      );
      final full = RasterWorkspace(temporalTiles: false, retainCoverage: false);
      final expected = NativePixelBuffer(1024);
      addTearDown(session.dispose);
      addTearDown(full.dispose);
      addTearDown(expected.dispose);
      for (final i in [0, 1, 2, 3, 4, 6, 7, 9, 3, 0]) {
        final frame = i.toDouble();
        renderSceneSoftware(scene, frame, expected, 32, 32, full);
        expect(
          session.renderFrame(frame),
          orderedEquals(expected.typedList),
          reason: 'frame $i',
        );
      }
    }
  });

  test('hidden parent motion survives repeated precomps and player forks', () {
    final doc = _nested(_child()..['ip'] = 6, [
      {
        'ind': 2,
        'ty': 3,
        'hd': true,
        'op': 1,
        'ks': {
          'p': _hold(3, [0, 0], [16, 0]),
        },
      },
      _box(parent: 2),
    ]);
    doc['layers'].add(
      _child()
        ..['ind'] = 2
        ..['op'] = 6,
    );
    final bytes = utf8.encode(jsonEncode(doc));
    final streamed = LottieScene.fromBytes(bytes);
    addTearDown(streamed.dispose);
    for (final scene in [_compile(doc), streamed]) {
      final fork = scene.fork(warm: true);
      addTearDown(fork.dispose);
      expect(_keys(scene), [0, 0, 0, 3, 3, 3, 6, 6, 6, 6]);
      expect(_keys(fork), _keys(scene));
      for (final native in [false, true]) {
        final ws = RasterWorkspace(
          preferNative: native,
          temporalReuseDst: true,
        );
        final full = RasterWorkspace(
          preferNative: native,
          temporalTiles: false,
          retainCoverage: false,
        );
        final actual = NativePixelBuffer(1024);
        final expected = NativePixelBuffer(1024);
        addTearDown(ws.dispose);
        addTearDown(full.dispose);
        addTearDown(actual.dispose);
        addTearDown(expected.dispose);
        for (final f in [0.0, 2.0, 3.0, 5.0, 2.0, 9.0, 0.0, 1.0]) {
          renderSceneSoftware(scene, f, expected, 32, 32, full);
          renderSceneSoftware(fork, f, actual, 32, 32, ws);
          expect(
            actual.typedList,
            orderedEquals(expected.typedList),
            reason: 'frame=$f',
          );
          expect(actual.typedList[1], f >= 3 ? 0 : 0xffff0000);
        }
        expect(ws.reusedFrames, 3);
      }
    }
  });

  test('parent indices belong to their own composition even when inlined', () {
    Map<String, dynamic> parent(int x) => {
      'ind': 5,
      'ty': 3,
      'ks': {
        'p': {
          'k': [x, 0],
        },
      },
    };
    Map<String, dynamic> masked(int id) =>
        _box(id: id, parent: 5)
          ..['masksProperties'] = [
            {
              'mode': 'a',
              'pt': {
                'k': {
                  'v': [
                    [0, 0],
                    [6, 0],
                    [6, 6],
                    [0, 6],
                  ],
                  'i': List.filled(4, [0, 0]),
                  'o': List.filled(4, [0, 0]),
                  'c': true,
                },
              },
            },
          ];
    final doc = _nested(_child(), [parent(16), masked(2)]);
    doc['layers'] = [parent(2), _child(), masked(2), masked(3)];
    final scene = _compile(doc);
    final session = LottieSoftwareSession(
      scene,
      pixelWidth: 32,
      pixelHeight: 32,
    );
    addTearDown(session.dispose);
    final pixels = session.renderFrame(0);
    expect(pixels[3], 0xffff0000);
    expect(pixels[17], 0xffff0000);
  });

  test(
    'reverse time, remapping and nonintegral stretch respect boundaries',
    () {
      final layer = _box()
        ..['ip'] = 2
        ..['op'] = 7;
      final reversed = _compile(
        _nested(
          _child()
            ..['sr'] = -1
            ..['st'] = 9,
          [layer],
        ),
      );
      expect(_keys(reversed), [0, 0, 0, 3, 3, 3, 3, 3, 8, 8]);
      final remapped = _compile(
        _nested(_child()..['tm'] = _hold(4, [0], [1]), [layer]),
      );
      expect(_keys(remapped), [0, 0, 0, 0, 4, 4, 4, 4, 4, 4]);
      final stretched = _compile(_nested(_child()..['sr'] = 1.5, [layer]));
      expect(_keys(stretched), List.generate(10, (i) => i));
    },
  );

  test('fractional visibility and matte source samples split holds', () {
    final matte = _box()
      ..['ip'] = 1.26
      ..['op'] = 8.25;
    matte['ks']['o'] = _hold(4.25, [100], [20]);
    final scene = _compile(
      _document([matte, _box(id: 2)..['tt'] = 1])
        ..['ip'] = .25
        ..['op'] = 10.25,
    );
    expect(_keys(scene), [0, 0, 2, 2, 4, 4, 4, 4, 8, 8]);
    expect(_keys(scene, 4), [0, 0, 2, 2]);
    expect(scene.canonicalSourceFrame(5, 8193), 5);
    expect(_keys(scene), [0, 0, 2, 2, 4, 4, 4, 4, 8, 8]);
  });

  test('resident skips require the same storage, layout, scene and sample', () {
    final box = _box();
    box['ks']['p'] = _hold(5, [0, 0], [12, 0]);
    final scene = _compile(_document([box]));
    final other = scene.fork();
    final ws = RasterWorkspace(temporalReuseDst: true);
    final pixels = NativePixelBuffer(34 * 32);
    addTearDown(ws.dispose);
    addTearDown(other.dispose);
    addTearDown(pixels.dispose);
    void draw(
      double f, {
      int stride = 32,
      int width = 32,
      LottieScene? target,
    }) => renderSceneSoftware(
      target ?? scene,
      f,
      pixels,
      width,
      32,
      ws,
      rowStride: stride,
    );
    draw(0);
    expect(scene.hasCanonicalSourceFrames, isFalse);
    draw(1.5);
    draw(2);
    expect(scene.hasCanonicalSourceFrames, isFalse);
    draw(3);
    draw(3);
    expect(ws.reusedFrames, 2);
    pixels.reallocate(34 * 32, 0);
    draw(4);
    expect(pixels.typedList[0], 0xffff0000);
    draw(4, stride: 34);
    draw(4, stride: 34, width: 31);
    draw(4, target: other);
    draw(4);
    ws.releaseScene(scene);
    draw(4);
    ws.trimScratch(aggressive: true);
    draw(4);
    ws.resetCaches();
    draw(4);
    draw(5);
    expect(pixels.typedList[0], 0);
    expect(ws.reusedFrames, 2);
    draw(9);
    expect(ws.reusedFrames, 3);
  });
}
