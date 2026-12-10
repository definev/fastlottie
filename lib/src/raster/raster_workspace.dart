part of 'raster_core.dart';

/// Fixed-point coverage, retained spans, and a premultiplied BGRA compositor.
/// Dart prepares draws; native platforms use a bounded coverage workspace.
/// Dart coverage remains the reference implementation and fallback.
///
/// Zero `dart:ui` native engine objects (`Canvas`/`Path`/`Paint`/`Shader`/`Image`)
/// are created or invoked here, allowing execution on background worker Isolates.
class RasterWorkspace {
  RasterWorkspace({
    this.initialHeight = 256,
    bool preferNative = true,
    this.retainCoverage = true,
    this.retainLoopCoverage = false,
    int? loopCoverageByteBudget,
    this.fuseFillTransforms = defaultFuseFillTransforms,
    bool nativeStroke = true,
    bool temporalTiles = true,
    this.temporalReuseDst = false,
  }) : preferNative = preferNative && isSimdSupported,
       temporalTiles =
           temporalTiles && preferNative && isSimdSupported && !_isWeb,
       _loopCoverageBudgetOverride = loopCoverageByteBudget == null
           ? null
           : math.max(0, loopCoverageByteBudget),
       _loopCoverageBudget = loopCoverageByteBudget == null
           ? 4 * 1024 * 1024
           : math.max(0, loopCoverageByteBudget),
       _nativeStroke = nativeStroke && preferNative && !_isWeb;

  int get retainedCoverageBytes => _coverageBytes + _loopCoverageBytes;
  int get retainedLoopCoverageBytes => _loopCoverageBytes;
  int get retainedLoopCoverageEntries => _loopCoverageCount;

  /// Retained entries across all scenes sharing this workspace.
  ({int coverage, int paths, int trimMetrics, int gradientLuts})
  get retainedCacheEntries => (
    coverage: _coverage.length + _loopCoverageCount,
    paths: _staticPaths.length,
    trimMetrics: _staticTrimMetrics.length,
    gradientLuts: _staticGradientLuts.length,
  );
  int get scratchPixelBytes => _scratchLayers.fold(
    0,
    (bytes, plane) => bytes + (plane?.typedList.lengthInBytes ?? 0),
  );

  final int initialHeight;
  final bool preferNative;
  final bool retainCoverage;
  final bool retainLoopCoverage;
  final int? _loopCoverageBudgetOverride;
  final bool fuseFillTransforms;
  final bool temporalTiles;
  final bool temporalReuseDst;
  RasterProfiler? profiler;
  int borrowedCoverageDraws = 0, copiedCoverageDraws = 0;
  int fusedFillDraws = 0;
  int fusedNativeSolidDraws = 0;
  int nativeMatteComposites = 0;
  NativeCoverageWorkspace? _nativeCoverage;
  NativeTileEngine? _tileEngine;
  bool _triedNative = false;
  bool _triedTile = false;
  bool _tileActive = false;
  bool _tileHasBackdrop = false;
  bool _tileDirtyMid = false;
  NativePixelBuffer? _tileDst;
  int _tileStride = 0;
  int _tileW = 0;
  int _tileH = 0;
  _Compiler? _lastTileScene;
  NativePixelBuffer? _lastTileDst;
  int _lastTileStride = 0;
  int _lastTileW = 0;
  int _lastTileH = 0;
  bool _usedLargeNativeGeometry = false;
  static const _coverageByteBudget = 1024 * 1024;
  static const _coverageEntryLimit = 256;
  static const _loopCoverageEntryMaxBytes = 64 * 1024;
  static const _loopCoverageEntryLimit = 4096;
  static const int maxDynamicLuts = 128;
  final _coverage = Map<Object, _CoverageEntry>.identity();
  final _loopCoverage = <int, List<_LoopCoverageEntry>>{};
  int _loopCoverageBytes = 0;
  int _loopCoverageCount = 0;
  int _loopCoverageBudget;
  bool _loopCoverageFrozen = false;
  final _retiredCoverageSpans = <RleSpans>[];
  int _coverageBytes = 0;
  _Compiler? _renderingScene;

  bool get _canInsertLoopCoverage =>
      retainLoopCoverage &&
      _loopCoverageBudget > 0 &&
      !_loopCoverageFrozen &&
      _loopCoverageCount < _loopCoverageEntryLimit;

  void _configureLoopCoverageBudget(int framePixels) {
    if (!retainLoopCoverage) return;
    _loopCoverageBudget =
        _loopCoverageBudgetOverride ??
        (framePixels <= _smallFramePixels ? 4 * 1024 * 1024 : 2 * 1024 * 1024);
  }

  static int _loopCoverageHash(
    Object owner,
    double frameKey,
    double a,
    double b,
    double c,
    double d,
    double tx,
    double ty,
    int x0,
    int y0,
    int x1,
    int y1,
  ) {
    var h = identityHashCode(owner);
    h = (h * 0x01000193) ^ frameKey.hashCode;
    h = (h * 0x01000193) ^ a.hashCode;
    h = (h * 0x01000193) ^ b.hashCode;
    h = (h * 0x01000193) ^ c.hashCode;
    h = (h * 0x01000193) ^ d.hashCode;
    h = (h * 0x01000193) ^ tx.hashCode;
    h = (h * 0x01000193) ^ ty.hashCode;
    h = (h * 0x01000193) ^ x0;
    h = (h * 0x01000193) ^ y0;
    h = (h * 0x01000193) ^ x1;
    h = (h * 0x01000193) ^ y1;
    return h & 0x3fffffff;
  }

  RleSpans? _retainedLoop(
    Object owner,
    double frameKey,
    double a,
    double b,
    double c,
    double d,
    double tx,
    double ty,
    int x0,
    int y0,
    int x1,
    int y1,
  ) {
    if (_loopCoverageCount == 0) return null;
    final hash = _loopCoverageHash(
      owner,
      frameKey,
      a,
      b,
      c,
      d,
      tx,
      ty,
      x0,
      y0,
      x1,
      y1,
    );
    final bucket = _loopCoverage[hash];
    if (bucket == null) return null;
    for (var i = 0; i < bucket.length; i++) {
      final e = bucket[i];
      if (identical(e.owner, owner) &&
          e.frameKey == frameKey &&
          e.a == a &&
          e.b == b &&
          e.c == c &&
          e.d == d &&
          e.tx == tx &&
          e.ty == ty &&
          e.x0 == x0 &&
          e.y0 == y0 &&
          e.x1 == x1 &&
          e.y1 == y1) {
        return e.spans;
      }
    }
    return null;
  }

