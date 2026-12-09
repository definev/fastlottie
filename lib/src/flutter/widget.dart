import 'dart:async';

import 'package:flutter/foundation.dart' show mapEquals;
import 'package:flutter/rendering.dart';
import 'package:flutter/scheduler.dart' show Ticker;
import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';

import '../cache/cache_codec_stub.dart'
    if (dart.library.ffi) '../cache/cache_codec_io.dart'
    show bytesEqualU8;
import '../network/network_types.dart';
import '../scene/options.dart';
import 'composition.dart';
import 'player.dart';

part 'source_widget.dart';

/// Chooses a renderer and groups its cache settings for [FastLottie].
/// {@category Choosing a Mode}
sealed class FastLottieRenderMode {
  const FastLottieRenderMode._();

  /// Uses a caller-owned raster cache, or the default shared cache.
  const factory FastLottieRenderMode.raster({
    FastLottieRasterCache? rasterCache,
    double? resolutionScale,
    double? maximumFrameRate,
  }) = _RasterRenderMode;

  /// Draws vector frames directly, with optional shared picture caching.
  const factory FastLottieRenderMode.vector({
    FastLottieCache cache,
    FastLottiePictureCache? pictureCache,
  }) = _VectorRenderMode;

  /// Holds the first source frame, using a caller-owned or default raster cache.
  const factory FastLottieRenderMode.poster({
    FastLottieRasterCache? rasterCache,
    double? resolutionScale,
  }) = _PosterRenderMode;
}

final class _RasterRenderMode extends FastLottieRenderMode {
  const _RasterRenderMode({
    this.rasterCache,
    this.resolutionScale,
    this.maximumFrameRate,
  }) : super._();

  final FastLottieRasterCache? rasterCache;
  final double? resolutionScale;
  final double? maximumFrameRate;
}

final class _VectorRenderMode extends FastLottieRenderMode {
  const _VectorRenderMode({
    this.cache = const FastLottieCache(),
    this.pictureCache,
  }) : super._();

  final FastLottieCache cache;
  final FastLottiePictureCache? pictureCache;
}

final class _PosterRenderMode extends FastLottieRenderMode {
  const _PosterRenderMode({this.rasterCache, this.resolutionScale}) : super._();

  final FastLottieRasterCache? rasterCache;
  final double? resolutionScale;
}

/// Playback policy supplied by the owning viewport or screen.
///
/// {@category Choosing a Mode}
enum FastLottiePlayback {
  /// Plays normally according to the widget's controller and playback settings.
  active,

  /// Prepares and displays a poster frame.
  prewarm,

  /// Keeps the layout while suspending painting and releasing the cache lease.
  hidden,
}

/// Controls descendants without polling layout on every animation tick.
///
/// The owner determines visibility (including occlusion). [FastLottiePlayback.prewarm]
/// prepares a poster; [FastLottiePlayback.hidden] keeps layout but stops painting,
/// detaches animation listeners and releases the widget's cache lease. External
/// controllers remain owned by their callers and are never stopped by this scope.
///
/// {@category User Guide}
/// {@category Choosing a Mode}
class FastLottiePlaybackScope extends InheritedWidget {
  /// Supplies a playback policy to descendant [FastLottie] widgets.
  const FastLottiePlaybackScope({
    super.key,
    required this.playback,
    required super.child,
  });

  /// Policy applied to descendants.
  final FastLottiePlayback playback;

  /// Returns the nearest scope policy, defaulting to active playback.
  static FastLottiePlayback of(BuildContext context) =>
      context
          .dependOnInheritedWidgetOfExactType<FastLottiePlaybackScope>()
          ?.playback ??
      FastLottiePlayback.active;

  @override
  bool updateShouldNotify(FastLottiePlaybackScope oldWidget) =>
      playback != oldWidget.playback;
}

enum _InternalClock { none, shared, controller }

Size _resolveCompositionSize(
  double? width,
  double? height,
  FastLottieComposition composition,
) {
  if (width != null && height != null) return Size(width, height);
  if (width != null) {
    final h = width.isFinite && composition.width > 0
        ? width * composition.height / composition.width
        : composition.height;
    return Size(width, h);
  }
  if (height != null) {
    final w = height.isFinite && composition.height > 0
        ? height * composition.width / composition.height
        : composition.width;
    return Size(w, height);
  }
  return Size(composition.width, composition.height);
}

