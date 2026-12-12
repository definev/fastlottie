import 'dart:typed_data';
import 'dart:ui' as ui;

import 'package:fastlottie_core/fastlottie_core.dart';
import 'package:flutter/foundation.dart' show visibleForTesting;

import 'composition.dart';

/// A reusable session for software rasterization of a Flutter composition.
@visibleForTesting
class FastLottieSoftwareSession {
  FastLottieSoftwareSession(
    FastLottieComposition composition, {
    required int pixelWidth,
    required int pixelHeight,
    bool preferNative = true,
    bool retainCoverage = true,
    bool retainLoopCoverage = false,
    int? loopCoverageByteBudget,
    bool fuseFillTransforms = defaultFuseFillTransforms,
    bool nativeStroke = true,
    bool usePreparedScene = false,
  }) : _session = LottieSoftwareSession(
         usePreparedScene ? composition.takeScene() : composition.sceneTemplate,
         pixelWidth: pixelWidth,
         pixelHeight: pixelHeight,
         preferNative: preferNative,
         retainCoverage: retainCoverage,
         retainLoopCoverage: retainLoopCoverage,
         loopCoverageByteBudget: loopCoverageByteBudget,
         fuseFillTransforms: fuseFillTransforms,
         nativeStroke: nativeStroke,
         takeOwnership: usePreparedScene,
       );

  final LottieSoftwareSession _session;

  int get pixelWidth => _session.pixelWidth;
  int get pixelHeight => _session.pixelHeight;
  int get retainedCoverageBytes => _session.retainedCoverageBytes;
  int get scratchPixelBytes => _session.scratchPixelBytes;
  int get fusedFillDraws => _session.fusedFillDraws;
  int get borrowedCoverageDraws => _session.borrowedCoverageDraws;
  int get copiedCoverageDraws => _session.copiedCoverageDraws;
  int get fusedNativeSolidDraws => _session.fusedNativeSolidDraws;
  int get nativeMatteComposites => _session.nativeMatteComposites;
  Uint32List get pixels => _session.pixels;

  Uint32List renderFrame(double frame) => _session.renderFrame(frame);
  void dispose() => _session.dispose();
}

/// Renders a single [composition] [frame] using the software rasterizer
/// into a premultiplied BGRA8888 pixel buffer `[w * h * 4]`
/// compatible with [ui.PixelFormat.bgra8888].
@visibleForTesting
Uint8List debugRenderSoftwareFrame(
  FastLottieComposition composition,
  double frame, {
  required int pixelWidth,
  required int pixelHeight,
}) {
  final session = FastLottieSoftwareSession(
    composition,
    pixelWidth: pixelWidth,
    pixelHeight: pixelHeight,
  );
  try {
    session.renderFrame(frame);
    return session._session.copyBgraBytes();
  } finally {
    session.dispose();
  }
}