  void _retainLoop(
    Object owner,
    double frameKey,
    double a,
    double b,
    double c,
    double d,
    double tx,
    double ty,
    int x0,
    int y0,
    int x1,
    int y1,
    RleSpans spans,
  ) {
    if (_loopCoverageFrozen) return;
    final bytes = 192 + spans.spanCount * 8;
    if (bytes > _loopCoverageEntryMaxBytes) return;
    if (_loopCoverageBytes + bytes > _loopCoverageBudget ||
        _loopCoverageCount >= _loopCoverageEntryLimit) {
      // Freeze resident set rather than evicting: prevents sequential-scan
      // thrashing on large 512x512 loops while keeping resident entries hot.
      _loopCoverageFrozen = true;
      return;
    }
    final hash = _loopCoverageHash(
      owner,
      frameKey,
      a,
      b,
      c,
      d,
      tx,
      ty,
      x0,
      y0,
      x1,
      y1,
    );
    final bucket = _loopCoverage[hash] ??= <_LoopCoverageEntry>[];
    for (var i = 0; i < bucket.length; i++) {
      final e = bucket[i];
      if (identical(e.owner, owner) &&
          e.frameKey == frameKey &&
          e.a == a &&
          e.b == b &&
          e.c == c &&
          e.d == d &&
          e.tx == tx &&
          e.ty == ty &&
          e.x0 == x0 &&
          e.y0 == y0 &&
          e.x1 == x1 &&
          e.y1 == y1) {
        return;
      }
    }
    bucket.add(
      _LoopCoverageEntry(
        _renderingScene!,
        owner,
        frameKey,
        a,
        b,
        c,
        d,
        tx,
        ty,
        x0,
        y0,
        x1,
        y1,
        spans.copy(),
        bytes,
      ),
    );
    _loopCoverageBytes += bytes;
    _loopCoverageCount++;
  }

  void _disposeOrDeferCoverageSpans(RleSpans spans) {
    if (_renderingScene != null) {
      _retiredCoverageSpans.add(spans);
    } else {
      spans.dispose();
    }
  }

  void _drainRetiredCoverageSpans() {
    if (_retiredCoverageSpans.isEmpty) return;
    for (var i = 0; i < _retiredCoverageSpans.length; i++) {
      _retiredCoverageSpans[i].dispose();
    }
    _retiredCoverageSpans.clear();
  }

  NativeCoverageWorkspace? get _native {
    if (!_triedNative && preferNative) {
      _triedNative = true;
      _nativeCoverage = NativeCoverageWorkspace.acquire();
    }
    return _nativeCoverage;
  }

  NativeTileEngine? get _tile {
    if (!_triedTile && temporalTiles) {
      _triedTile = true;
      _tileEngine = NativeTileEngine.tryCreate(_native);
    }
    return _tileEngine;
  }

  void _invalidateTileTemporal() {
    _tileEngine?.invalidateTemporal();
    _lastTileScene = null;
    _lastTileDst = null;
    _lastTileStride = 0;
    _lastTileW = 0;
    _lastTileH = 0;
  }

  void _flushTilesMidFrame() {
    if (!_tileActive) return;
    final tile = _tileEngine;
    final dst = _tileDst;
    if (tile == null || dst == null) return;
    final prof = fastlottieProfileEnabled ? profiler : null;
    final t0 = fastlottieProfileEnabled && prof != null && prof.measureTiming
        ? prof.nowTicks()
        : 0;
    tile.flush(
      dst,
      0,
      0,
      _tileStride,
      loadBackdrop: _tileHasBackdrop,
      isFinal: false,
    );
    if (fastlottieProfileEnabled && prof != null && prof.measureTiming) {
      prof.ffiSolidTicks += prof.nowTicks() - t0;
    }
    _tileHasBackdrop = true;
    _tileDirtyMid = true;
  }

  void _flushTilesFinal() {
    if (!_tileActive) return;
    final tile = _tileEngine;
    final dst = _tileDst;
    _tileActive = false;
    _tileDst = null;
    if (tile == null || dst == null) return;
    final prof = fastlottieProfileEnabled ? profiler : null;
    final t0 = fastlottieProfileEnabled && prof != null && prof.measureTiming
        ? prof.nowTicks()
        : 0;
    tile.flush(
      dst,
      0,
      0,
      _tileStride,
      loadBackdrop: _tileHasBackdrop,
      isFinal: !_tileDirtyMid,
    );
    if (fastlottieProfileEnabled && prof != null && prof.measureTiming) {
      prof.ffiSolidTicks += prof.nowTicks() - t0;
    }
    if (_tileDirtyMid) {
      tile.invalidateTemporal();
    }
  }

  bool _tilePushPolyXform(
    PolyPath localPath,
    double ma,
    double mb,
    double mc,
    double md,
    double mtx,
    double mty,
    bool evenOdd,
    int x0,
    int y0,
    int x1,
    int y1,
    int color,
  ) {
    final tile = _tileEngine;
    if (tile == null || localPath.contourCount == 0 || color == 0) {
      return false;
    }
    final res = tile.pushPolyXform(
      localPath.vx,
      localPath.vy,
      localPath.contourStart,
      localPath.contourEnd,
      localPath.vertexCount,
      localPath.contourCount,
      ma,
      mb,
      mc,
      md,
      mtx,
      mty,
      x0,
      y0,
      x1,
      y1,
      evenOdd,
      color,
      localPath.staticId,
    );
    if (res < 0) return false;
    if (fastlottieTelemetryEnabled) {
      if ((x1 - x0) <= 384 && (y1 - y0) <= 384) {
        borrowedCoverageDraws++;
      } else {
        copiedCoverageDraws++;
      }
      fusedNativeSolidDraws++;
    }
    return true;
  }

  bool _tilePushBezier(
    Float32List pts,
    int count,
    bool closingCurve,
    double ma,
    double mb,
    double mc,
    double md,
    double mtx,
    double mty,
    double flatnessSq,
    bool evenOdd,
    int x0,
    int y0,
    int x1,
    int y1,
    int color,
  ) {
    final tile = _tileEngine;
    if (tile == null || color == 0) return false;
    final res = tile.pushBezier(
      pts,
      count,
      closingCurve,
      ma,
      mb,
      mc,
      md,
      mtx,
      mty,
      flatnessSq,
      evenOdd,
      x0,
      y0,
      x1,
      y1,
      color,
    );
    if (res < 0) return false;
    if (fastlottieTelemetryEnabled) {
      if ((x1 - x0) <= 384 && (y1 - y0) <= 384) {
        borrowedCoverageDraws++;
      } else {
        copiedCoverageDraws++;
      }
      fusedFillDraws++;
      fusedNativeSolidDraws++;
    }
    return true;
  }