Widget _wrapCanvas(
  Widget child, {
  required String? semanticLabel,
  required bool excludeFromSemantics,
}) {
  if (excludeFromSemantics) {
    return ExcludeSemantics(child: child);
  }
  if (semanticLabel != null) {
    return Semantics(label: semanticLabel, image: true, child: child);
  }
  return child;
}

/// Shared playback and layout configuration for compiled and loading widgets.
abstract class _FastLottieWidget extends StatefulWidget {
  const _FastLottieWidget({
    super.key,
    this.controller,
    this.width,
    this.height,
    this.fit = BoxFit.contain,
    this.alignment = Alignment.center,
    this.repeat = true,
    this.animate = true,
    this.useFrameRate = true,
    this.mode,
    this.cache = const FastLottieCache(),
    this.pictureCache,
    this.rasterCache,
    this.rasterMode = FastLottieRasterMode.animation,
    this.resolutionScale,
    this.maximumFrameRate,
    this.usePipeline = true,
    this.repaintBoundary = false,
    this.semanticLabel,
    this.excludeFromSemantics = false,
  });

  /// Optional caller-owned animation supplying progress from zero to one.
  final Animation<double>? controller;

  /// Requested width in logical pixels, subject to parent constraints.
  final double? width;

  /// Requested height in logical pixels, subject to parent constraints.
  final double? height;

  /// How to fit the composition inside the available space.
  final BoxFit fit;

  /// How to align the fitted composition inside the widget.
  final Alignment alignment;

  /// Whether internally driven playback loops.
  final bool repeat;

  /// Whether to start the internal controller automatically.
  final bool animate;

  /// Whether to sample authored frames; false allows vector subframes.
  final bool useFrameRate;

  /// Explicit renderer configuration, taking precedence over [cache],
  /// [pictureCache], [rasterCache], [rasterMode], [resolutionScale],
  /// [maximumFrameRate], and [usePipeline]. Raster and poster sample whole
  /// frames. Vector mode follows [useFrameRate].
  final FastLottieRenderMode? mode;

  ({
    FastLottieCache cache,
    FastLottiePictureCache? pictureCache,
    FastLottieRasterCache? rasterCache,
    FastLottieRasterMode rasterMode,
    double? resolutionScale,
    double? maximumFrameRate,
    bool useDefaultRaster,
  })
  get _renderSettings => switch (mode) {
    _RasterRenderMode(
      :final rasterCache,
      :final resolutionScale,
      :final maximumFrameRate,
    ) =>
      (
        cache: const FastLottieCache(),
        pictureCache: null,
        rasterCache: rasterCache,
        rasterMode: FastLottieRasterMode.animation,
        resolutionScale: resolutionScale,
        maximumFrameRate: maximumFrameRate,
        useDefaultRaster: rasterCache == null,
      ),
    _VectorRenderMode(:final cache, :final pictureCache) => (
      cache: cache,
      pictureCache: pictureCache,
      rasterCache: null,
      rasterMode: FastLottieRasterMode.animation,
      resolutionScale: null,
      maximumFrameRate: null,
      useDefaultRaster: false,
    ),
    _PosterRenderMode(:final rasterCache, :final resolutionScale) => (
      cache: const FastLottieCache(),
      pictureCache: null,
      rasterCache: rasterCache,
      rasterMode: FastLottieRasterMode.poster,
      resolutionScale: resolutionScale,
      maximumFrameRate: null,
      useDefaultRaster: rasterCache == null,
    ),
    null => (
      cache: cache,
      pictureCache: pictureCache,
      rasterCache: rasterCache,
      rasterMode: rasterMode,
      resolutionScale: resolutionScale,
      maximumFrameRate: maximumFrameRate,
      useDefaultRaster:
          rasterCache == null && usePipeline && cache.maximumFrames > 0,
    ),
  };

  /// Limits for retained vector pictures.
  final FastLottieCache cache;

  /// Optional caller-owned vector picture cache shared across players when
  /// rendering directly without a raster pipeline.
  final FastLottiePictureCache? pictureCache;

  /// Optional caller-owned raster cache to use for this widget.
  final FastLottieRasterCache? rasterCache;

  /// Whether the shared raster cache supplies an animation or a poster.
  final FastLottieRasterMode rasterMode;

