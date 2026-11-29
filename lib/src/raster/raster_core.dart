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
import '../scene/lottie_json_reader.dart';
import '../scene/options.dart';
import '../scene/track.dart';
import 'raster_geometry.dart';
import 'scanline_rasterizer.dart';
import 'swar_blender.dart';

part '../scene/compiler.dart';
part '../scene/expressions.dart';
part '../scene/scene.dart';
part '../scene/fork.dart';
part '../scene/scene_snapshot.dart';
part '../scene/gradient.dart';
part '../scene/path_ops.dart';
part 'raster_workspace.dart';
part 'software_scene.dart';
part 'path_flattening.dart';
part 'polygon_boolean.dart';
part '../scene/content_key.dart';

const _isWeb = bool.fromEnvironment('dart.library.js_interop');
const _isWasm = bool.fromEnvironment('dart.tool.dart2wasm');
const _isJs = _isWeb && !_isWasm;

// Browser workers ship as a separate precompiled asset. Keep its pixel
// algorithm aligned with the Flutter web host, including inline fallback.
const defaultFuseFillTransforms =
    _isWeb || bool.fromEnvironment('FASTLOTTIE_FUSED_FILL', defaultValue: true);
const _useNativeBezier = bool.fromEnvironment(
  'FASTLOTTIE_NATIVE_BEZIER',
  defaultValue: true,
);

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

typedef _SnapshotMetadata = ({
  double width,
  double height,
  double start,
  double end,
  double fps,
  int commands,
  FastLottieOptions options,
  bool isStatic,
  String key,
  int sourceBytes,
});

final class RasterScene {
  RasterScene._(_Compiler compiler)
    : _compilerState = compiler,
      _snapshot = null,
      _metadata = null,
      _deferredPlayback = false;

  RasterScene._snapshotTemplate(
    Uint8List bytes,
    _SnapshotMetadata metadata, [
    this._deferredPlayback = false,
  ]) : _compilerState = null,
       _snapshot = bytes,
       _metadata = metadata;

  factory RasterScene.compile(
    Map<String, dynamic> document,
    FastLottieOptions options,
  ) => RasterScene._(_Compiler(options)..compile(document));

  /// Parses UTF-8 Lottie JSON directly into a compiled [RasterScene] using
  /// packed Bezier point/number slabs to cut transient DOM allocations.
  factory RasterScene.compileBytes(
    Uint8List utf8Json,
    FastLottieOptions options,
  ) => RasterScene._(
    _Compiler(options)..compile(parseLottieJsonBytes(utf8Json)),
  );

  _Compiler? _compilerState;
  _Compiler get _compiler =>
      _compilerState ??= _SceneSnapshot.decode(_snapshot!, warm: true).compiler;
  final Uint8List? _snapshot;
  final _SnapshotMetadata? _metadata;
  final bool _deferredPlayback;
  bool get debugHasPlaybackState => _compilerState != null;
  double get width => _metadata?.width ?? _compiler.width;
  double get height => _metadata?.height ?? _compiler.height;
  double get start => _metadata?.start ?? _compiler.start;
  double get end => _metadata?.end ?? _compiler.end;
  double get fps => _metadata?.fps ?? _compiler.fps;
  int get commands => _metadata?.commands ?? _compiler.commands;
  FastLottieOptions get options => _metadata?.options ?? _compiler.options;
  bool get isStatic => _metadata?.isStatic ?? _compiler.isStatic;
  String get contentKey {
    final metadata = _metadata;
    if (metadata != null) return metadata.key;
    final key = _computeCompositionContentKey(_compiler);
    // Device-space flattening can alter edge pixels, so it uses a separate
    // cache namespace from the original rasterizer.
    return defaultFuseFillTransforms ? '${key}_fused1' : key;
  }

  RasterScene fork({bool warm = false}) => _snapshot == null
      ? RasterScene._(_Fork(warm: warm).scene(_compiler))
      : _deferredPlayback
      ? RasterScene._snapshotTemplate(_snapshot, _metadata!, true)
      : restoreSnapshot(_snapshot, warm: warm).scene;

  /// A restored scene can be the first player's graph. Its template stores
  /// only trusted bytes and metadata; later forks restore fresh player state.
  RasterScene snapshotTemplate(Uint8List bytes, String key, int sourceBytes) =>
      RasterScene._snapshotTemplate(bytes, (
        width: width,
        height: height,
        start: start,
        end: end,
        fps: fps,
        commands: commands,
        options: options,
        isStatic: isStatic,
        key: key,
        sourceBytes: sourceBytes,
      ));

  /// Internal experiment: trusted RAM snapshots and build-owned benchmark packs.
  Uint8List snapshot(String key, int sourceBytes) =>
      _metadata?.key == key && _metadata?.sourceBytes == sourceBytes
      ? Uint8List.fromList(_snapshot!)
      : _SceneSnapshot.encode(_compiler, key, sourceBytes);

  /// Trusted snapshot metadata permits handing bytes to a worker before the
  /// first mutable playback graph is constructed there.
  static ({RasterScene scene, String key, int sourceBytes}) deferSnapshot(
    Uint8List bytes,
  ) {
    final header = _SceneSnapshot.header(bytes);
    return (
      scene: RasterScene._snapshotTemplate(bytes, header.metadata, true),
      key: header.metadata.key,
      sourceBytes: header.metadata.sourceBytes,
    );
  }

  static ({RasterScene scene, String key, int sourceBytes}) restoreSnapshot(
    Uint8List bytes, {
    bool warm = false,
  }) {
    final decoded = _SceneSnapshot.decode(bytes, warm: warm);
    return (
      scene: RasterScene._(decoded.compiler),
      key: decoded.key,
      sourceBytes: decoded.sourceBytes,
    );
  }

  void draw(Object canvas, double frame) =>
      _compiler.draw(canvas as Canvas, frame);

  void dispose() => _compilerState?.dispose();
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