  bool _tilePushBezierStroke(
    Float32List pts,
    int count,
    bool closingCurve,
    double hw,
    int cap,
    int join,
    double miter,
    double flatness,
    double ma,
    double mb,
    double mc,
    double md,
    double mtx,
    double mty,
    int x0,
    int y0,
    int x1,
    int y1,
    int color,
  ) {
    final tile = _tileEngine;
    if (tile == null || color == 0) return false;
    final res = tile.pushBezierStroke(
      pts,
      count,
      closingCurve,
      hw,
      cap,
      join,
      miter,
      flatness,
      ma,
      mb,
      mc,
      md,
      mtx,
      mty,
      x0,
      y0,
      x1,
      y1,
      color,
    );
    if (res < 0) return false;
    if (fastlottieTelemetryEnabled) {
      if ((x1 - x0) <= 384 && (y1 - y0) <= 384) {
        borrowedCoverageDraws++;
      } else {
        copiedCoverageDraws++;
      }
      fusedNativeSolidDraws++;
    }
    return true;
  }

  bool _tilePushPoly(
    PolyPath path,
    bool evenOdd,
    int x0,
    int y0,
    int x1,
    int y1,
    int color,
  ) {
    final tile = _tileEngine;
    if (tile == null || color == 0) return false;
    if (path.vertexCount > 4096 || path.contourCount > 256) {
      _usedLargeNativeGeometry = true;
    }
    final res = tile.pushPoly(
      path.vx,
      path.vy,
      path.contourStart,
      path.contourEnd,
      path.vertexCount,
      path.contourCount,
      x0,
      y0,
      x1,
      y1,
      evenOdd,
      color,
    );
    if (res < 0) return false;
    if (fastlottieTelemetryEnabled) {
      if ((x1 - x0) <= 384 && (y1 - y0) <= 384) {
        borrowedCoverageDraws++;
      } else {
        copiedCoverageDraws++;
      }
      fusedNativeSolidDraws++;
    }
    return true;
  }

  bool _tilePushStroke(
    PolyPath localPath,
    double hw,
    int cap,
    int join,
    double miter,
    double flatness,
    double ma,
    double mb,
    double mc,
    double md,
    double mtx,
    double mty,
    int x0,
    int y0,
    int x1,
    int y1,
    int color,
  ) {
    final tile = _tileEngine;
    if (tile == null ||
        !_nativeStroke ||
        color == 0 ||
        localPath.vertexCount == 0 ||
        localPath.vertexCount > nativeStrokePointLimit ||
        localPath.contourCount == 0 ||
        localPath.contourCount > nativeStrokeContourLimit) {
      return false;
    }
    final scratch = (_strokeScratch._native ??= Float64Scratch()).ensure(
      localPath.vertexCount * 4,
    );
    final out = _strokePoly..clear();
    out.ensureContourCapacity(localPath.contourCount * 2);
    while (true) {
      final vCap = out.vx.length < nativeStrokeOutputLimit
          ? out.vx.length
          : nativeStrokeOutputLimit;
      final cCap = out.contourStart.length < 256
          ? out.contourStart.length
          : 256;
      final res = tile.pushStroke(
        localPath.vx,
        localPath.vy,
        localPath.vertexCount,
        localPath.contourStart,
        localPath.contourEnd,
        localPath.contourClosed,
        localPath.contourCount,
        hw,
        cap,
        join,
        miter,
        flatness,
        scratch,
        out.vx,
        out.vy,
        vCap,
        out.contourStart,
        out.contourEnd,
        cCap,
        ma,
        mb,
        mc,
        md,
        mtx,
        mty,
        x0,
        y0,
        x1,
        y1,
        color,
      );
      if (res >= 0) {
        if (fastlottieTelemetryEnabled) {
          recordNativeStrokeCall();
          if ((x1 - x0) <= 384 && (y1 - y0) <= 384) {
            borrowedCoverageDraws++;
          } else {
            copiedCoverageDraws++;
          }
          fusedNativeSolidDraws++;
        }
        return true;
      }
      if (res != -1 || out.vx.length >= nativeStrokeOutputLimit) {
        return false;
      }
      out.ensureVertexCapacity(out.vx.length + 1);
    }
  }

  bool _tilePushGradient(
    PolyPath path,
    bool evenOdd,
    int x0,
    int y0,
    int x1,
    int y1,
    NativePixelBuffer lut,
    bool lutIsStatic,
    int opacity,
    bool radial,
    double ia,
    double ib,
    double ic,
    double id,
    double itx,
    double ity,
    double sx,
    double sy,
    double ex,
    double ey,
  ) {
    final tile = _tileEngine;
    if (tile == null || opacity <= 0) return false;
    if (path.vertexCount > 4096 || path.contourCount > 256) {
      _usedLargeNativeGeometry = true;
    }
    final res = tile.pushGradient(
      path.vx,
      path.vy,
      path.contourStart,
      path.contourEnd,
      path.vertexCount,
      path.contourCount,
      x0,
      y0,
      x1,
      y1,
      evenOdd,
      lut,
      lutIsStatic,
      opacity,
      radial,
      ia,
      ib,
      ic,
      id,
      itx,
      ity,
      sx,
      sy,
      ex,
      ey,
    );
    return res >= 0;
  }

  void _rasterize(
    PolyPath path,
    bool evenOdd,
    RleSpans out,
    int x0,
    int y0,
    int x1,
    int y1,
  ) {
    final native = _native;
    if (native != null) {
      if (path.vertexCount > 4096 || path.contourCount > 256) {
        _usedLargeNativeGeometry = true;
      }
      final borrowed = fastlottieTelemetryEnabled ? native.borrowedDraws : 0;
      final copied = fastlottieTelemetryEnabled ? native.copiedDraws : 0;
      final n = native.raster(
        path.vx,
        path.vy,
        path.contourStart,
        path.contourEnd,
        path.vertexCount,
        path.contourCount,
        evenOdd,
        x0,
        y0,
        x1,
        y1,
        out.buffer,
      );
      if (fastlottieTelemetryEnabled) {
        borrowedCoverageDraws += native.borrowedDraws - borrowed;
        copiedCoverageDraws += native.copiedDraws - copied;
      }
      if (n >= 0) {
        final bounds = native.bounds;
        out
          ..spanCount = n
          ..minX = bounds[0]
          ..minY = bounds[1]
          ..maxX = bounds[2]
          ..maxY = bounds[3];
        return;
      }
    }
    if (fastlottieProfileEnabled) {
      final p = profiler;
      if (p != null && p.analyzeStructure) p.dartScanlineFallbacks++;
    }
    (_scanline ??= FtScanlineRasterizer(
      initialHeight,
    )).rasterizePolyPath(path, evenOdd, out, x0, y0, x1, y1);
  }