  /// Overrides the shared cache's raster resolution scale when provided.
  final double? resolutionScale;

  /// Overrides the shared cache's frame rate cap when provided.
  final double? maximumFrameRate;

  /// Enables the shared worker and double-buffered raster pipeline
  /// when [rasterCache] is omitted and [cache] allows caching.
  final bool usePipeline;

  /// Isolates canvas repaints inside a [RepaintBoundary] so animation ticks
  /// and parent scrolls do not invalidate each other.
  final bool repaintBoundary;

  /// Optional accessibility label exposed via [Semantics] with `image: true`.
  final String? semanticLabel;

  /// Whether to exclude this animation from the semantics tree.
  final bool excludeFromSemantics;
}

/// Plays a compiled composition. Animation ticks only repaint the canvas.
///
/// {@category User Guide}
/// {@category Choosing a Mode}
class FastLottie extends _FastLottieWidget {
  /// Creates a widget that plays a compiled composition.
  const FastLottie({
    super.key,
    required this.composition,
    super.controller,
    super.width,
    super.height,
    super.fit,
    super.alignment,
    super.repeat,
    super.animate,
    super.useFrameRate,
    super.mode,
    super.cache,
    super.pictureCache,
    super.rasterCache,
    super.rasterMode,
    super.resolutionScale,
    super.maximumFrameRate,
    super.usePipeline,
    super.repaintBoundary,
    super.semanticLabel,
    super.excludeFromSemantics,
  });

  /// Compiled animation to play.
  final FastLottieComposition composition;

  /// Loads a declared Flutter asset and plays it with loading/error builders.
  /// Uses the nearest [DefaultAssetBundle] unless a bundle is supplied.
  static const asset = FastLottieAsset.new;

  /// Decodes JSON or gzip/TGS bytes and plays the resulting composition.
  /// Equal byte contents reuse the existing decoded composition across rebuilds.
  static const bytes = FastLottieBytes.new;

  /// Loads and plays a remote `.tgs` or Lottie `.json` resource with automatic
  /// in-flight request cancellation on disposal or URI change.
  static Widget network(
    Uri uri, {
    Key? key,
    Map<String, String>? headers,
    FastLottieOptions options = const FastLottieOptions(),
    String? sourceCacheDirectory,
    int maximumNetworkBytes = 16 * 1024 * 1024,
    int? maximumSourceCacheBytes,
    FastLottieNetworkByteLoader? loader,
    Animation<double>? controller,
    double? width,
    double? height,
    BoxFit fit = BoxFit.contain,
    Alignment alignment = Alignment.center,
    bool repeat = true,
    bool animate = true,
    bool useFrameRate = true,
    FastLottieRenderMode? mode,
    FastLottieCache cache = const FastLottieCache(),
    FastLottiePictureCache? pictureCache,
    FastLottieRasterCache? rasterCache,
    FastLottieRasterMode rasterMode = FastLottieRasterMode.animation,
    double? resolutionScale,
    double? maximumFrameRate,
    bool usePipeline = true,
    bool repaintBoundary = false,
    String? semanticLabel,
    bool excludeFromSemantics = false,
    WidgetBuilder? placeholderBuilder,
    FastLottieErrorBuilder? errorBuilder,
  }) => FastLottieNetwork(
    key: key,
    uri: uri,
    headers: headers,
    options: options,
    sourceCacheDirectory: sourceCacheDirectory,
    maximumNetworkBytes: maximumNetworkBytes,
    maximumSourceCacheBytes: maximumSourceCacheBytes,
    loader: loader,
    controller: controller,
    width: width,
    height: height,
    fit: fit,
    alignment: alignment,
    repeat: repeat,
    animate: animate,
    useFrameRate: useFrameRate,
    mode: mode,
    cache: cache,
    pictureCache: pictureCache,
    rasterCache: rasterCache,
    rasterMode: rasterMode,
    resolutionScale: resolutionScale,
    maximumFrameRate: maximumFrameRate,
    usePipeline: usePipeline,
    repaintBoundary: repaintBoundary,
    semanticLabel: semanticLabel,
    excludeFromSemantics: excludeFromSemantics,
    placeholderBuilder: placeholderBuilder,
    errorBuilder: errorBuilder,
  );

  @override
  State<FastLottie> createState() => _FastLottieState();
}

