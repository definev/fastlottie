@TestOn('vm')
library;

import 'package:fastlottie_core/fastlottie_core.dart';
import 'package:fastvector/fastvector.dart';
import 'package:test/test.dart';

import '../../../test/merge_paths_fixtures.dart' show mergeOp;
import '../../../test/path_fixtures.dart'
    show animated, constant, fill, line, rectangle, scene, stroke, trim;
import 'fused_fill_test.dart' show morphFill;

LottieScene _compile(Map<String, dynamic> document) {
  final result = LottieScene.compile(document, const FastLottieOptions());
  addTearDown(result.dispose);
  return result;
}

RasterWorkspace _workspace({bool retain = true, bool tiles = true}) {
  final ws = RasterWorkspace(retainCoverage: retain, temporalTiles: tiles);
  addTearDown(ws.dispose);
  return ws;
}

void _compare(
  LottieScene scene,
  RasterWorkspace ws,
  RasterWorkspace reference,
  int size,
  double frame,
) {
  final stride = size + 5;
  final pixels = NativePixelBuffer(stride * size);
  final expected = NativePixelBuffer(stride * size);
  try {
    for (final buffer in [pixels, expected]) {
      buffer.typedList.fillRange(0, stride * size, 0);
    }
    renderSceneSoftware(
      scene,
      frame,
      pixels,
      size,
      size,
      ws,
      rowStride: stride,
    );
    renderSceneSoftware(
      scene,
      frame,
      expected,
      size,
      size,
      reference,
      rowStride: stride,
    );
    expect(
      pixels.typedList,
      orderedEquals(expected.typedList),
      reason: 'size=$size frame=$frame',
    );
  } finally {
    pixels.dispose();
    expected.dispose();
  }
}

List<Map<String, dynamic>> _dash(dynamic offset) => [
  {'n': 'd', 'v': constant(14)},
  {'n': 'g', 'v': constant(6)},
  {'n': 'o', 'v': offset},
];

void main() {
  test(
    'local outlines survive animated paint, translation, seeks and resize',
    () {
      final document = scene([
        line(60),
        rectangle(120, 130, 120, 70),
        stroke()
          ..['w'] = constant(12)
          ..['c'] = animated([1, 0, 0], [0, 1, .5])
          ..['o'] = animated(90, 30)
          ..['d'] = _dash(constant(3)),
      ]);
      document['layers'][0]['ks']['p'] = animated([-15, 0], [35, 20]);
      final first = _compile(document);
      final fork = first.fork();
      addTearDown(fork.dispose);
      final cached = _workspace();
      final reference = _workspace(retain: false);
      expect(cached.temporalTiles, isTrue);
      _compare(first, cached, reference, 64, 0);
      final candidate = cached.retainedStrokeOutlineBytes;
      expect(candidate, greaterThan(0));
      _compare(first, cached, reference, 64, 1);
      final bytes = cached.retainedStrokeOutlineBytes;
      expect(bytes, greaterThan(candidate));
      for (final (size, frame) in [
        (64, 20.5),
        (257, 59.0),
        (64, 5.0),
        (64, 0.0),
      ]) {
        _compare(first, cached, reference, size, frame);
        expect(cached.retainedStrokeOutlineBytes, bytes);
      }
      cached.trimScratch(aggressive: true);
      _compare(first, cached, reference, 64, 12);
      _compare(fork, cached, reference, 64, 18);
      _compare(fork, cached, reference, 64, 19);
      expect(cached.retainedStrokeOutlineBytes, 2 * bytes);
      cached.releaseScene(first);
      expect(cached.retainedStrokeOutlineBytes, bytes);
      cached.resetCaches();
      expect(cached.retainedStrokeOutlineBytes, 0);
      expect(reference.retainedStrokeOutlineBytes, 0);
    },
  );

  test('animated geometry, width, trim and dash do not retain outlines', () {
    final cached = _workspace();
    final reference = _workspace(retain: false);
    for (final document in [
      morphFill(stroked: true),
      scene([line(80), stroke()..['w'] = animated(1, 18)]),
      scene([line(80), stroke()..['d'] = _dash(animated(0, 10))]),
      scene([
        line(80),
        stroke(),
        trim(constant(0), animated(20, 90), constant(0)),
      ]),
    ]) {
      final item = _compile(document);
      for (final frame in [0.0, 40.0, 15.5, 0.0]) {
        _compare(item, cached, reference, 95, frame);
      }
      expect(cached.retainedStrokeOutlineBytes, 0);
    }
  });

  test('changing scale waits for a repeat before retaining a stroke', () {
    final item = _compile(scene([line(70), stroke()]));
    final ws = _workspace();
    final reference = _workspace(retain: false, tiles: false);
    _compare(item, ws, reference, 64, 0);
    final candidate = ws.retainedStrokeOutlineBytes;
    for (final size in [128, 192, 256]) {
      _compare(item, ws, reference, size, 1);
      expect(ws.retainedStrokeOutlineBytes, candidate);
    }
    _compare(item, ws, reference, 256, 2);
    expect(ws.retainedStrokeOutlineBytes, greaterThan(candidate));
    ws.releaseScene(item);
    expect(ws.retainedStrokeOutlineBytes, 0);
  });

  test(
    'full path cache preserves older scenes and borrows scratch for overflow',
    () {
      final first = _compile(
        scene([
          rectangle(55, 55, 25, 25),
          fill([1, 0, 0]),
        ]),
      );
      final many = _compile(
        scene([
          for (var i = 0; i < RasterWorkspace.maxStaticPaths + 5; i++)
            {
              'ty': 'gr',
              'it': [line(10 + i % 230.0), stroke()],
            },
        ]),
      );
      final ws = _workspace();
      final reference = _workspace(retain: false, tiles: false);
      _compare(first, ws, reference, 64, 0);
      expect(ws.debugStaticPathCount, 1);
      for (final frame in [1.0, 2.0]) {
        _compare(many, ws, reference, 64, frame);
        expect(ws.debugStaticPathCount, RasterWorkspace.maxStaticPaths);
        expect(ws.retainedStrokeOutlineBytes, inInclusiveRange(1, 512 * 1024));
      }
      final merged = _compile(
        scene([
          rectangle(100, 100, 130, 130),
          rectangle(135, 135, 120, 120),
          mergeOp(2),
          rectangle(128, 128, 53, 60),
          mergeOp(3),
          stroke(),
        ]),
      );
      // Use a fresh reference so its merge result fits in the static cache.
      final fresh = _workspace(retain: false, tiles: false);
      for (final frame in [0.0, 1.0]) {
        _compare(merged, ws, fresh, 128, frame);
        expect(ws.debugStaticPathCount, RasterWorkspace.maxStaticPaths);
      }
      ws.releaseScene(many);
      expect(ws.debugStaticPathCount, 1);
      ws.releaseScene(merged);
      expect(ws.retainedStrokeOutlineBytes, 0);
    },
  );
}