  bool _rasterizeSolid(
    PolyPath path,
    bool evenOdd,
    RleSpans? out,
    int x0,
    int y0,
    int x1,
    int y1,
    NativePixelBuffer dst,
    int originX,
    int originY,
    int stride,
    int color,
  ) {
    final native = _native;
    if (native == null || color == 0) {
      return false;
    }
    if (path.vertexCount > 4096 || path.contourCount > 256) {
      _usedLargeNativeGeometry = true;
    }
    final borrowed = fastlottieTelemetryEnabled ? native.borrowedDraws : 0;
    final copied = fastlottieTelemetryEnabled ? native.copiedDraws : 0;
    final n = native.rasterSolid(
      path.vx,
      path.vy,
      path.contourStart,
      path.contourEnd,
      path.vertexCount,
      path.contourCount,
      evenOdd,
      x0,
      y0,
      x1,
      y1,
      out?.buffer,
      dst,
      originX,
      originY,
      stride,
      color,
    );
    if (fastlottieTelemetryEnabled) {
      borrowedCoverageDraws += native.borrowedDraws - borrowed;
      copiedCoverageDraws += native.copiedDraws - copied;
    }
    if (n < 0) return false;
    if (out != null) {
      final bounds = native.bounds;
      out
        ..spanCount = n
        ..minX = bounds[0]
        ..minY = bounds[1]
        ..maxX = bounds[2]
        ..maxY = bounds[3];
    }
    if (fastlottieTelemetryEnabled) fusedNativeSolidDraws++;
    return true;
  }

  bool _rasterizeSolidTransformed(
    PolyPath localPath,
    double ma,
    double mb,
    double mc,
    double md,
    double mtx,
    double mty,
    bool evenOdd,
    int x0,
    int y0,
    int x1,
    int y1,
    NativePixelBuffer dst,
    int originX,
    int originY,
    int stride,
    int color,
  ) {
    final native = _native;
    if (native == null || localPath.contourCount == 0 || color == 0) {
      return false;
    }
    final borrowed = fastlottieTelemetryEnabled ? native.borrowedDraws : 0;
    final n = native.rasterSolidTransformed(
      localPath.vx,
      localPath.vy,
      localPath.contourStart,
      localPath.contourEnd,
      localPath.vertexCount,
      localPath.contourCount,
      ma,
      mb,
      mc,
      md,
      mtx,
      mty,
      evenOdd,
      x0,
      y0,
      x1,
      y1,
      dst,
      originX,
      originY,
      stride,
      color,
    );
    if (fastlottieTelemetryEnabled) {
      borrowedCoverageDraws += native.borrowedDraws - borrowed;
    }
    if (n < 0) return false;
    if (fastlottieTelemetryEnabled) fusedNativeSolidDraws++;
    return true;
  }

  bool _bezierFillSolid(
    Float32List pts,
    int count,
    bool closingCurve,
    double ma,
    double mb,
    double mc,
    double md,
    double mtx,
    double mty,
    double flatnessSq,
    bool evenOdd,
    int x0,
    int y0,
    int x1,
    int y1,
    NativePixelBuffer dst,
    int originX,
    int originY,
    int stride,
    int color,
  ) {
    final native = _native;
    if (native == null || color == 0) return false;
    final borrowed = fastlottieTelemetryEnabled ? native.borrowedDraws : 0;
    final n = native.bezierFillSolid(
      pts,
      count,
      closingCurve,
      ma,
      mb,
      mc,
      md,
      mtx,
      mty,
      flatnessSq,
      evenOdd,
      x0,
      y0,
      x1,
      y1,
      dst,
      originX,
      originY,
      stride,
      color,
    );
    if (fastlottieTelemetryEnabled) {
      borrowedCoverageDraws += native.borrowedDraws - borrowed;
    }
    if (n < 0) return false;
    if (fastlottieTelemetryEnabled) {
      fusedFillDraws++;
      fusedNativeSolidDraws++;
    }
    return true;
  }

  bool _strokeFillSolid(
    PolyPath localPath,
    double hw,
    int cap,
    int join,
    double miter,
    double flatness,
    double ma,
    double mb,
    double mc,
    double md,
    double mtx,
    double mty,
    int x0,
    int y0,
    int x1,
    int y1,
    NativePixelBuffer dst,
    int originX,
    int originY,
    int stride,
    int color,
  ) {
    final native = _native;
    if (native == null ||
        !_nativeStroke ||
        color == 0 ||
        localPath.vertexCount == 0 ||
        localPath.vertexCount > nativeStrokePointLimit ||
        localPath.contourCount == 0 ||
        localPath.contourCount > nativeStrokeContourLimit) {
      return false;
    }
    final scratch = (_strokeScratch._native ??= Float64Scratch()).ensure(
      localPath.vertexCount * 4,
    );
    final out = _strokePoly..clear();
    out.ensureContourCapacity(localPath.contourCount * 2);
    final borrowed = fastlottieTelemetryEnabled ? native.borrowedDraws : 0;
    while (true) {
      final vCap = out.vx.length < nativeStrokeOutputLimit
          ? out.vx.length
          : nativeStrokeOutputLimit;
      final cCap = out.contourStart.length < 256
          ? out.contourStart.length
          : 256;
      final res = native.strokeFillSolid(
        localPath.vx,
        localPath.vy,
        localPath.vertexCount,
        localPath.contourStart,
        localPath.contourEnd,
        localPath.contourClosed,
        localPath.contourCount,
        hw,
        cap,
        join,
        miter,
        flatness,
        scratch,
        out.vx,
        out.vy,
        vCap,
        out.contourStart,
        out.contourEnd,
        cCap,
        ma,
        mb,
        mc,
        md,
        mtx,
        mty,
        x0,
        y0,
        x1,
        y1,
        dst,
        originX,
        originY,
        stride,
        color,
      );
      if (res >= 0) {
        if (fastlottieTelemetryEnabled) {
          borrowedCoverageDraws += native.borrowedDraws - borrowed;
          fusedNativeSolidDraws++;
        }
        return true;
      }
      if (res != -1 || out.vx.length >= nativeStrokeOutputLimit) {
        return false;
      }
      out.ensureVertexCapacity(out.vx.length + 1);
    }
  }

