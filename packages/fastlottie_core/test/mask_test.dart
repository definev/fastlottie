import 'dart:typed_data';

import 'package:fastlottie_core/fastlottie_core.dart';
import 'package:fastvector/fastvector.dart';
import 'package:test/test.dart';

import '../../../test/mask_fixtures.dart';
import '../../../test/path_fixtures.dart'
    show animated, constant, fill, matteScene;

LottieScene _compile(Map<String, dynamic> doc) {
  final scene = LottieScene.compile(doc, const FastLottieOptions());
  addTearDown(scene.dispose);
  return scene;
}

Uint8List _render(
  LottieScene scene,
  double frame, {
  required int pixelWidth,
  required int pixelHeight,
}) {
  final session = LottieSoftwareSession(
    scene,
    pixelWidth: pixelWidth,
    pixelHeight: pixelHeight,
  );
  try {
    session.renderFrame(frame);
    return session.copyBgraBytes();
  } finally {
    session.dispose();
  }
}

void main() {
  test(
    'Lottie scene emits a matte to a portable recorder and the CPU canvas',
    () {
      final animation = _compile(matteScene(1));
      final backend = SoftwareVectorBackend(preferNative: false);
      final surface = PixelBufferSurface(256, 256);
      final canvas = backend.openCanvas(surface);
      final recording = VectorCommandRecorder.portable();
      addTearDown(backend.dispose);
      addTearDown(surface.dispose);
      addTearDown(canvas.dispose);
      addTearDown(recording.dispose);

      animation.draw(recording, animation.start);
      recording.replay(canvas);
      final rendered = surface.copyBgraBytes();
      expect(surface.buffer.typedList[128 * 256 + 100] >>> 24, 255);
      expect(surface.buffer.typedList[128 * 256 + 200], 0);

      surface.buffer.typedList.fillRange(0, 256 * 256, 0);
      animation.draw(canvas, animation.start);
      expect(surface.copyBgraBytes(), rendered);
    },
  );

  test('Software RLE rasterizer renders masked layers correctly', () {
    final doc = solidSceneWithMask(
      masks: [
        maskObject(pt: constant(maskPathRect(50, 50, 100, 100)), mode: 'a'),
      ],
      sc: '#0000FF',
    );
    final comp = _compile(doc);
    final buf = _render(comp, 0, pixelWidth: 256, pixelHeight: 256);
    expect(buf.length, 256 * 256 * 4);

    // Pixel at (100, 100) is inside mask (50..150, 50..150) -> should be colored.
    final insideIdx = (100 * 256 + 100) * 4;
    // BGRA format: B, G, R, A
    expect(buf[insideIdx + 0], greaterThan(200)); // Blue
    expect(buf[insideIdx + 3], greaterThan(200)); // Alpha

    // Pixel at (10, 10) is outside mask -> should be completely transparent (0).
    final outsideIdx = (10 * 256 + 10) * 4;
    expect(buf[outsideIdx + 3], 0);

    // Pixel at (200, 200) is outside mask -> should be completely transparent (0).
    final outsideIdx2 = (200 * 256 + 200) * 4;
    expect(buf[outsideIdx2 + 3], 0);
  });

  test('software difference and subtract masks compose in authoring order', () {
    final doc = solidSceneWithMask(
      masks: [
        maskObject(pt: constant(maskPathRect(20, 20, 100, 100))),
        maskObject(pt: constant(maskPathRect(60, 20, 100, 100)), mode: 'f'),
        maskObject(
          pt: constant(maskPathRect(130, 20, 20, 100)),
          mode: 's',
          o: constant(50),
        ),
      ],
    );
    final composition = _compile(doc);
    final session = LottieSoftwareSession(
      composition,
      pixelWidth: 256,
      pixelHeight: 256,
    );
    addTearDown(session.dispose);
    final pixels = session.renderFrame(0);
    int alpha(int x) => pixels[60 * 256 + x] >>> 24;
    expect(
      [alpha(30), alpha(80), alpha(125), alpha(155), alpha(170)],
      [255, 0, 255, 255, 0],
    );
    expect(alpha(140), closeTo(128, 1));
  });

  test('single mask opacity scales the composite of overlapping paints', () {
    final doc = shapeSceneWithMask(
      masks: [
        maskObject(
          pt: constant(maskPathRect(35, 35, 100, 100)),
          o: animated([50], [0]),
        ),
      ],
      shape: {
        'ty': 'rc',
        'p': constant([85, 85]),
        's': constant([200, 200]),
      },
      paint: fill([1, 0, 0]),
    );
    final items = doc['layers'][0]['shapes'][0]['it'] as List;
    items.insert(2, fill([0, 0, 1]));
    final session = LottieSoftwareSession(
      _compile(doc),
      pixelWidth: 256,
      pixelHeight: 256,
    );
    addTearDown(session.dispose);
    for (final (frame, alpha) in [(0.0, 128), (59.0, 0), (0.0, 128)]) {
      final pixels = session.renderFrame(frame);
      expect(pixels[85 * 256 + 85] >>> 24, alpha);
      expect(pixels[85 * 256 + 20], 0);
    }
  });

  test('mask expansion animates across positive and negative distances', () {
    final doc = solidSceneWithMask(
      masks: [
        maskObject(
          pt: constant(maskPathRect(50, 50, 100, 100)),
          x: animated([12], [-60]),
        ),
      ],
    );
    // Blended layers use mask bounds to size their software render region.
    doc['layers'][0]['bm'] = 1;
    final session = LottieSoftwareSession(
      _compile(doc),
      pixelWidth: 256,
      pixelHeight: 256,
    );
    addTearDown(session.dispose);
    for (final (frame, outside, inside, center) in [
      (0.0, 255, 255, 255),
      (20.0, 0, 0, 255),
      (59.0, 0, 0, 0),
      (0.0, 255, 255, 255),
    ]) {
      final pixels = session.renderFrame(frame);
      int alpha(int x) => pixels[100 * 256 + x] >>> 24;
      expect(
        [alpha(32), alpha(44), alpha(56), alpha(100)],
        [0, outside, inside, center],
      );
    }
  });

  test('retained mask coverage matches uncached output across seeks', () {
    final doc = solidSceneWithMask(
      masks: [
        maskObject(pt: constant(maskPathRect(10.5, 25.5, 100, 80))),
        maskObject(pt: constant(maskPathRect(30.5, 40.5, 45, 40)), mode: 'f'),
      ],
    );
    final layer = doc['layers'][0] as Map<String, dynamic>;
    layer['ks']['o'] = animated([50], [100]);
    final comp = _compile(doc);
    final cached = LottieSoftwareSession(
      comp,
      pixelWidth: 191,
      pixelHeight: 163,
    );
    final uncached = LottieSoftwareSession(
      comp,
      pixelWidth: 191,
      pixelHeight: 163,
      retainCoverage: false,
    );
    try {
      int? retainedBytes;
      for (final frame in [0.0, 30.0, 59.0, 0.0]) {
        expect(
          cached.renderFrame(frame),
          orderedEquals(uncached.renderFrame(frame)),
        );
        retainedBytes ??= cached.retainedCoverageBytes;
        expect(cached.retainedCoverageBytes, retainedBytes);
      }
      expect(retainedBytes, greaterThan(0));
      expect(retainedBytes, lessThanOrEqualTo(1024 * 1024));
      expect(uncached.retainedCoverageBytes, 0);
    } finally {
      cached.dispose();
      uncached.dispose();
    }
  });
}