class _FastLottieState extends State<FastLottie>
    with SingleTickerProviderStateMixin {
  FastLottiePlayer? _playerInstance;
  FastLottiePlayer get _player => _playerInstance!;
  AnimationController? _controllerInstance;
  AnimationController get _controller => _controllerInstance ??=
      AnimationController(vsync: this, duration: widget.composition.duration);
  _SharedClockAnimation? _sharedAnimation;
  bool _reducedMotion = false;
  bool _tickerEnabled = true;
  FastLottiePlayback _playback = FastLottiePlayback.active;
  bool get _isPoster => widget.mode is _PosterRenderMode;
  bool get _useSharedClock =>
      widget.controller == null &&
      widget.repeat &&
      widget.animate &&
      !_isPoster &&
      !_reducedMotion &&
      !widget.composition.isStatic &&
      _playback == FastLottiePlayback.active &&
      widget.composition.duration.inMicroseconds > 0;
  Animation<double> get _activeAnimation {
    if (widget.controller != null) return widget.controller!;
    if (_useSharedClock) {
      return _sharedAnimation ??= _SharedClockAnimation(
        widget.composition.duration,
      );
    }
    return _controller;
  }

  Animation<double> get _paintAnimation =>
      _playback == FastLottiePlayback.active && !_isPoster
      ? _activeAnimation
      : const AlwaysStoppedAnimation<double>(0);
  bool _repeating = false;
  bool _usesDefaultPipeline = false;
  bool _deactivated = false;
  _InternalClock _activeInternalClock = _InternalClock.none;
  Animation<double> get animation => _activeAnimation;

  void _syncClockHandoff() {
    if (widget.controller != null ||
        _playback != FastLottiePlayback.active ||
        _isPoster ||
        _reducedMotion ||
        widget.composition.isStatic) {
      return;
    }
    final nextClock = _useSharedClock
        ? _InternalClock.shared
        : _InternalClock.controller;
    if (nextClock == _activeInternalClock) return;
    if (nextClock == _InternalClock.shared) {
      if (_activeInternalClock == _InternalClock.controller &&
          _controllerInstance != null) {
        final shared = _sharedAnimation ??= _SharedClockAnimation(
          widget.composition.duration,
        );
        shared.setDuration(widget.composition.duration);
        shared.setProgress(_controllerInstance!.value);
      }
    } else if (_activeInternalClock == _InternalClock.shared &&
        _sharedAnimation != null) {
      _controller.duration = widget.composition.duration;
      _controller.value = _sharedAnimation!.value;
    }
    _activeInternalClock = nextClock;
  }

  void _updatePlayer() {
    final settings = widget._renderSettings;
    final wasUsingDefault = _usesDefaultPipeline;
    final acquireDefault = settings.useDefaultRaster && !wasUsingDefault;
    final raster = settings.useDefaultRaster
        ? acquireDefault
              ? DefaultRasterCacheScope.acquire()
              : DefaultRasterCacheScope.current
        : settings.rasterCache;
    final previous = _playerInstance;
    try {
      _playerInstance = FastLottiePlayer(
        widget.composition,
        cache: settings.cache,
        pictureCache: settings.pictureCache,
        rasterCache: raster,
        rasterMode: _playback == FastLottiePlayback.prewarm
            ? FastLottieRasterMode.poster
            : settings.rasterMode,
        resolutionScale: settings.resolutionScale,
        maximumFrameRate: settings.maximumFrameRate,
      );
    } catch (_) {
      if (acquireDefault) DefaultRasterCacheScope.release();
      rethrow;
    }
    _usesDefaultPipeline = settings.useDefaultRaster;
    previous?.dispose();
    if (wasUsingDefault && !_usesDefaultPipeline) {
      DefaultRasterCacheScope.release();
    }
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    _reducedMotion = MediaQuery.disableAnimationsOf(context);
    _tickerEnabled = TickerMode.valuesOf(context).enabled;
    final nextPlayback = FastLottiePlaybackScope.of(context);
    if (_playerInstance == null || nextPlayback != _playback) {
      _playback = nextPlayback;
      _updatePlayer();
    }
    _play();
  }

  void _play() {
    if (_deactivated) {
      _sharedAnimation?.setActive(false);
      _controllerInstance?.stop();
      return;
    }
    _syncClockHandoff();
    if (_useSharedClock) {
      _controllerInstance?.stop();
      final shared = _sharedAnimation ??= _SharedClockAnimation(
        widget.composition.duration,
      );
      shared.setDuration(widget.composition.duration);
      shared.setActive(_tickerEnabled);
      _repeating = true;
      return;
    }
    _sharedAnimation?.setActive(false);
    if (_playback != FastLottiePlayback.active ||
        widget.controller != null ||
        !widget.animate ||
        _isPoster ||
        _reducedMotion ||
        widget.composition.isStatic) {
      _controllerInstance?.stop();
    } else if (widget.repeat) {
      if (!_controller.isAnimating || !_repeating) _controller.repeat();
    } else if (!_controller.isCompleted) {
      if (!_controller.isAnimating || _repeating) _controller.forward();
    }
    _repeating = widget.repeat;
  }

  @override
  void deactivate() {
    _deactivated = true;
    _sharedAnimation?.setActive(false);
    _controllerInstance?.stop();
    super.deactivate();
  }

  @override
  void activate() {
    super.activate();
    _deactivated = false;
    _play();
  }

  @override
  void didUpdateWidget(FastLottie oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.composition != widget.composition ||
        oldWidget._renderSettings != widget._renderSettings) {
      _updatePlayer();
      if (oldWidget.composition != widget.composition) {
        _sharedAnimation?.reset(widget.composition.duration);
        if (_controllerInstance != null) {
          _controllerInstance!.stop();
          _controllerInstance!.duration = widget.composition.duration;
          _controllerInstance!.value = 0;
        }
      }
    }
    _play();
  }

  @override
  void dispose() {
    _playerInstance?.dispose();
    _sharedAnimation?.dispose();
    _controllerInstance?.dispose();
    if (_usesDefaultPipeline) {
      _usesDefaultPipeline = false;
      DefaultRasterCacheScope.release();
    }
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final size = _resolveCompositionSize(
      widget.width,
      widget.height,
      widget.composition,
    );
    if (_playback == FastLottiePlayback.hidden) {
      return _wrapCanvas(
        SizedBox(width: size.width, height: size.height),
        semanticLabel: widget.semanticLabel,
        excludeFromSemantics: widget.excludeFromSemantics,
      );
    }
    return _wrapCanvas(
      _FastLottieLeaf(
        preferredSize: size,
        player: _player,
        animation: _paintAnimation,
        fit: widget.fit,
        alignment: widget.alignment,
        useFrameRate:
            widget.mode is _RasterRenderMode ||
            _isPoster ||
            widget.useFrameRate,
        reducedMotion: widget.controller == null && _reducedMotion,
        devicePixelRatio: MediaQuery.devicePixelRatioOf(context),
        repaintBoundary: widget.repaintBoundary,
      ),
      semanticLabel: widget.semanticLabel,
      excludeFromSemantics: widget.excludeFromSemantics,
    );
  }
}