  bool _rasterizeSolidDart(
    PolyPath path,
    bool evenOdd,
    int x0,
    int y0,
    int x1,
    int y1,
    Uint32List dst,
    int originX,
    int originY,
    int stride,
    int color,
  ) => (_scanline ??= FtScanlineRasterizer(initialHeight))
      .rasterizePolyPathSolid(
        path,
        evenOdd,
        x0,
        y0,
        x1,
        y1,
        dst,
        originX,
        originY,
        stride,
        color,
      );

  RleSpans? _retained(
    Object owner,
    double a,
    double b,
    double c,
    double d,
    double tx,
    double ty,
    int x0,
    int y0,
    int x1,
    int y1,
  ) {
    final entry = _coverage.remove(owner);
    if (entry == null) return null;
    if (entry.a == a &&
        entry.b == b &&
        entry.c == c &&
        entry.d == d &&
        entry.tx == tx &&
        entry.ty == ty &&
        entry.x0 == x0 &&
        entry.y0 == y0 &&
        entry.x1 == x1 &&
        entry.y1 == y1) {
      _coverage[owner] = entry;
      return entry.spans;
    }
    _coverageBytes -= entry.bytes;
    _disposeOrDeferCoverageSpans(entry.spans);
    return null;
  }

  void _retain(
    Object owner,
    double a,
    double b,
    double c,
    double d,
    double tx,
    double ty,
    int x0,
    int y0,
    int x1,
    int y1,
    RleSpans spans,
  ) {
    final bytes = 96 + spans.spanCount * 8;
    if (bytes > _coverageByteBudget ~/ 8) return;
    while (_coverageBytes + bytes > _coverageByteBudget ||
        _coverage.length >= _coverageEntryLimit) {
      final old = _coverage.remove(_coverage.keys.first)!;
      _coverageBytes -= old.bytes;
      _disposeOrDeferCoverageSpans(old.spans);
    }
    _coverage[owner] = _CoverageEntry(
      _renderingScene!,
      a,
      b,
      c,
      d,
      tx,
      ty,
      x0,
      y0,
      x1,
      y1,
      spans.copy(),
      bytes,
    );
    _coverageBytes += bytes;
  }

  PolyPath _staticPolyline(_PathSource source, double frame) {
    final cached = _staticPaths[source];
    if (cached != null) {
      return cached.value;
    }
    if (_staticPaths.length >= maxStaticPaths) {
      _staticPaths.remove(_staticPaths.keys.first);
    }
    final local = _flattenLeafPoly..clear();
    _flattenLeaf(source, frame, 0.01, local);
    final path = local.cloneImmutable();
    _staticPaths[source] = _SceneCacheEntry(_renderingScene!, path);
    return path;
  }

  PolyPath _staticMergePolyline(
    _MergePathSource source,
    double frame,
    int trimDepth,
    int groupDepth,
  ) {
    final cached = _staticPaths[source];
    if (cached != null) {
      return cached.value;
    }
    final local = PolyPath();
    _appendMergeBoolean(
      source,
      frame,
      0.01,
      local,
      this,
      trimDepth,
      groupDepth,
    );
    final path = local.cloneImmutable();
    while (_staticPaths.length >= maxStaticPaths) {
      _staticPaths.remove(_staticPaths.keys.first);
    }
    _staticPaths[source] = _SceneCacheEntry(_renderingScene!, path);
    return path;
  }

  double? _getStaticTrimMetric(_PathSource source) {
    final cached = _staticTrimMetrics.remove(source);
    if (cached == null) return null;
    _staticTrimMetrics[source] = cached;
    return cached.value;
  }

  void _putStaticTrimMetric(_PathSource source, double length) {
    _staticTrimMetrics.remove(source);
    if (_staticTrimMetrics.length >= maxStaticMetrics) {
      _staticTrimMetrics.remove(_staticTrimMetrics.keys.first);
    }
    _staticTrimMetrics[source] = _SceneCacheEntry(_renderingScene!, length);
  }

  static const int maxStaticPaths = 512;
  int get debugStaticPathCount => _staticPaths.length;
  static const int maxStaticMetrics = 256;
  static const int maxStaticLuts = 256;
  static const int _smallFramePixels = 256 * 256;
  static const int _softScratchPixels = 512 * 512;

  FtScanlineRasterizer? _scanline;
  RleSpans? _rasterSpans, _precompClipSpans, _maskedSpans;
  RleSpans get _spans => _rasterSpans ??= RleSpans();
  RleSpans get _clipSpans => _precompClipSpans ??= RleSpans();
  RleSpans get _intersectSpans => _maskedSpans ??= RleSpans();
  final PolyPath _polyPath = PolyPath();
  final PolyPath _workPolyA = PolyPath();
  final PolyPath _workPolyB = PolyPath();
  final PolyPath _strokePoly = PolyPath();
  final PolyPath _flattenLeafPoly = PolyPath();
  final _trimPolyPool = <PolyPath>[];
  final _trimOutPool = <PolyPath>[];
  final _mergeCutPolyPool = <PolyPath>[];
  final _mergeAccPolyPool = <PolyPath>[];
  final _mergeOutPolyPool = <PolyPath>[];
  PolygonBooleanScratch? _polygonBooleanScratchState;
  PolygonBooleanScratch get _polygonBooleanScratch =>
      _polygonBooleanScratchState ??= PolygonBooleanScratch();
  final _measurePolyPool = <PolyPath>[];
  final _groupMatrixPool = <Float64List>[];
  final _layerChain = <_Layer?>[];
  final _trimLengthsPool = <Float64List>[];
  final _trimCacheOwners = <_Trim?>[];
  final _trimCacheFrames = <double>[];
  final _trimCacheFlatness = <double>[];
  final Float64Scratch _cumLengths = Float64Scratch();
  final bool _nativeStroke;
  _StrokeScratch? _strokeScratchState;
  _StrokeScratch get _strokeScratch =>
      _strokeScratchState ??= _StrokeScratch(_nativeStroke);

  Float64List? _getCachedTrimPrefix(
    int depth,
    _Trim trim,
    double frame,
    double flatnessSq,
  ) {
    if (depth < _trimCacheOwners.length &&
        identical(_trimCacheOwners[depth], trim) &&
        _trimCacheFrames[depth] == frame &&
        _trimCacheFlatness[depth] == flatnessSq) {
      return _trimLengthsPool[depth];
    }
    return null;
  }

  void _putCachedTrimPrefix(
    int depth,
    _Trim trim,
    double frame,
    double flatnessSq,
  ) {
    while (_trimCacheOwners.length <= depth) {
      _trimCacheOwners.add(null);
      _trimCacheFrames.add(double.nan);
      _trimCacheFlatness.add(double.nan);
    }
    _trimCacheOwners[depth] = trim;
    _trimCacheFrames[depth] = frame;
    _trimCacheFlatness[depth] = flatnessSq;
  }

