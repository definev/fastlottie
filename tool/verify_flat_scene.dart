// ignore_for_file: avoid_print
import 'dart:io';

import 'package:fastlottie/decoding.dart';
import 'package:fastlottie/src/platform/simd_stub.dart'
    if (dart.library.ffi) 'package:fastlottie/src/platform/simd_io.dart';
import 'package:fastlottie/src/raster/raster_core.dart';
import 'package:fastlottie/src/scene/options.dart';

List<String> _discoverCorpus() {
  final results = <String>[];
  void addDir(String dirPath, {bool recursive = true}) {
    final dir = Directory(dirPath);
    if (!dir.existsSync()) return;
    final entries = dir.listSync(recursive: recursive);
    entries.sort((a, b) => a.path.compareTo(b.path));
    for (final e in entries) {
      if (e is File && (e.path.endsWith('.json') || e.path.endsWith('.tgs'))) {
        results.add(e.path);
      }
    }
  }

  addDir('test/fixtures', recursive: false);
  addDir('test/fixtures/tgs', recursive: true);
  addDir('example/assets/tgs', recursive: true);
  addDir('example/assets/ui', recursive: true);
  addDir('example/assets/showcase', recursive: true);
  addDir('rlottie-master/example/resource', recursive: true);
  addDir('thorvg-main/test/res', recursive: true);
  return results;
}

int _maxChannelDiff(NativePixelBuffer a, NativePixelBuffer b, int count) {
  final pa = a.typedList;
  final pb = b.typedList;
  var maxD = 0;
  for (var i = 0; i < count; i++) {
    final x = pa[i];
    final y = pb[i];
    if (x == y) continue;
    final d0 = ((x & 0xff) - (y & 0xff)).abs();
    final d1 = (((x >>> 8) & 0xff) - ((y >>> 8) & 0xff)).abs();
    final d2 = (((x >>> 16) & 0xff) - ((y >>> 16) & 0xff)).abs();
    final d3 = ((x >>> 24) - (y >>> 24)).abs();
    if (d0 > maxD) maxD = d0;
    if (d1 > maxD) maxD = d1;
    if (d2 > maxD) maxD = d2;
    if (d3 > maxD) maxD = d3;
  }
  return maxD;
}

const _benchPaths = <String>[
  'test/fixtures/features.json',
  'test/fixtures/icon.json',
  'test/fixtures/many_shapes.json',
  'test/fixtures/morph.json',
  'test/fixtures/static.json',
  'test/fixtures/tgs/NotoEmoji/emoji_u1fa99.tgs',
  'rlottie-master/example/resource/tractor.json',
  'test/fixtures/tgs/NotoEmoji/emoji_u1f32a_fe0f.tgs',
  'test/fixtures/tgs/NotoEmoji/emoji_u1f968.tgs',
  'test/fixtures/tgs/NotoEmoji/emoji_u1f94e.tgs',
  'test/fixtures/tgs/NotoEmoji/emoji_u26be.tgs',
  'test/fixtures/tgs/NotoEmoji/emoji_u1f957.tgs',
  'rlottie-master/example/resource/1667-firework.json',
  'test/fixtures/tgs/NotoEmoji/emoji_u1f426_200d_1f525.tgs',
  'rlottie-master/example/resource/27746-joypixels-partying-face-emoji-animation.json',
  'test/fixtures/tgs/NotoEmoji/emoji_u1f9ad.tgs',
  'test/fixtures/tgs/NotoEmoji/emoji_u1f680.tgs',
  'test/fixtures/tgs/NotoEmoji/emoji_u1f30f.tgs',
];

