import 'dart:typed_data';

import 'package:fastlottie_core/fastlottie_core.dart';
import 'package:test/test.dart';

import '../../../test/path_fixtures.dart' show constant, fill;
import '../../../test/polystar_fixtures.dart';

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
  test('software RLE rasterizer renders star and polygon correctly', () {
    final starJson = starScene(
      star: polyStarShape(
        sy: 1,
        pt: constant(5),
        or: constant(80),
        ir: constant(40),
      ),
      paint: fill([1.0, 0.0, 0.0]),
    );
    final comp = _compile(starJson);
    final bgra = _render(comp, 0, pixelWidth: 256, pixelHeight: 256);
    expect(bgra.length, 256 * 256 * 4);
    // Ensure red pixels were rasterized in the center
    final centerPixel = (128 * 256 + 128) * 4;
    expect(bgra[centerPixel + 2], greaterThan(200)); // R in BGRA
    expect(bgra[centerPixel + 3], 255); // Alpha

    final polyJson = starScene(
      star: polyStarShape(sy: 2, pt: constant(6), or: constant(80)),
      paint: fill([0.0, 1.0, 0.0]),
    );
    final polyComp = _compile(polyJson);
    final polyBgra = _render(polyComp, 0, pixelWidth: 256, pixelHeight: 256);
    expect(polyBgra[centerPixel + 1], greaterThan(200)); // G in BGRA
    expect(polyBgra[centerPixel + 3], 255); // Alpha
  });
}