class _FastLottieLeaf extends LeafRenderObjectWidget {
  const _FastLottieLeaf({
    required this.preferredSize,
    required this.player,
    required this.animation,
    required this.fit,
    required this.alignment,
    required this.useFrameRate,
    required this.reducedMotion,
    required this.devicePixelRatio,
    required this.repaintBoundary,
  });

  final Size preferredSize;
  final FastLottiePlayer player;
  final Animation<double> animation;
  final BoxFit fit;
  final Alignment alignment;
  final bool useFrameRate;
  final bool reducedMotion;
  final double devicePixelRatio;
  final bool repaintBoundary;

  @override
  _RenderFastLottie createRenderObject(BuildContext context) =>
      _RenderFastLottie(
        preferredSize,
        player,
        animation,
        fit,
        alignment,
        useFrameRate,
        reducedMotion,
        devicePixelRatio,
        repaintBoundary,
      );

  @override
  void updateRenderObject(
    BuildContext context,
    _RenderFastLottie renderObject,
  ) {
    renderObject.update(
      preferredSize: preferredSize,
      player: player,
      animation: animation,
      fit: fit,
      alignment: alignment,
      useFrameRate: useFrameRate,
      reducedMotion: reducedMotion,
      devicePixelRatio: devicePixelRatio,
      repaintBoundary: repaintBoundary,
    );
  }
}