  void _clearTrimPrefixCache() {
    _trimCacheOwners.fillRange(0, _trimCacheOwners.length, null);
  }

  Float64List _acquireTrimLengths(int depth, int count) {
    while (_trimLengthsPool.length <= depth) {
      _trimLengthsPool.add(Float64List(math.max(16, count)));
    }
    var arr = _trimLengthsPool[depth];
    if (arr.length < count) {
      var cap = arr.length;
      while (cap < count) {
        cap *= 2;
      }
      arr = _trimLengthsPool[depth] = Float64List(cap);
    }
    return arr;
  }

  PolyPath _acquireTrimPoly(int depth) {
    while (_trimPolyPool.length <= depth) {
      _trimPolyPool.add(PolyPath());
    }
    return _trimPolyPool[depth]..clear();
  }

  PolyPath _acquireTrimOut(int depth) {
    while (_trimOutPool.length <= depth) {
      _trimOutPool.add(PolyPath());
    }
    return _trimOutPool[depth]..clear();
  }

  final _booleanSpans = <RleSpans>[];

  RleSpans _acquireBooleanSpans(int slot) {
    while (_booleanSpans.length <= slot) {
      _booleanSpans.add(RleSpans());
    }
    return _booleanSpans[slot]..clear();
  }

  PolyPath _acquireMergeCutPoly(int depth) {
    while (_mergeCutPolyPool.length <= depth) {
      _mergeCutPolyPool.add(PolyPath());
    }
    return _mergeCutPolyPool[depth]..clear();
  }

  PolyPath _acquireMergeAccPoly(int depth) {
    while (_mergeAccPolyPool.length <= depth) {
      _mergeAccPolyPool.add(PolyPath());
    }
    return _mergeAccPolyPool[depth]..clear();
  }

  PolyPath _acquireMergeOutPoly(int depth) {
    while (_mergeOutPolyPool.length <= depth) {
      _mergeOutPolyPool.add(PolyPath());
    }
    return _mergeOutPolyPool[depth]..clear();
  }

  PolyPath _acquireMeasurePoly(int depth) {
    while (_measurePolyPool.length <= depth) {
      _measurePolyPool.add(PolyPath());
    }
    return _measurePolyPool[depth]..clear();
  }

  Float64List _groupMatrix(int depth) {
    while (_groupMatrixPool.length <= depth) {
      _groupMatrixPool.add(Float64List(6));
    }
    return _groupMatrixPool[depth];
  }

  final _maskPolyPool = <PolyPath>[];
  final _maskLocalPolyPool = <PolyPath>[];
  final _maskSpansPool = <RleSpans>[];
  final _maskIntersectSpansPool = <RleSpans>[];

  PolyPath _acquireMaskPoly(int depth) {
    while (_maskPolyPool.length <= depth) {
      _maskPolyPool.add(PolyPath());
    }
    return _maskPolyPool[depth]..clear();
  }

  PolyPath _acquireMaskLocalPoly(int depth) {
    while (_maskLocalPolyPool.length <= depth) {
      _maskLocalPolyPool.add(PolyPath());
    }
    return _maskLocalPolyPool[depth]..clear();
  }

  RleSpans _acquireMaskSpans(int depth) {
    while (_maskSpansPool.length <= depth) {
      _maskSpansPool.add(RleSpans());
    }
    return _maskSpansPool[depth];
  }

  RleSpans _acquireIntersectMaskSpans(int depth) {
    while (_maskIntersectSpansPool.length <= depth) {
      _maskIntersectSpansPool.add(RleSpans());
    }
    return _maskIntersectSpansPool[depth];
  }

  // Mattes, blend modes and rotated precomps need scratch planes. Allocate each
  // nesting slot on first use, sized to the affected bounds rather than the frame.
  final _scratchLayers = <NativePixelBuffer?>[];
  int _framePeakScratchPixels = 0;
  int _smallFrameStreak = 0;

  // Cached static geometry / gradient tables owned by this single-threaded
  // worker workspace so repeated frames never re-flatten static paths.
  final _staticPaths = Map<Object, _SceneCacheEntry<PolyPath>>.identity();
  final _staticTrimMetrics = Map<Object, _SceneCacheEntry<double>>.identity();
  final _staticGradientLuts =
      Map<_GradientSpec, _SceneCacheEntry<NativePixelBuffer>>.identity();
  final _dynamicGradientLuts = <int, List<_DynamicLutEntry>>{};
  int _dynamicGradientLutCount = 0;
  NativePixelBuffer? _scratchGradientLut;

  static int _gradientValuesHash(int count, Float32List values) {
    var h = count * 0x01000193;
    final len = values.length;
    for (var i = 0; i < len; i++) {
      h = ((h * 0x01000193) ^ values[i].hashCode) & 0x3fffffff;
    }
    return h;
  }

  NativePixelBuffer? _getDynamicGradientLut(int count, Float32List values) {
    if (_dynamicGradientLutCount == 0) return null;
    final bucket = _dynamicGradientLuts[_gradientValuesHash(count, values)];
    if (bucket == null) return null;
    for (var i = 0; i < bucket.length; i++) {
      final entry = bucket[i];
      if (entry.matches(count, values)) return entry.lut;
    }
    return null;
  }

  NativePixelBuffer _putDynamicGradientLut(int count, Float32List values) {
    if (_dynamicGradientLutCount >= maxDynamicLuts) {
      _releaseDynamicGradientLuts();
    }
    final lut = NativePixelBuffer(1024);
    final hash = _gradientValuesHash(count, values);
    (_dynamicGradientLuts[hash] ??= <_DynamicLutEntry>[]).add(
      _DynamicLutEntry(
        _renderingScene!,
        count,
        Float32List.fromList(values),
        lut,
      ),
    );
    _dynamicGradientLutCount++;
    return lut;
  }

  void _releaseDynamicGradientLuts() {
    for (final bucket in _dynamicGradientLuts.values) {
      for (var i = 0; i < bucket.length; i++) {
        bucket[i].lut.dispose();
      }
    }
    _dynamicGradientLuts.clear();
    _dynamicGradientLutCount = 0;
  }

  void _releaseGradientLuts() {
    for (final lut in _staticGradientLuts.values) {
      lut.value.dispose();
    }
    _staticGradientLuts.clear();
    _releaseDynamicGradientLuts();
  }

