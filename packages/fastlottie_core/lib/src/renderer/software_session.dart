import 'dart:typed_data';

import 'package:fastvector/fastvector.dart';

import 'raster_core.dart';

/// Software rasterization of [LottieScene] with reusable storage across frames.
final class LottieSoftwareSession {
  /// Creates a reusable software raster workspace for the given dimensions.
  LottieSoftwareSession(
    LottieScene scene, {
    required this.pixelWidth,
    required this.pixelHeight,
    bool preferNative = true,
    bool retainCoverage = true,
    bool retainLoopCoverage = false,
    int? loopCoverageByteBudget,
    bool fuseFillTransforms = defaultFuseFillTransforms,
    bool nativeStroke = true,
    bool takeOwnership = false,
  }) : _ws = RasterWorkspace(
         initialHeight: pixelHeight,
         preferNative: preferNative,
         retainCoverage: retainCoverage,
         retainLoopCoverage: retainLoopCoverage,
         loopCoverageByteBudget: loopCoverageByteBudget,
         fuseFillTransforms: fuseFillTransforms,
         nativeStroke: nativeStroke,
         temporalReuseDst: true,
       ),
       _surface = PixelBufferSurface(pixelWidth, pixelHeight),
       _scene = takeOwnership ? scene : scene.fork();

  /// Width of the output buffer in pixels.
  final int pixelWidth;

  /// Height of the output buffer in pixels.
  final int pixelHeight;
  final RasterWorkspace _ws;
  final RasterScene _scene;
  final PixelBufferSurface _surface;

  /// Returns an owned BGRA8888 copy of the current frame.
  Uint8List copyBgraBytes() => _surface.copyBgraBytes();

  /// Retained mask and draw coverage, including per-entry overhead estimates.
  int get retainedCoverageBytes => _ws.retainedCoverageBytes;

  /// Allocated temporary pixel planes, excluding the output and span buffers.
  int get scratchPixelBytes => _ws.scratchPixelBytes;

  /// Number of fills using device-space path flattening.
  int get fusedFillDraws => _ws.fusedFillDraws;

  /// Number of native coverage calls borrowing geometry buffers.
  int get borrowedCoverageDraws => _ws.borrowedCoverageDraws;

  /// Number of native coverage calls copying geometry into scratch buffers.
  int get copiedCoverageDraws => _ws.copiedCoverageDraws;

  /// Number of solid draws fused into native rasterization.
  int get fusedNativeSolidDraws => _ws.fusedNativeSolidDraws;

  /// Number of mattes composited by a native kernel.
  int get nativeMatteComposites => _ws.nativeMatteComposites;

  /// Borrowed, read-only view of the current frame. Consume it before the
  /// next render or disposal. Use [copyBgraBytes] to retain an owned snapshot.
  /// The renderer can reuse pixels from the previous frame.
  Uint32List get pixels => _surface.buffer.typedList;

  /// Releases the output buffer and raster workspace.
  void dispose() {
    _ws.dispose();
    _surface.dispose();
    _scene.dispose();
  }

  /// Renders the source frame into [pixels], overwriting the previous result.
  Uint32List renderFrame(double frame) {
    final buffer = _surface.buffer;
    renderSceneSoftware(_scene, frame, buffer, pixelWidth, pixelHeight, _ws);
    return buffer.typedList;
  }
}