/// Direct [RenderBox] painting [FastLottiePlayer] without [CustomPaint],
/// [CustomPainter] per-build allocations, intermediate `ChangeNotifier` hops,
/// `canvas.save/translate/restore`, or extra [RepaintBoundary] wrapper nodes.
///
/// Raster work starts strictly on [paint] (or via explicit
/// [FastLottiePlayer.prewarm] / [FastLottiePlayer.prewarmCache] calls), so
/// offscreen subtrees such as `Offstage`, `IndexedStack`, or flung-past scroll
/// cache extents never silently allocate textures or compete for workers.
class _RenderFastLottie extends RenderBox {
  _RenderFastLottie(
    this._preferredSize,
    this._player,
    this._animation,
    this._fit,
    this._alignment,
    this._useFrameRate,
    this._reducedMotion,
    this._devicePixelRatio,
    this._repaintBoundary,
  );

  Size _preferredSize;
  FastLottiePlayer _player;
  Animation<double> _animation;
  BoxFit _fit;
  Alignment _alignment;
  bool _useFrameRate;
  bool _reducedMotion;
  double _devicePixelRatio;
  bool _repaintBoundary;

  double? _lastSample;
  bool _listening = false;

  bool get _animated => !_player.composition.isStatic && !_reducedMotion;
  double get _sample =>
      _animated ? _player.sampleForRepaint(_animation.value, _useFrameRate) : 0;

  @override
  bool get isRepaintBoundary => _repaintBoundary;

  void update({
    required Size preferredSize,
    required FastLottiePlayer player,
    required Animation<double> animation,
    required BoxFit fit,
    required Alignment alignment,
    required bool useFrameRate,
    required bool reducedMotion,
    required double devicePixelRatio,
    required bool repaintBoundary,
  }) {
    final sizeChanged = _preferredSize != preferredSize;
    final boundaryChanged = _repaintBoundary != repaintBoundary;
    final playerChanged = !identical(_player, player);
    final animationChanged = !identical(_animation, animation);
    final wasAnimated = _animated;
    final nextAnimated = !player.composition.isStatic && !reducedMotion;
    final needsRewire =
        playerChanged || animationChanged || wasAnimated != nextAnimated;
    final paintChanged =
        playerChanged ||
        animationChanged ||
        _fit != fit ||
        _alignment != alignment ||
        _useFrameRate != useFrameRate ||
        _reducedMotion != reducedMotion ||
        _devicePixelRatio != devicePixelRatio;

    if (_listening && needsRewire) {
      if (!_player.isDisposed) {
        _player.removeListener(_onPlayerInvalidate);
      }
      if (wasAnimated) {
        _animation.removeListener(_onAnimationTick);
      }
    }

    _preferredSize = preferredSize;
    _player = player;
    _animation = animation;
    _fit = fit;
    _alignment = alignment;
    _useFrameRate = useFrameRate;
    _reducedMotion = reducedMotion;
    _devicePixelRatio = devicePixelRatio;
    _repaintBoundary = repaintBoundary;
    _lastSample = _sample;

    if (_listening && needsRewire) {
      if (!_player.isDisposed) {
        _player.addListener(_onPlayerInvalidate);
      }
      if (_animated) {
        _animation.addListener(_onAnimationTick);
      }
    }

    if (boundaryChanged) {
      markNeedsCompositingBitsUpdate();
    }
    if (sizeChanged) {
      markNeedsLayout();
    } else if (paintChanged) {
      markNeedsPaint();
    }
  }

  void _attachListeners() {
    if (_listening) return;
    _listening = true;
    _lastSample = _sample;
    if (!_player.isDisposed) {
      _player.addListener(_onPlayerInvalidate);
    }
    if (_animated) {
      _animation.addListener(_onAnimationTick);
    }
  }

  void _detachListeners() {
    if (!_listening) return;
    _listening = false;
    if (!_player.isDisposed) {
      _player.removeListener(_onPlayerInvalidate);
    }
    if (_animated) {
      _animation.removeListener(_onAnimationTick);
    }
  }

  void _onAnimationTick() {
    final sample = _sample;
    if (sample == _lastSample) return;
    _lastSample = sample;
    markNeedsPaint();
  }

  void _onPlayerInvalidate() {
    _lastSample = _sample;
    markNeedsPaint();
  }

  @override
  void attach(PipelineOwner owner) {
    super.attach(owner);
    _attachListeners();
  }

  @override
  void detach() {
    _detachListeners();
    super.detach();
  }