  final _matrixStack = <Float64List>[];
  final Float64List _bounds4 = Float64List(4);
  final Float64List _tmpBounds4 = Float64List(4);
  final Float64List _flatTmp6 = Float64List(6);
  final Int32List _alphaStack = Int32List(64);
  final Float64List _precompFrameStack = Float64List(32);
  final Int32List _precompAlphaStack = Int32List(32);
  final Int32List _precompClipStack = Int32List(32 * 4);
  int _clipX0 = 0, _clipY0 = 0, _clipX1 = 0, _clipY1 = 0;
  final _matSlabs = <_MatCacheSlab>[];
  int _matSlabDepth = 0;
  int _matGen = 0;
  _MatCacheSlab? _activeParentMats;

  _MatCacheSlab _pushMatSlab(int layerCount) {
    final depth = _matSlabDepth++;
    while (_matSlabs.length <= depth) {
      _matSlabs.add(_MatCacheSlab());
    }
    final slab = _matSlabs[depth];
    slab.reset(layerCount, ++_matGen);
    return slab;
  }

  void _popMatSlab() {
    _matSlabDepth--;
  }

  /// Releases only caches owned by this exact compiled scene, including its
  /// precompositions. Other scenes keep their warm geometry and paint tables.
  /// Ownership lives on bounded cache entries so eviction leaves no side index.
  void releaseScene(RasterScene scene) {
    final compiler = scene._compiler;
    if (identical(_lastTileScene, compiler)) {
      _invalidateTileTemporal();
    }
    _clearTrimPrefixCache();
    _coverage.removeWhere((_, entry) {
      if (!identical(entry.scene, compiler)) return false;
      _coverageBytes -= entry.bytes;
      _disposeOrDeferCoverageSpans(entry.spans);
      return true;
    });
    _loopCoverage.removeWhere((_, bucket) {
      for (var i = bucket.length - 1; i >= 0; i--) {
        final entry = bucket[i];
        if (identical(entry.scene, compiler)) {
          _loopCoverageBytes -= entry.bytes;
          _loopCoverageCount--;
          _disposeOrDeferCoverageSpans(entry.spans);
          bucket.removeAt(i);
        }
      }
      return bucket.isEmpty;
    });
    if (_loopCoverageBytes < _loopCoverageBudget &&
        _loopCoverageCount < _loopCoverageEntryLimit) {
      _loopCoverageFrozen = false;
    }
    _staticPaths.removeWhere((_, entry) => identical(entry.scene, compiler));
    _staticTrimMetrics.removeWhere(
      (_, entry) => identical(entry.scene, compiler),
    );
    var removedStaticLut = false;
    _staticGradientLuts.removeWhere((_, entry) {
      if (!identical(entry.scene, compiler)) return false;
      removedStaticLut = true;
      entry.value.dispose();
      return true;
    });
    if (removedStaticLut) {
      _invalidateTileTemporal();
    }
    _dynamicGradientLuts.removeWhere((_, bucket) {
      for (var i = bucket.length - 1; i >= 0; i--) {
        if (identical(bucket[i].scene, compiler)) {
          bucket[i].lut.dispose();
          bucket.removeAt(i);
          _dynamicGradientLutCount--;
        }
      }
      return bucket.isEmpty;
    });
  }

  void resetCaches() {
    _invalidateTileTemporal();
    _clearTrimPrefixCache();
    _drainRetiredCoverageSpans();
    for (final entry in _coverage.values) {
      entry.spans.dispose();
    }
    _coverage.clear();
    _coverageBytes = 0;
    for (final bucket in _loopCoverage.values) {
      for (var i = 0; i < bucket.length; i++) {
        bucket[i].spans.dispose();
      }
    }
    _loopCoverage.clear();
    _loopCoverageBytes = 0;
    _loopCoverageCount = 0;
    _loopCoverageFrozen = false;
    _staticPaths.clear();
    _staticTrimMetrics.clear();
    _releaseGradientLuts();
  }

  void dispose() {
    resetCaches();
    _scratchGradientLut?.dispose();
    _scratchGradientLut = null;
    _nativeCoverage?.release();
    _nativeCoverage = null;
    _tileEngine?.dispose();
    _tileEngine = null;
    _triedTile = false;
    _rasterSpans?.dispose();
    _precompClipSpans?.dispose();
    _maskedSpans?.dispose();
    _rasterSpans = _precompClipSpans = _maskedSpans = null;
    for (final s in _maskSpansPool) {
      s.dispose();
    }
    for (final s in _maskIntersectSpansPool) {
      s.dispose();
    }
    _maskSpansPool.clear();
    _maskIntersectSpansPool.clear();
    _maskPolyPool.clear();
    _maskLocalPolyPool.clear();
    for (final spans in _booleanSpans) {
      spans.dispose();
    }
    _booleanSpans.clear();
    _releaseScratchLayers();
    _scanline = null;
  }

