import 'dart:convert';
import 'dart:math' as math;
import 'dart:typed_data' show Uint16List;

import 'package:fastlottie_core/fastlottie_core.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';

Future<Uint8List> loadAssetBytes(AssetBundle bundle, String name) async {
  final data = await bundle.load(name);
  return data.buffer.asUint8List(data.offsetInBytes, data.lengthInBytes);
}

final _jsonBytesCodec = json.fuse(utf8);

FastLottieComposition _compileLottie(
  List<int> bytes,
  FastLottieOptions options,
  bool prepareForVector,
) {
  final comp = FastLottieComposition.fromBytes(bytes, options: options);
  comp.contentKey;
  if (prepareForVector) {
    comp.prepareForPlayback();
  }
  return comp;
}

/// Compiled, reusable composition. Each player owns its mutable render state.
///
/// {@category User Guide}
class FastLottieComposition {
  FastLottieComposition._(
    this.width,
    this.height,
    this.startFrame,
    this.endFrame,
    this.frameRate,
    this._template,
    this.options,
    this.isStatic,
    this._workerSource,
  );

  /// Compiles an owned copy of a JSON document synchronously.
  /// On web, also retains encoded source bytes for browser worker compilation.
  factory FastLottieComposition.fromJson(
    Map<String, dynamic> json, {
    FastLottieOptions options = const FastLottieOptions(),
  }) {
    const maxDepth = 256;
    dynamic copy(dynamic value, int depth) {
      if (depth > maxDepth) {
        throw const FormatException('JSON nesting depth exceeds $maxDepth');
      }
      if (value is Map<String, dynamic>) {
        return value.map((k, v) => MapEntry(k, copy(v, depth + 1)));
      }
      if (value is List) {
        return value.map((v) => copy(v, depth + 1)).toList();
      }
      return value;
    }

    return FastLottieComposition._fromOwned(
      copy(json, 0) as Map<String, dynamic>,
      options,
      sourceBytes: kIsWeb
          ? Uint8List.fromList(_jsonBytesCodec.encode(json))
          : null,
    );
  }

  static FastLottieComposition _fromOwned(
    Map<String, dynamic> owned,
    FastLottieOptions options, {
    Uint8List? sourceBytes,
  }) {
    final compiler = RasterScene.compile(owned, options);
    return FastLottieComposition._(
      compiler.width,
      compiler.height,
      compiler.start,
      compiler.end,
      compiler.fps,
      compiler,
      options,
      compiler.isStatic,
      sourceBytes,
    );
  }

  /// Decodes JSON or gzip/TGS bytes and compiles synchronously.
  /// Use [fromBytesAsync] to move native compilation off the UI isolate.
  factory FastLottieComposition.fromBytes(
    List<int> bytes, {
    FastLottieOptions options = const FastLottieOptions(),
  }) {
    final utf8Bytes = decodeLottieBytes(bytes);
    final source = kIsWeb
        ? (identical(utf8Bytes, bytes)
              ? Uint8List.fromList(utf8Bytes)
              : utf8Bytes)
        : null;
    final compiler = RasterScene.compileBytes(utf8Bytes, options);
    return FastLottieComposition._(
      compiler.width,
      compiler.height,
      compiler.start,
      compiler.end,
      compiler.fps,
      compiler,
      options,
      compiler.isStatic,
      source,
    );
  }

  /// Decode gzip/TGS, parse UTF-8 JSON and compile the model off the UI isolate
  /// using a reusable persistent compile worker pool.
  ///
  /// Set [prepareForVector] true to eagerly pre-fork the first Tier-C vector
  /// scene on the compile worker; default `false` avoids wasted forks when
  /// using the Tier-B raster pipeline.
  static Future<FastLottieComposition> fromBytesAsync(
    List<int> bytes, {
    FastLottieOptions options = const FastLottieOptions(),
    bool prepareForVector = false,
  }) => runInCompilePool(bytes, options, prepareForVector, _compileLottie);

  /// Loads a declared Flutter asset and compiles it via [fromBytesAsync].
  static Future<FastLottieComposition> loadAsset(
    String name, {
    AssetBundle? bundle,
    FastLottieOptions options = const FastLottieOptions(),
    bool prepareForVector = false,
  }) async {
    final bytes = await loadAssetBytes(bundle ?? rootBundle, name);
    return FastLottieComposition.fromBytesAsync(
      bytes,
      options: options,
      prepareForVector: prepareForVector,
    );
  }

  static final _network = LottieNetworkLoader<FastLottieComposition>(
    (bytes, options) => fromBytesAsync(bytes, options: options),
  );

  /// Default byte cap for raw disk cache entries.
  static int get defaultMaximumNetworkDiskBytes =>
      _network.defaultMaximumNetworkDiskBytes;
  static set defaultMaximumNetworkDiskBytes(int value) {
    _network.defaultMaximumNetworkDiskBytes = value;
  }

  /// Fetches raw JSON or TGS bytes over HTTP(S) or from the disk cache.
  static Future<FastLottieNetworkFetchResult> fetchNetworkBytes(
    Uri uri, {
    Map<String, String>? headers,
    FastLottieCancelToken? cancelToken,
    String? sourceCacheDirectory,
    int maximumBytes = 16 * 1024 * 1024,
    int? maximumSourceCacheBytes,
  }) => _network.fetchNetworkBytes(
    uri,
    headers: headers,
    cancelToken: cancelToken,
    sourceCacheDirectory: sourceCacheDirectory,
    maximumBytes: maximumBytes,
    maximumSourceCacheBytes: maximumSourceCacheBytes,
  );