  @override
  void dispose() {
    _detachListeners();
    super.dispose();
  }

  @override
  Size computeDryLayout(BoxConstraints constraints) =>
      constraints.constrain(_preferredSize);

  @override
  void performLayout() {
    size = constraints.constrain(_preferredSize);
  }

  @override
  void paint(PaintingContext context, Offset offset) {
    if (size.isEmpty || _player.isDisposed) return;
    _player.draw(
      context.canvas,
      offset & size,
      _reducedMotion ? 0 : _animation.value,
      fit: _fit,
      alignment: _alignment,
      useFrameRate: _useFrameRate,
      devicePixelRatio: _devicePixelRatio,
    );
  }

  @override
  void debugFillProperties(DiagnosticPropertiesBuilder properties) {
    super.debugFillProperties(properties);
    properties.add(DiagnosticsProperty<Size>('preferredSize', _preferredSize));
    properties.add(EnumProperty<BoxFit>('fit', _fit));
    properties.add(DiagnosticsProperty<Alignment>('alignment', _alignment));
    properties.add(
      FlagProperty(
        'repaintBoundary',
        value: _repaintBoundary,
        ifTrue: 'isRepaintBoundary',
      ),
    );
  }
}

/// Coalesces repeating [FastLottie] widgets onto a single vsync [Ticker]
/// instead of registering one [AnimationController] ticker per widget.
final class _SharedPlaybackClock {
  static final _SharedPlaybackClock instance = _SharedPlaybackClock._();
  _SharedPlaybackClock._();

  final _active = <_SharedClockAnimation>[];
  final _tickSnapshot = <_SharedClockAnimation>[];
  Ticker? _ticker;
  int _lastElapsedUs = 0;
  bool _ticking = false;

  void attach(_SharedClockAnimation animation) {
    if (_active.contains(animation)) return;
    _active.add(animation);
    animation._anchorUs = _lastElapsedUs - animation._offsetUs;
    if (_ticker == null) {
      _lastElapsedUs = 0;
      animation._anchorUs = -animation._offsetUs;
      _ticker = Ticker(_onTick, debugLabel: 'fastlottie.sharedClock')..start();
    }
  }

  void detach(_SharedClockAnimation animation) {
    if (!_active.remove(animation)) return;
    if (_active.isEmpty) {
      _ticker?.stop();
      _ticker?.dispose();
      _ticker = null;
      _lastElapsedUs = 0;
    }
  }

  void _onTick(Duration elapsed) {
    final nowUs = elapsed.inMicroseconds;
    _lastElapsedUs = nowUs;
    if (_active.isEmpty) return;
    final List<_SharedClockAnimation> snapshot;
    final useScratch = !_ticking;
    if (useScratch) {
      _ticking = true;
      _tickSnapshot
        ..clear()
        ..addAll(_active);
      snapshot = _tickSnapshot;
    } else {
      snapshot = List.of(_active, growable: false);
    }
    try {
      for (var i = 0; i < snapshot.length; i++) {
        snapshot[i]._advance(nowUs);
      }
    } finally {
      if (useScratch) {
        _tickSnapshot.clear();
        _ticking = false;
      }
    }
  }
}

