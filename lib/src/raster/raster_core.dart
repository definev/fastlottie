// Scene compilation and rasterization shared by Flutter and the browser worker.
import 'dart:convert';
import 'dart:math' as math;
import 'dart:typed_data';

import '../platform/geometry_kernel_stub.dart'
    if (dart.library.ffi) '../platform/geometry_kernel_io.dart';
import '../platform/raster_no_canvas.dart'
    if (dart.library.ui) '../platform/raster_flutter_canvas.dart';
import '../platform/simd_stub.dart'
    if (dart.library.ffi) '../platform/simd_io.dart'
    if (dart.library.js_interop) '../platform/simd_wasm.dart';
import '../platform/telemetry.dart';
import '../scene/lottie_json_reader.dart';
import '../scene/options.dart';
import '../scene/track.dart';
import 'raster_geometry.dart';
import 'scanline_rasterizer.dart';
import 'swar_blender.dart';

part '../scene/compiler.dart';
part '../scene/streaming_compiler.dart';
part '../scene/expressions.dart';
part '../scene/scene.dart';
part '../scene/fork.dart';
part '../scene/gradient.dart';
part '../scene/path_ops.dart';
part 'raster_workspace.dart';
part 'raster_profiler.dart';
part 'software_scene.dart';
part 'path_flattening.dart';
part 'polygon_boolean.dart';
part '../scene/content_key.dart';
part '../scene/flat_scene.dart';
part '../scene/scene_census.dart';

const _isWeb = bool.fromEnvironment('dart.library.js_interop');
const _isWasm = bool.fromEnvironment('dart.tool.dart2wasm');
const _isJs = _isWeb && !_isWasm;

// Browser workers ship as a separate precompiled asset. Keep its pixel
// algorithm aligned with the Flutter web host, including inline fallback.
const defaultFuseFillTransforms =
    _isWeb || bool.fromEnvironment('FASTLOTTIE_FUSED_FILL', defaultValue: true);
const _useNativeBezier =
    isGeometryKernelSupported &&
    bool.fromEnvironment('FASTLOTTIE_NATIVE_BEZIER', defaultValue: true);

/// Monotonic version of FastLottie's software rasterization and scene
/// evaluation pixel semantics, independent of the `.flcache` container format
/// version ([BitstreamStore.version]).
///
/// Bump this whenever a renderer or evaluator change can alter output pixels
/// for the same compiled scene (`contentKey`), so persisted `.flcache` files
/// written by older releases are invalidated on upgrade instead of serving
/// stale frames.
///
/// History:
/// - 1: Legacy FLC1 v2 software rasterizer (clamped cubic-bezier easing t).
/// - 2: Unbounded cubic-bezier anticipation/overshoot easing and isolated
///      precomp blend backdrops.
const int rasterSemanticsVersion = 2;

final class RasterScene {
  RasterScene._(this._compiler, [this.warnings = const []]);

  factory RasterScene.compile(
    Map<String, dynamic> document,
    FastLottieOptions options, {
    bool collectWarnings = true,
  }) {
    final warnings =
        collectWarnings && options.compliance == FastLottieCompliance.lenient
        ? <String, String>{}
        : null;
    final compiler = _Compiler(options)..compile(document, warnings: warnings);
    return RasterScene._(
      compiler,
      warnings == null || warnings.isEmpty
          ? const []
          : List.unmodifiable([
              for (final entry in warnings.entries)
                FastLottieWarning(entry.key, entry.value),
            ]),
    );
  }

  /// Parses UTF-8 Lottie JSON directly into a compiled [RasterScene] using
  /// packed Bezier point/number slabs to cut transient DOM allocations.
  factory RasterScene.compileBytes(
    Uint8List utf8Json,
    FastLottieOptions options, {
    bool collectWarnings = true,
  }) {
    final streamed = _tryCompileLottieBytesStreaming(utf8Json, options);
    if (streamed != null) return streamed;
    return RasterScene.compile(
      parseLottieJsonBytes(utf8Json, skipUnusedNames: true),
      options,
      collectWarnings: collectWarnings,
    );
  }

  final _Compiler _compiler;
  final List<FastLottieWarning> warnings;
  double get width => _compiler.width;
  double get height => _compiler.height;
  double get start => _compiler.start;
  double get end => _compiler.end;
  double get fps => _compiler.fps;
  int get commands => _compiler.commands;
  FastLottieOptions get options => _compiler.options;
  bool get isStatic => _compiler.isStatic;
  bool get hasCanonicalSourceFrames => _compiler.hasCanonicalSourceFrames;
  int canonicalSourceFrame(int index, int sourceTotalFrames) =>
      _compiler.canonicalSourceFrame(index, sourceTotalFrames);
  String get contentKey {
    final key = _computeCompositionContentKey(_compiler);
    // Device-space flattening can alter edge pixels, so it uses a separate
    // cache namespace from the original rasterizer.
    return defaultFuseFillTransforms ? '${key}_fused1' : key;
  }

  RasterScene fork({bool warm = false}) =>
      RasterScene._(_Fork(warm: warm).scene(_compiler), warnings);

  void draw(Object canvas, double frame) =>
      _compiler.draw(canvas as Canvas, frame);

  void dispose() => _compiler.dispose();
}

/// Draw into caller-owned pixels. [rowStride] is in pixels (not bytes) and
/// defaults to [width]. The allocation must hold rowStride * height pixels.
void renderSceneSoftware(
  RasterScene scene,
  double frame,
  NativePixelBuffer pixels,
  int width,
  int height,
  RasterWorkspace workspace, {
  int? rowStride,
}) => _renderSceneSoftware(
  scene._compiler,
  frame,
  pixels,
  width,
  height,
  workspace,
  rowStride: rowStride,
);