void main() {
  final files = _discoverCorpus();
  const strictOpts = FastLottieOptions();
  const lenientOpts = FastLottieOptions(
    compliance: FastLottieCompliance.lenient,
  );

  const paritySize = 64;
  final bufLegacy = NativePixelBuffer(paritySize * paritySize);
  final bufFlat = NativePixelBuffer(paritySize * paritySize);
  final wsLegacy = RasterWorkspace(retainCoverage: false, preferNative: true);
  final wsFlat = RasterWorkspace(retainCoverage: false, preferNative: true);

  var testedFiles = 0;
  var testedFrames = 0;
  var exactFrames = 0;
  var within1Frames = 0;
  var within2Frames = 0;
  var badFrames = 0;
  var globalMaxDiff = 0;
  final outliers = <String>[];

  print(
    '=== 1. Pixel Parity Verification (Legacy Tree vs FlatScene @ ${paritySize}x$paritySize) ===',
  );
  for (final path in files) {
    RasterScene scene;
    try {
      final decoded = decodeLottieBytes(File(path).readAsBytesSync());
      try {
        scene = RasterScene.compileBytes(decoded, strictOpts);
      } on UnsupportedLottieException {
        scene = RasterScene.compileBytes(decoded, lenientOpts);
      }
    } catch (_) {
      continue;
    }

    testedFiles++;
    final nFrames = scene.end > scene.start ? 4 : 1;
    final legacyFork = scene.fork(warm: true);
    final flatFork = scene.fork(warm: true);
    var fileMaxDiff = 0;

    for (var s = 0; s < nFrames; s++) {
      final f = nFrames == 1
          ? scene.start
          : scene.start + (scene.end - scene.start) * (s / nFrames);
      debugRenderSceneSoftwareLegacyTree(
        legacyFork,
        f,
        bufLegacy,
        paritySize,
        paritySize,
        wsLegacy,
      );
      renderSceneSoftware(flatFork, f, bufFlat, paritySize, paritySize, wsFlat);
      final d = _maxChannelDiff(bufLegacy, bufFlat, paritySize * paritySize);
      testedFrames++;
      if (d == 0) {
        exactFrames++;
      } else if (d <= 1) {
        within1Frames++;
      } else if (d <= 2) {
        within2Frames++;
      } else {
        badFrames++;
      }
      if (d > fileMaxDiff) fileMaxDiff = d;
      if (d > globalMaxDiff) globalMaxDiff = d;
    }
    if (fileMaxDiff > 2) {
      outliers.add('$path (maxDiff=$fileMaxDiff)');
    }
    wsLegacy.releaseScene(legacyFork);
    wsFlat.releaseScene(flatFork);
  }

  bufLegacy.dispose();
  bufFlat.dispose();
  wsLegacy.dispose();
  wsFlat.dispose();

  print(
    'Tested $testedFiles files / $testedFrames frames:\n'
    '  exact (diff=0):   $exactFrames (${(exactFrames * 100 / testedFrames).toStringAsFixed(2)}%)\n'
    '  within 1 LSB:     $within1Frames\n'
    '  within 2 LSB:     $within2Frames\n'
    '  outliers (>2):    $badFrames (globalMaxDiff=$globalMaxDiff)',
  );
  for (final o in outliers.take(20)) {
    print('  OUTLIER: $o');
  }

  // 2. AOT Speedup Benchmark (Legacy Tree vs FlatScene @ 128x128)
  print(
    '\n=== 2. AOT Speedup Benchmark (Legacy Tree vs FlatScene @ 128x128) ===',
  );
  const size = 128;
  final pixels = NativePixelBuffer(size * size);

  for (final path in _benchPaths) {
    if (!File(path).existsSync()) continue;
    final decoded = decodeLottieBytes(File(path).readAsBytesSync());
    RasterScene template;
    try {
      template = RasterScene.compileBytes(decoded, strictOpts);
    } on UnsupportedLottieException {
      template = RasterScene.compileBytes(decoded, lenientOpts);
    }
    final sceneLegacy = template.fork(warm: true);
    final sceneFlat = template.fork(warm: true);
    final wsL = RasterWorkspace(retainCoverage: true, preferNative: true);
    final wsF = RasterWorkspace(retainCoverage: true, preferNative: true);

    final nFrames = template.end > template.start ? 16 : 1;
    final frames = List<double>.generate(
      nFrames,
      (i) => nFrames == 1
          ? template.start
          : template.start + (template.end - template.start) * (i / nFrames),
    );

    // Warmup
    for (final f in frames) {
      debugWalkSceneTreeOnly(sceneLegacy, f, size, size, wsL);
      debugWalkFlatSceneOnly(sceneFlat, f, size, size, wsF);
      debugRenderSceneSoftwareLegacyTree(
        sceneLegacy,
        f,
        pixels,
        size,
        size,
        wsL,
      );
      renderSceneSoftware(sceneFlat, f, pixels, size, size, wsF);
    }

    // Interleaved A/B measurement (11 pairs) to cancel CPU frequency drift.
    (double, double) benchAB(
      void Function(double f) fnA,
      void Function(double f) fnB,
    ) {
      final aSamples = <double>[];
      final bSamples = <double>[];
      for (var b = 0; b < 11; b++) {
        var iters = 0;
        final swA = Stopwatch()..start();
        while (swA.elapsedMilliseconds < 15 || iters < 3) {
          for (final f in frames) {
            fnA(f);
          }
          iters++;
        }
        swA.stop();
        final swB = Stopwatch()..start();
        for (var i = 0; i < iters; i++) {
          for (final f in frames) {
            fnB(f);
          }
        }
        swB.stop();
        aSamples.add(swA.elapsedMicroseconds / (iters * frames.length));
        bSamples.add(swB.elapsedMicroseconds / (iters * frames.length));
      }
      aSamples.sort();
      bSamples.sort();
      return (aSamples[aSamples.length ~/ 2], bSamples[bSamples.length ~/ 2]);
    }

    var sink = 0.0;
    final (walkOld, walkNew) = benchAB(
      (f) => sink += debugWalkSceneTreeOnly(sceneLegacy, f, size, size, wsL),
      (f) => sink += debugWalkFlatSceneOnly(sceneFlat, f, size, size, wsF),
    );
    final (renOld, renNew) = benchAB(
      (f) => debugRenderSceneSoftwareLegacyTree(
        sceneLegacy,
        f,
        pixels,
        size,
        size,
        wsL,
      ),
      (f) => renderSceneSoftware(sceneFlat, f, pixels, size, size, wsF),
    );

    final walkDelta = walkOld == 0
        ? 0.0
        : (walkNew - walkOld) * 100.0 / walkOld;
    final renDelta = renOld == 0 ? 0.0 : (renNew - renOld) * 100.0 / renOld;
    final name = path.split('/').last;
    print(
      '  ${name.padRight(34)} '
      'walk: ${walkOld.toStringAsFixed(1).padLeft(5)} -> ${walkNew.toStringAsFixed(1).padLeft(5)}us (${walkDelta >= 0 ? "+" : ""}${walkDelta.toStringAsFixed(1).padLeft(5)}%) | '
      'render: ${renOld.toStringAsFixed(1).padLeft(6)} -> ${renNew.toStringAsFixed(1).padLeft(6)}us (${renDelta >= 0 ? "+" : ""}${renDelta.toStringAsFixed(1).padLeft(5)}%)',
    );
    if (sink.isNaN) print('nan');

    wsL.dispose();
    wsF.dispose();
  }
  pixels.dispose();
}