final class _SharedClockAnimation extends Animation<double>
    with
        AnimationEagerListenerMixin,
        AnimationLocalListenersMixin,
        AnimationLocalStatusListenersMixin {
  _SharedClockAnimation(Duration duration)
    : _periodUs = duration.inMicroseconds > 0 ? duration.inMicroseconds : 1;

  int _periodUs;
  int _offsetUs = 0;
  int _anchorUs = 0;
  double _value = 0.0;
  bool _desiredActive = false;
  bool _clockAttached = false;
  int _listenerCount = 0;
  bool _disposed = false;

  @override
  double get value => _value;

  @override
  AnimationStatus get status =>
      _desiredActive ? AnimationStatus.forward : AnimationStatus.dismissed;

  @override
  void didRegisterListener() {
    _listenerCount++;
    _syncClock();
  }

  @override
  void didUnregisterListener() {
    if (_listenerCount > 0) _listenerCount--;
    _syncClock();
  }

  void _syncClock() {
    final shouldRun = !_disposed && _desiredActive && _listenerCount > 0;
    if (shouldRun == _clockAttached) return;
    _clockAttached = shouldRun;
    if (shouldRun) {
      _SharedPlaybackClock.instance.attach(this);
    } else {
      _offsetUs = (_value * _periodUs).round();
      _SharedPlaybackClock.instance.detach(this);
    }
  }

  void setDuration(Duration duration) {
    final next = duration.inMicroseconds > 0 ? duration.inMicroseconds : 1;
    if (next == _periodUs) return;
    _periodUs = next;
    _offsetUs = (_value * _periodUs).round();
    if (_clockAttached) {
      _anchorUs = _SharedPlaybackClock.instance._lastElapsedUs - _offsetUs;
    }
  }

  void setProgress(double value) {
    if (_disposed) return;
    _value = value.clamp(0.0, 1.0);
    _offsetUs = (_value * _periodUs).round();
    if (_clockAttached) {
      _anchorUs = _SharedPlaybackClock.instance._lastElapsedUs - _offsetUs;
    }
  }

  void reset(Duration duration) {
    _periodUs = duration.inMicroseconds > 0 ? duration.inMicroseconds : 1;
    _value = 0.0;
    _offsetUs = 0;
    if (_clockAttached) {
      _anchorUs = _SharedPlaybackClock.instance._lastElapsedUs;
    }
    notifyListeners();
  }

  void setActive(bool active) {
    if (_disposed || _desiredActive == active) return;
    _desiredActive = active;
    _syncClock();
  }

  void _advance(int nowUs) {
    if (_disposed || !_clockAttached) return;
    final elapsed = nowUs - _anchorUs;
    final mod = elapsed >= 0 ? elapsed % _periodUs : 0;
    final next = mod / _periodUs;
    if (next != _value) {
      _value = next;
      notifyListeners();
    }
  }

  @override
  void dispose() {
    if (_disposed) return;
    _disposed = true;
    _desiredActive = false;
    _listenerCount = 0;
    if (_clockAttached) {
      _clockAttached = false;
      _SharedPlaybackClock.instance.detach(this);
    }
    clearListeners();
    clearStatusListeners();
    super.dispose();
  }
}

/// Paints a caller-owned player, including a prepared raster cache.
/// The caller must dispose [player] and own the animation's lifecycle.
///
/// {@category Choosing a Mode}
class FastLottieView extends StatefulWidget {
  /// Displays an existing player at the supplied progress.
  const FastLottieView({
    super.key,
    required this.player,
    required this.progress,
    this.width,
    this.height,
    this.fit = BoxFit.contain,
    this.alignment = Alignment.center,
    this.useFrameRate = true,
    this.repaintBoundary = false,
    this.semanticLabel,
    this.excludeFromSemantics = false,
  });

  /// Player owned and disposed by the caller.
  final FastLottiePlayer player;

  /// Caller-owned animation supplying progress from zero to one.
  final Animation<double> progress;

  /// Requested width in logical pixels, subject to parent constraints.
  final double? width;

  /// Requested height in logical pixels, subject to parent constraints.
  final double? height;

  /// How to fit the composition inside the available space.
  final BoxFit fit;

  /// How to align the fitted composition inside the widget.
  final Alignment alignment;

  /// Whether to sample authored frames; false allows vector subframes.
  final bool useFrameRate;

  /// Isolates canvas repaints inside a [RepaintBoundary] so animation ticks
  /// and parent scrolls do not invalidate each other.
  final bool repaintBoundary;

  /// Optional accessibility label exposed via [Semantics] with `image: true`.
  final String? semanticLabel;

  /// Whether to exclude this animation from the semantics tree.
  final bool excludeFromSemantics;

  @override
  State<FastLottieView> createState() => _FastLottieViewState();
}

class _FastLottieViewState extends State<FastLottieView> {
  @override
  Widget build(BuildContext context) {
    final size = _resolveCompositionSize(
      widget.width,
      widget.height,
      widget.player.composition,
    );
    return _wrapCanvas(
      _FastLottieLeaf(
        preferredSize: size,
        player: widget.player,
        animation: widget.progress,
        fit: widget.fit,
        alignment: widget.alignment,
        useFrameRate: widget.useFrameRate,
        reducedMotion: false,
        devicePixelRatio: MediaQuery.devicePixelRatioOf(context),
        repaintBoundary: widget.repaintBoundary,
      ),
      semanticLabel: widget.semanticLabel,
      excludeFromSemantics: widget.excludeFromSemantics,
    );
  }
}