  /// Clears cached raw network payloads.
  static Future<void> clearNetworkDiskCache(String directoryPath) =>
      _network.clearNetworkDiskCache(directoryPath);

  /// Downloads and compiles a remote Lottie or TGS composition.
  static Future<FastLottieComposition> loadNetwork(
    Uri uri, {
    Map<String, String>? headers,
    FastLottieOptions options = const FastLottieOptions(),
    FastLottieCancelToken? cancelToken,
    String? sourceCacheDirectory,
    int maximumBytes = 16 * 1024 * 1024,
    int? maximumSourceCacheBytes,
    FastLottieNetworkByteLoader? loader,
  }) => _network.loadNetwork(
    uri,
    headers: headers,
    options: options,
    cancelToken: cancelToken,
    sourceCacheDirectory: sourceCacheDirectory,
    maximumBytes: maximumBytes,
    maximumSourceCacheBytes: maximumSourceCacheBytes,
    loader: loader,
  );

  /// Authored canvas width.
  final double width;

  /// Authored canvas height.
  final double height;

  /// Inclusive first frame of playback.
  final double startFrame;

  /// Exclusive end frame of playback.
  final double endFrame;

  /// Authored frames per second.
  final double frameRate;

  /// Options used when compiling this composition.
  final FastLottieOptions options;

  /// Read-only diagnostics for data omitted during lenient compilation.
  List<FastLottieWarning> get warnings => _template.warnings;

  /// Whether every visible value and layer visibility is constant over playback.
  final bool isStatic;
  final RasterScene _template;
  RasterScene? _preparedScene;

  // Only explicit preparation and oversized picture loops need dense slots.
  // Ordinary vector draws can look up one source sample on the template.
  late final _FrameSlots _frameSlots = _FrameSlots(this);
  // The compiler can normalize the JSON it consumes. Keep the original input
  // for independent compilation in a Web Worker, compressed for TGS files.
  final Uint8List? _workerSource;

  String? _contentKey;

  /// Deterministic hash identifying identical compiled animation content
  /// across instances, Isolates, and disk `.cache` sessions.
  String get contentKey => _contentKey ??= _template.contentKey;

  /// Prepares the first player's pure Dart state. Call on the decoding worker;
  /// this allocates no Path/Paint/Shader. Later players initialize lazily.
  void prepareForPlayback() {
    contentKey;
    _preparedScene ??= _template.fork(warm: true);
  }

  /// Discards any pre-forked scene instance to free memory when using raster playback.
  /// Subsequent vector playback requests will fork lazily from the immutable template.
  void discardPreparedScene() {
    _preparedScene = null;
  }

  @visibleForTesting
  /// Whether first-player state has already been prepared.
  bool get debugHasPreparedScene => _preparedScene != null;

  /// Authored composition dimensions in logical units.
  Size get size => Size(width, height);

  /// Playback duration of the authored frame interval.
  Duration get duration => Duration(
    microseconds: ((endFrame - startFrame) / frameRate * 1000000).round(),
  );

  /// Number of source frame samples in the authored interval.
  int get frameCount => (endFrame - startFrame).ceil();

  RasterScene _takeScene() {
    final prepared = _preparedScene;
    _preparedScene = null;
    return prepared ?? _template.fork();
  }

  void _recycleScene(RasterScene scene) {
    _preparedScene ??= scene;
  }
}

// Slots are shared by players of this composition. Keep the identity mapping
// implicit for animations where every source sample changes.
final class _FrameSlots {
  _FrameSlots(FastLottieComposition composition) {
    final frames = composition.quantizedFrameCount;
    if (composition.isStatic) {
      count = 1;
      return;
    }
    var next = 1;
    for (var i = 1; i < frames; i++) {
      if (composition.canonicalFrame(i) == i) {
        next++;
      } else if (_slots == null) {
        final slots = _slots = Uint16List(frames);
        for (var j = 0; j < i; j++) {
          slots[j] = j;
        }
      }
      _slots?[i] = next - 1;
    }
    count = next;
  }

  late final int count;
  Uint16List? _slots;

  int slot(int index) => count == 1 ? 0 : _slots?[index] ?? index;
}

// The player and worker pool use distinct scene ownership paths.
extension CompositionPlayback on FastLottieComposition {
  RasterScene get sceneTemplate => _template;
  // Playback clamps before quantizing. A 10.5-frame span ends at 9.5,
  // so only integer samples 0 through 9 can be displayed.
  double get lastRelativeFrame => math.max(0.0, endFrame - startFrame - 1);
  int quantizeFrame(double relative) => (relative + 1e-7).floor();
  int get quantizedFrameCount => quantizeFrame(lastRelativeFrame) + 1;
  int canonicalFrame(int index) =>
      _template.canonicalSourceFrame(index, frameCount);
  int get retainedFrameCount => _frameSlots.count;
  int frameSlot(int index) => _frameSlots.slot(index);
  Uint8List? get workerSource => _workerSource;

  RasterScene takeScene() => _takeScene();
  void recycleScene(RasterScene scene) => _recycleScene(scene);
}

/// A detached compiled scene for experimental raster benchmarks.
@visibleForTesting
RasterScene debugForkRasterScene(FastLottieComposition composition) =>
    composition._template.fork(warm: true);

/// Takes the prepared scene, if still available, for a single raster owner.
/// A later player can still fork its own state from the immutable template.
@visibleForTesting
RasterScene? debugTakePreparedRasterScene(FastLottieComposition composition) {
  final prepared = composition._preparedScene;
  composition._preparedScene = null;
  return prepared;
}