  void trimScratch({bool aggressive = false}) {
    _framePeakScratchPixels = 0;
    if (aggressive) {
      _invalidateTileTemporal();
      _smallFrameStreak = 0;
      _usedLargeNativeGeometry = false;
    }
    final native = _nativeCoverage;
    if (native != null && (aggressive || native.hasOversizedScratch)) {
      native.trimIfOversized();
    }
    _tileEngine?.trimIfOversized(aggressive: aggressive);
    if (aggressive) {
      _scratchGradientLut?.dispose();
      _scratchGradientLut = null;
      _releaseScratchLayers();
      _trimPolyPool.clear();
      _trimOutPool.clear();
      _mergeCutPolyPool.clear();
      _mergeAccPolyPool.clear();
      _mergeOutPolyPool.clear();
      _polygonBooleanScratchState?.trimIfOversized(aggressive: true);
      _measurePolyPool.clear();
      _trimLengthsPool.clear();
      _trimCacheOwners.clear();
      _trimCacheFrames.clear();
      _trimCacheFlatness.clear();
      _groupMatrixPool.clear();
      _layerChain.clear();
      _matrixStack.clear();
      _strokeScratchState = null;
    } else {
      for (var i = 0; i < _scratchLayers.length; i++) {
        final plane = _scratchLayers[i];
        if (plane != null &&
            (i >= 5 || plane.typedList.length > _softScratchPixels)) {
          plane.dispose();
          _scratchLayers[i] = null;
        }
      }
      if (_scratchLayers.length > 5) _scratchLayers.length = 5;
      _trimPolyPool.removeRange(
        math.min(2, _trimPolyPool.length),
        _trimPolyPool.length,
      );
      for (final p in _trimPolyPool) {
        p.trimIfOversized();
      }
      _trimOutPool.removeRange(
        math.min(2, _trimOutPool.length),
        _trimOutPool.length,
      );
      for (final p in _trimOutPool) {
        p.trimIfOversized();
      }
      _mergeCutPolyPool.removeRange(
        math.min(2, _mergeCutPolyPool.length),
        _mergeCutPolyPool.length,
      );
      _mergeAccPolyPool.removeRange(
        math.min(2, _mergeAccPolyPool.length),
        _mergeAccPolyPool.length,
      );
      _mergeOutPolyPool.removeRange(
        math.min(2, _mergeOutPolyPool.length),
        _mergeOutPolyPool.length,
      );
      _polygonBooleanScratchState?.trimIfOversized(aggressive: false);
      _measurePolyPool.removeRange(
        math.min(2, _measurePolyPool.length),
        _measurePolyPool.length,
      );
      for (final p in _measurePolyPool) {
        p.trimIfOversized();
      }
      _trimLengthsPool.removeRange(
        math.min(2, _trimLengthsPool.length),
        _trimLengthsPool.length,
      );
      _clearTrimPrefixCache();
      for (var i = 0; i < _trimLengthsPool.length; i++) {
        if (_trimLengthsPool[i].length > 4096) {
          _trimLengthsPool[i] = Float64List(64);
        }
      }
      _strokeScratchState?.trimIfOversized();
    }
    _polyPath.trimIfOversized(aggressive: aggressive);
    _workPolyA.trimIfOversized(aggressive: aggressive);
    _workPolyB.trimIfOversized(aggressive: aggressive);
    _strokePoly.trimIfOversized(aggressive: aggressive);
    _flattenLeafPoly.trimIfOversized(aggressive: aggressive);
    for (var i = 0; i < _mergeCutPolyPool.length; i++) {
      _mergeCutPolyPool[i].trimIfOversized(aggressive: aggressive);
    }
    for (var i = 0; i < _mergeAccPolyPool.length; i++) {
      _mergeAccPolyPool[i].trimIfOversized(aggressive: aggressive);
    }
    for (var i = 0; i < _mergeOutPolyPool.length; i++) {
      _mergeOutPolyPool[i].trimIfOversized(aggressive: aggressive);
    }
    if (aggressive) {
      for (final spans in _booleanSpans) {
        spans.dispose();
      }
      _booleanSpans.clear();
    } else {
      for (final spans in _booleanSpans) {
        spans.trimIfOversized();
      }
    }
    _rasterSpans?.trimIfOversized(aggressive: aggressive);
    _precompClipSpans?.trimIfOversized(aggressive: aggressive);
    _maskedSpans?.trimIfOversized(aggressive: aggressive);
    for (var i = 0; i < _maskPolyPool.length; i++) {
      _maskPolyPool[i].trimIfOversized(aggressive: aggressive);
    }
    for (var i = 0; i < _maskLocalPolyPool.length; i++) {
      _maskLocalPolyPool[i].trimIfOversized(aggressive: aggressive);
    }
    for (var i = 0; i < _maskSpansPool.length; i++) {
      _maskSpansPool[i].trimIfOversized(aggressive: aggressive);
    }
    for (var i = 0; i < _maskIntersectSpansPool.length; i++) {
      _maskIntersectSpansPool[i].trimIfOversized(aggressive: aggressive);
    }
    if (aggressive) {
      _scanline = null;
    } else {
      _scanline?.trimIfOversized();
    }
    _cumLengths.trimIfOversized(aggressive: aggressive);
  }

  void maybeTrimAfterFrame(int framePixels) {
    final peak = math.max(framePixels, _framePeakScratchPixels);
    _framePeakScratchPixels = 0;
    final small = peak <= _smallFramePixels && !_usedLargeNativeGeometry;
    _usedLargeNativeGeometry = false;
    if (small) {
      if (++_smallFrameStreak >= 16) {
        _smallFrameStreak = 0;
        trimScratch();
      }
    } else {
      _smallFrameStreak = 0;
    }
  }

  void _releaseScratchLayers() {
    for (final plane in _scratchLayers) {
      plane?.dispose();
    }
    _scratchLayers.clear();
  }

  NativePixelBuffer _acquireScratch(int depth, int pixelsNeeded) {
    if (pixelsNeeded > _framePeakScratchPixels) {
      _framePeakScratchPixels = pixelsNeeded;
    }
    if (_scratchLayers.length <= depth) _scratchLayers.length = depth + 1;
    final buffer = _scratchLayers[depth];
    if (buffer == null) {
      return _scratchLayers[depth] = NativePixelBuffer(pixelsNeeded);
    }
    if (buffer.typedList.length < pixelsNeeded) {
      buffer.reallocate(pixelsNeeded, 0);
    }
    return buffer;
  }

  Float64List _stackMatrix(int depth) {
    while (_matrixStack.length <= depth) {
      _matrixStack.add(Float64List(6));
    }
    return _matrixStack[depth];
  }
}

final class _MatCacheSlab {
  Float64List mats = Float64List(0);
  Int32List stamp = Int32List(0);
  int gen = 0;

  void reset(int layerCount, int nextGen) {
    gen = nextGen;
    if (stamp.length < layerCount) {
      final cap = math.max(16, layerCount);
      mats = Float64List(cap * 6);
      stamp = Int32List(cap);
    }
  }
}

final class _SceneCacheEntry<T> {
  _SceneCacheEntry(this.scene, this.value);
  final _Compiler scene;
  final T value;
}

final class _CoverageEntry {
  _CoverageEntry(
    this.scene,
    this.a,
    this.b,
    this.c,
    this.d,
    this.tx,
    this.ty,
    this.x0,
    this.y0,
    this.x1,
    this.y1,
    this.spans,
    this.bytes,
  );
  final _Compiler scene;
  final double a, b, c, d, tx, ty;
  final int x0, y0, x1, y1;
  final RleSpans spans;
  final int bytes;
}

final class _LoopCoverageEntry {
  _LoopCoverageEntry(
    this.scene,
    this.owner,
    this.frameKey,
    this.a,
    this.b,
    this.c,
    this.d,
    this.tx,
    this.ty,
    this.x0,
    this.y0,
    this.x1,
    this.y1,
    this.spans,
    this.bytes,
  );
  final _Compiler scene;
  final Object owner;
  final double frameKey;
  final double a, b, c, d, tx, ty;
  final int x0, y0, x1, y1;
  final RleSpans spans;
  final int bytes;
}

final class _DynamicLutEntry {
  _DynamicLutEntry(this.scene, this.count, this.values, this.lut);
  final _Compiler scene;
  final int count;
  final Float32List values;
  final NativePixelBuffer lut;

  bool matches(int otherCount, Float32List otherValues) {
    if (count != otherCount || values.length != otherValues.length) {
      return false;
    }
    for (var i = 0; i < values.length; i++) {
      if (values[i] != otherValues[i]) return false;
    }
    return true;
  }
}
