part of 'raster_core.dart';

const int _maxSoftwareDimension = 65535;

/// Renders [scene] into premultiplied BGRA8888. [rowStride] is measured in
/// pixels, including padding; defaults to [pixelWidth]. No `dart:ui` calls.
void _renderSceneSoftware(
  _Compiler scene,
  double frame,
  NativePixelBuffer outBgra8888,
  int pixelWidth,
  int pixelHeight,
  RasterWorkspace ws, {
  int? rowStride,
}) {
  if (pixelWidth < 0 ||
      pixelHeight < 0 ||
      pixelWidth > _maxSoftwareDimension ||
      pixelHeight > _maxSoftwareDimension) {
    throw ArgumentError(
      'Raster dimensions ${pixelWidth}x$pixelHeight must be in 0..$_maxSoftwareDimension',
    );
  }
  final stride = rowStride ?? pixelWidth;
  final total = pixelWidth * pixelHeight;
  if (stride < pixelWidth ||
      (pixelHeight > 0 &&
          stride > outBgra8888.typedList.length ~/ pixelHeight)) {
    throw ArgumentError('Raster output is too small');
  }
  final allocated = stride * pixelHeight;
  if (allocated > outBgra8888.typedList.length) {
    throw ArgumentError('Raster output is too small');
  }
  final prof = fastlottieProfileEnabled ? ws.profiler : null;
  final profFrameStart =
      fastlottieProfileEnabled && prof != null && prof.measureTiming
      ? prof.nowTicks()
      : 0;
  if (fastlottieProfileEnabled && prof != null) {
    prof.beginFrame(ws, outBgra8888, pixelWidth, pixelHeight, stride);
  }
  var tileStarted = false;
  if (ws.temporalTiles &&
      ws.preferNative &&
      pixelWidth > 0 &&
      pixelHeight > 0 &&
      pixelWidth <= 4096 &&
      pixelHeight <= 4096 &&
      scene.width > 0 &&
      scene.height > 0) {
    final tile = ws._tile;
    if (tile != null) {
      final sameScene =
          identical(scene, ws._lastTileScene) &&
          pixelWidth == ws._lastTileW &&
          pixelHeight == ws._lastTileH;
      final sameTarget =
          identical(outBgra8888, ws._lastTileDst) &&
          stride == ws._lastTileStride;
      if (!sameScene || (ws.temporalReuseDst && !sameTarget)) {
        tile.invalidateTemporal();
      }
      ws._lastTileScene = scene;
      ws._lastTileW = pixelWidth;
      ws._lastTileH = pixelHeight;
      ws._lastTileDst = outBgra8888;
      ws._lastTileStride = stride;
      if (tile.beginFrame(
        pixelWidth,
        pixelHeight,
        temporalMode: true,
        dstHasPrev: ws.temporalReuseDst,
      )) {
        tileStarted = true;
        ws._tileActive = true;
        ws._tileDst = outBgra8888;
        ws._tileStride = stride;
        ws._tileW = pixelWidth;
        ws._tileH = pixelHeight;
        ws._tileHasBackdrop = false;
        ws._tileDirtyMid = false;
      }
    }
  }
  if (!tileStarted) {
    final tClear0 =
        fastlottieProfileEnabled && prof != null && prof.measureTiming
        ? prof.nowTicks()
        : 0;
    if (ws.preferNative) {
      simdClearPixels(outBgra8888, allocated);
    } else {
      SwarBlender.clearPixels(outBgra8888.typedList, allocated);
    }
    if (fastlottieProfileEnabled && prof != null && prof.measureTiming) {
      prof.clearTicks += prof.nowTicks() - tClear0;
    }
  }
  if (pixelWidth <= 0 ||
      pixelHeight <= 0 ||
      scene.width <= 0 ||
      scene.height <= 0) {
    if (fastlottieProfileEnabled && prof != null) {
      prof.endFrame(
        ws,
        outBgra8888,
        pixelWidth,
        pixelHeight,
        stride,
        prof.measureTiming ? prof.nowTicks() - profFrameStart : 0,
      );
    }
    return;
  }
  final sx = pixelWidth / scene.width;
  final sy = pixelHeight / scene.height;
  final previousScene = ws._renderingScene;
  ws._renderingScene = scene;
  ws._configureLoopCoverageBudget(total);
  try {
    _renderCompilerInto(
      scene,
      frame,
      255,
      outBgra8888,
      0,
      0,
      stride,
      0,
      0,
      pixelWidth,
      pixelHeight,
      sx,
      0.0,
      0.0,
      sy,
      0.0,
      0.0,
      null,
      ws,
      0,
      true,
      ws.preferNative,
    );
    if (ws._tileActive) {
      ws._flushTilesFinal();
    }
    if (fastlottieProfileEnabled && prof != null) {
      prof.endFrame(
        ws,
        outBgra8888,
        pixelWidth,
        pixelHeight,
        stride,
        prof.measureTiming ? prof.nowTicks() - profFrameStart : 0,
      );
    }
    ws.maybeTrimAfterFrame(total);
  } finally {
    if (ws._tileActive) {
      ws._tileActive = false;
      ws._tileDst = null;
    }
    ws._renderingScene = previousScene;
    if (previousScene == null) {
      ws._drainRetiredCoverageSpans();
    }
  }
}

void _renderCompilerInto(
  _Compiler comp,
  double frame,
  int alpha,
  NativePixelBuffer dst,
  int dstOriginX,
  int dstOriginY,
  int dstStride,
  int clipX0,
  int clipY0,
  int clipX1,
  int clipY1,
  double ma,
  double mb,
  double mc,
  double md,
  double mtx,
  double mty,
  RleSpans? clipMask,
  RasterWorkspace ws,
  int depth,
  bool stableTransform, [
  bool useNative = true,
]) {
  if (clipX0 >= clipX1 || clipY0 >= clipY1 || alpha <= 0) return;

  final flat = comp.flatScene;
  final nOps = flat.opCount;
  if (nOps == 0) return;

  final nativeDst = useNative ? dst : null;

  // Ultra-rare case: this sub-comp has inlined precomps AND is being rendered
  // under a rotated/skewed parent precomp. Use per-layer fallback so inner
  // precomp clip quads remain rotated.
  if ((mb.abs() >= 1e-9 || mc.abs() >= 1e-9) &&
      flat.precompOpacityTracks.isNotEmpty) {
    final prevMats = ws._activeParentMats;
    final useParentCache = comp.hasSharedParents;
    if (useParentCache) {
      ws._activeParentMats = ws._pushMatSlab(comp.layers.length);
    } else {
      ws._activeParentMats = null;
    }
    try {
      final layers = comp.layers;
      for (var i = layers.length - 1; i >= 0; i--) {
        final layer = layers[i];
        if (layer.isMatteSource || !layer.visible(frame)) continue;
        _renderComplexLayerInto(
          layer,
          frame,
          alpha,
          dst,
          nativeDst,
          dstOriginX,
          dstOriginY,
          dstStride,
          clipX0,
          clipY0,
          clipX1,
          clipY1,
          ma,
          mb,
          mc,
          md,
          mtx,
          mty,
          clipMask,
          ws,
          depth,
          stableTransform,
          useNative,
        );
      }
    } finally {
      if (useParentCache) ws._popMatSlab();
      ws._activeParentMats = prevMats;
    }
    return;
  }

  final hasTransforms = flat.transformCount > 0;
  final flatSlab = hasTransforms ? ws._pushMatSlab(flat.transformCount) : null;
  final prevMats = ws._activeParentMats;
  final useParentCache = flat.hasComplexLayers && comp.hasSharedParents;
  if (useParentCache) {
    ws._activeParentMats = ws._pushMatSlab(comp.layers.length);
  } else {
    ws._activeParentMats = null;
  }

  final opcodes = flat.opcodes;
  final args = flat.args;
  final layerIp = flat.layerIp;
  final layerOp = flat.layerOp;
  final layerOpacityTracks = flat.layerOpacityTracks;
  final groupOpacityTracks = flat.groupOpacityTracks;
  final precompMeta = flat.precompMeta;
  final precompOpacityTracks = flat.precompOpacityTracks;
  final styles = flat.styles;
  final complexLayers = flat.complexLayers;
  final complexParentXf = flat.complexParentXf;
  final alphaStack = ws._alphaStack;
  final pcFrameStack = ws._precompFrameStack;
  final pcAlphaStack = ws._precompAlphaStack;
  final pcClipStack = ws._precompClipStack;
  final tmp6 = ws._flatTmp6;

  void runRange(int pcStart, int pcEnd) {
    var curFrame = frame;
    var compAlpha = alpha;
    var curAlpha = alpha;
    var cx0 = clipX0, cy0 = clipY0, cx1 = clipX1, cy1 = clipY1;
    var pc = pcStart;

    while (pc < pcEnd) {
      final op = opcodes[pc];
      final aBase = pc * 4;
      switch (op) {
        case _opLayerSimple:
          final metaIdx = args[aBase];
          if (curFrame < layerIp[metaIdx] || curFrame >= layerOp[metaIdx]) {
            pc = args[aBase + 1];
            continue;
          }
          final flags = args[aBase + 3];
          if ((flags & _layerFlagDynamicOpacity) != 0) {
            final pct = _clampOpacityPercent(
              layerOpacityTracks[metaIdx]!.scalar(curFrame),
            );
            curAlpha = (compAlpha * pct / 100).toInt().clamp(0, 255);
          } else {
            final staticAlpha = args[aBase + 2];
            curAlpha = staticAlpha == 255
                ? compAlpha
                : (compAlpha * staticAlpha / 255).toInt().clamp(0, 255);
          }
          if (curAlpha == 0) {
            pc = args[aBase + 1];
            continue;
          }
          pc++;

        case _opGroupOpacity:
          final stackDepth = args[aBase + 2];
          alphaStack[stackDepth] = curAlpha;
          final pct = _clampOpacityPercent(
            groupOpacityTracks[args[aBase]].scalar(curFrame),
          );
          curAlpha = (curAlpha * pct / 100).round().clamp(0, 255);
          if (curAlpha == 0) {
            curAlpha = alphaStack[stackDepth];
            pc = args[aBase + 1];
            continue;
          }
          pc++;

        case _opGroupOpacityPop:
          curAlpha = alphaStack[args[aBase]];
          pc++;

        case _opDrawStyle:
          final staticAlpha = args[aBase + 2];
          final drawAlpha = staticAlpha == 255
              ? curAlpha
              : SwarBlender.div255(curAlpha * staticAlpha);
          if (drawAlpha != 0) {
            final xfIdx = args[aBase + 1];
            final double sa, sb, sc, sd, stx, sty;
            if (xfIdx < 0) {
              sa = ma;
              sb = mb;
              sc = mc;
              sd = md;
              stx = mtx;
              sty = mty;
            } else {
              final base = flat._ensureWorldMatrix(
                xfIdx,
                frame,
                ma,
                mb,
                mc,
                md,
                mtx,
                mty,
                flatSlab!,
                tmp6,
              );
              final mats = flatSlab.mats;
              sa = mats[base];
              sb = mats[base + 1];
              sc = mats[base + 2];
              sd = mats[base + 3];
              stx = mats[base + 4];
              sty = mats[base + 5];
            }
            final styleStable =
                stableTransform &&
                (args[aBase + 3] & _styleFlagStableTransform) != 0;
            _renderStyleInto(
              styles[args[aBase]],
              curFrame,
              drawAlpha,
              dst,
              dstOriginX,
              dstOriginY,
              dstStride,
              cx0,
              cy0,
              cx1,
              cy1,
              sa,
              sb,
              sc,
              sd,
              stx,
              sty,
              clipMask,
              ws,
              styleStable,
              useNative,
            );
          }
          pc++;

        case _opPushPrecomp:
          final metaIdx = args[aBase];
          final mBase = metaIdx * _precompMetaStride;
          final ip = precompMeta[mBase];
          final opEnd = precompMeta[mBase + 1];
          if (curFrame < ip || curFrame >= opEnd) {
            pc = args[aBase + 1];
            continue;
          }
          final packed = args[aBase + 3];
          final hasDyn = (packed & 1) != 0;
          final pDepth = (packed >>> 1) & 0x7F;
          final staticAlpha = packed >>> 8;
          final int nextCompAlpha;
          if (hasDyn) {
            final pct = _clampOpacityPercent(
              precompOpacityTracks[metaIdx]!.scalar(curFrame),
            );
            nextCompAlpha = (compAlpha * pct / 100).toInt().clamp(0, 255);
          } else {
            nextCompAlpha = staticAlpha == 255
                ? compAlpha
                : (compAlpha * staticAlpha / 255).toInt().clamp(0, 255);
          }
          if (nextCompAlpha == 0) {
            pc = args[aBase + 1];
            continue;
          }
          final cw = precompMeta[mBase + 4];
          final ch = precompMeta[mBase + 5];
          final xfIdx = args[aBase + 2];
          final double pa, pd, ptx, pty;
          if (xfIdx < 0) {
            pa = ma;
            pd = md;
            ptx = mtx;
            pty = mty;
          } else {
            final base = flat._ensureWorldMatrix(
              xfIdx,
              frame,
              ma,
              mb,
              mc,
              md,
              mtx,
              mty,
              flatSlab!,
              tmp6,
            );
            final mats = flatSlab.mats;
            pa = mats[base];
            pd = mats[base + 3];
            ptx = mats[base + 4];
            pty = mats[base + 5];
          }
          final x0f = pa >= 0 ? ptx : pa * cw + ptx;
          final x1f = pa >= 0 ? pa * cw + ptx : ptx;
          final y0f = pd >= 0 ? pty : pd * ch + pty;
          final y1f = pd >= 0 ? pd * ch + pty : pty;
          final nx0 = _clampFloor(x0f, cx0, cx1);
          final nx1 = _clampCeil(x1f, cx0, cx1);
          final ny0 = _clampFloor(y0f, cy0, cy1);
          final ny1 = _clampCeil(y1f, cy0, cy1);
          if (nx0 >= nx1 || ny0 >= ny1) {
            pc = args[aBase + 1];
            continue;
          }
          pcFrameStack[pDepth] = curFrame;
          pcAlphaStack[pDepth] = compAlpha;
          final cBase = pDepth * 4;
          pcClipStack[cBase] = cx0;
          pcClipStack[cBase + 1] = cy0;
          pcClipStack[cBase + 2] = cx1;
          pcClipStack[cBase + 3] = cy1;
          cx0 = nx0;
          cy0 = ny0;
          cx1 = nx1;
          cy1 = ny1;
          curFrame =
              (curFrame - precompMeta[mBase + 2]) * precompMeta[mBase + 3];
          compAlpha = nextCompAlpha;
          curAlpha = nextCompAlpha;
          pc++;

        case _opPopPrecomp:
          final pDepth = args[aBase];
          curFrame = pcFrameStack[pDepth];
          compAlpha = pcAlphaStack[pDepth];
          curAlpha = compAlpha;
          final cBase = pDepth * 4;
          cx0 = pcClipStack[cBase];
          cy0 = pcClipStack[cBase + 1];
          cx1 = pcClipStack[cBase + 2];
          cy1 = pcClipStack[cBase + 3];
          pc++;

        case _opLayerComplex:
          final cIdx = args[aBase];
          final pXf = complexParentXf[cIdx];
          if (pXf >= 0) {
            final base = flat._ensureWorldMatrix(
              pXf,
              frame,
              ma,
              mb,
              mc,
              md,
              mtx,
              mty,
              flatSlab!,
              tmp6,
            );
            final mats = flatSlab.mats;
            final savedParentMats = ws._activeParentMats;
            ws._activeParentMats = null;
            try {
              _renderComplexLayerInto(
                complexLayers[cIdx],
                curFrame,
                compAlpha,
                dst,
                nativeDst,
                dstOriginX,
                dstOriginY,
                dstStride,
                cx0,
                cy0,
                cx1,
                cy1,
                mats[base],
                mats[base + 1],
                mats[base + 2],
                mats[base + 3],
                mats[base + 4],
                mats[base + 5],
                clipMask,
                ws,
                depth + 1,
                stableTransform && (flat.xfFlags[pXf] & _xfStaticChain) != 0,
                useNative,
              );
            } finally {
              ws._activeParentMats = savedParentMats;
            }
          } else {
            _renderComplexLayerInto(
              complexLayers[cIdx],
              curFrame,
              compAlpha,
              dst,
              nativeDst,
              dstOriginX,
              dstOriginY,
              dstStride,
              cx0,
              cy0,
              cx1,
              cy1,
              ma,
              mb,
              mc,
              md,
              mtx,
              mty,
              clipMask,
              ws,
              depth,
              stableTransform,
              useNative,
            );
          }
          pc++;

        default:
          pc++;
      }
    }
  }

  try {
    if (flat.hasIntervalIndex) {
      final k = flat.findInterval(frame);
      if (k >= 0) {
        final rStart = flat.intervalRangeOffset[k];
        final rEnd = flat.intervalRangeOffset[k + 1];
        final ranges = flat.activeRanges;
        for (var r = rStart; r < rEnd; r += 2) {
          runRange(ranges[r], ranges[r + 1]);
        }
        return;
      }
    }
    runRange(0, nOps);
  } finally {
    if (useParentCache) ws._popMatSlab();
    if (hasTransforms) ws._popMatSlab();
    ws._activeParentMats = prevMats;
  }
}

void _renderComplexLayerInto(
  _Layer layer,
  double frame,
  int alpha,
  NativePixelBuffer dst,
  NativePixelBuffer? nativeDst,
  int dstOriginX,
  int dstOriginY,
  int dstStride,
  int clipX0,
  int clipY0,
  int clipX1,
  int clipY1,
  double ma,
  double mb,
  double mc,
  double md,
  double mtx,
  double mty,
  RleSpans? clipMask,
  RasterWorkspace ws,
  int depth,
  bool stableTransform,
  bool useNative,
) {
  if (!layer.visible(frame)) return;
  if (ws._tileActive && identical(dst, ws._tileDst)) {
    ws._flushTilesMidFrame();
  }
  final layerAlpha = layer.effectiveAlpha(frame, alpha);
  if (layerAlpha == 0) return;

  final matte = layer.matte;
  final bm = layer.blendMode;
  final isDstOut = layer.matteType == 2 || layer.matteType == 4;
  final matteParentAlpha = layer.usesSetMatte ? 255 : alpha;
  final matteActive =
      matte != null &&
      matte.visible(frame) &&
      matte.effectiveAlpha(frame, matteParentAlpha) > 0;
  if (matte != null && !matteActive && !isDstOut) return;
  if (!matteActive) {
    if (bm == 0) {
      _renderLayerInto(
        layer,
        frame,
        alpha,
        dst,
        dstOriginX,
        dstOriginY,
        dstStride,
        clipX0,
        clipY0,
        clipX1,
        clipY1,
        ma,
        mb,
        mc,
        md,
        mtx,
        mty,
        clipMask,
        ws,
        depth,
        stableTransform,
        useNative,
      );
    } else {
      final bounds = layer.worldBounds(frame);
      if (bounds != null) {
        final bx0 = _clampFloor(
          _transformedMinX(bounds, ma, mc, mtx),
          clipX0,
          clipX1,
          -1,
        );
        final by0 = _clampFloor(
          _transformedMinY(bounds, mb, md, mty),
          clipY0,
          clipY1,
          -1,
        );
        final bx1 = _clampCeil(
          _transformedMaxX(bounds, ma, mc, mtx),
          clipX0,
          clipX1,
          1,
        );
        final by1 = _clampCeil(
          _transformedMaxY(bounds, mb, md, mty),
          clipY0,
          clipY1,
          1,
        );
        final bw = bx1 - bx0;
        final bh = by1 - by0;
        if (bw > 0 && bh > 0) {
          final paint = layer.child == null ? layer.group?.singlePaint : null;
          if (paint != null &&
              (paint.gradient == null ||
                  (nativeDst != null &&
                      isNativeGradientSupported &&
                      !paint.gradient!.hasFocalPoint))) {
            _renderLayerInto(
              layer,
              frame,
              alpha,
              dst,
              dstOriginX,
              dstOriginY,
              dstStride,
              bx0,
              by0,
              bx1,
              by1,
              ma,
              mb,
              mc,
              md,
              mtx,
              mty,
              clipMask,
              ws,
              depth,
              stableTransform,
              useNative,
              bm,
            );
            return;
          }
          final prof = fastlottieProfileEnabled ? ws.profiler : null;
          if (fastlottieProfileEnabled &&
              prof != null &&
              prof.analyzeStructure) {
            prof.complexBlendLayers++;
          }
          final tBlendClear0 =
              fastlottieProfileEnabled && prof != null && prof.measureTiming
              ? prof.nowTicks()
              : 0;
          final layerBufPlane = ws._acquireScratch(depth * 3 + 2, bw * bh);
          if (useNative) {
            simdClearPixels(layerBufPlane, bw * bh);
          } else {
            SwarBlender.clearPixels(layerBufPlane.typedList, bw * bh);
          }
          if (fastlottieProfileEnabled && prof != null && prof.measureTiming) {
            prof.complexCompositeTicks += prof.nowTicks() - tBlendClear0;
          }

          _renderLayerInto(
            layer,
            frame,
            alpha,
            layerBufPlane,
            bx0,
            by0,
            bw,
            bx0,
            by0,
            bx1,
            by1,
            ma,
            mb,
            mc,
            md,
            mtx,
            mty,
            clipMask,
            ws,
            depth + 1,
            stableTransform,
            useNative,
            0,
            true,
            true,
          );

          final tBlendComp0 =
              fastlottieProfileEnabled && prof != null && prof.measureTiming
              ? prof.nowTicks()
              : 0;
          final nativeComposited =
              nativeDst != null &&
              nativeBlendRect(
                nativeDst,
                (by0 - dstOriginY) * dstStride + bx0 - dstOriginX,
                dstStride,
                layerBufPlane,
                bw,
                bh,
                bm,
              );
          if (!nativeComposited) {
            SwarBlender.compositeBlended(
              dst.typedList,
              bx0 - dstOriginX,
              by0 - dstOriginY,
              dstStride,
              layerBufPlane.typedList,
              0,
              0,
              bw,
              bw,
              bh,
              bm,
            );
          }
          if (fastlottieProfileEnabled && prof != null) {
            if (prof.measureTiming) {
              prof.complexCompositeTicks += prof.nowTicks() - tBlendComp0;
            }
            prof._recordRootComposite(
              dst,
              dstOriginX,
              dstOriginY,
              dstStride,
              bx0,
              by0,
              bx1,
              by1,
            );
          }
        }
      }
    }
    return;
  }

  final isLuma = layer.matteType == 3 || layer.matteType == 4;

  // Tight world-to-device pixel box for target layer (+ 1px padding for AA).
  final targetBounds = layer.worldBounds(frame);
  if (targetBounds == null) return;
  final tx0 = _clampFloor(
    _transformedMinX(targetBounds, ma, mc, mtx),
    clipX0,
    clipX1,
    -1,
  );
  final ty0 = _clampFloor(
    _transformedMinY(targetBounds, mb, md, mty),
    clipY0,
    clipY1,
    -1,
  );
  final tx1 = _clampCeil(
    _transformedMaxX(targetBounds, ma, mc, mtx),
    clipX0,
    clipX1,
    1,
  );
  final ty1 = _clampCeil(
    _transformedMaxY(targetBounds, mb, md, mty),
    clipY0,
    clipY1,
    1,
  );
  if (tx0 >= tx1 || ty0 >= ty1) return;

  final matteBounds = matte.worldBounds(frame);
  var mx0 = clipX0, my0 = clipY0, mx1 = clipX0, my1 = clipY0;
  if (matteBounds != null) {
    mx0 = _clampFloor(_transformedMinX(matteBounds, ma, mc, mtx), tx0, tx1, -1);
    my0 = _clampFloor(_transformedMinY(matteBounds, mb, md, mty), ty0, ty1, -1);
    mx1 = _clampCeil(_transformedMaxX(matteBounds, ma, mc, mtx), tx0, tx1, 1);
    my1 = _clampCeil(_transformedMaxY(matteBounds, mb, md, mty), ty0, ty1, 1);
  }
  final overlap = mx0 < mx1 && my0 < my1;
  if (!isDstOut && !overlap) return;
  if (isDstOut && !overlap && bm == 0 && clipMask == null) {
    _renderLayerInto(
      layer,
      frame,
      alpha,
      dst,
      dstOriginX,
      dstOriginY,
      dstStride,
      tx0,
      ty0,
      tx1,
      ty1,
      ma,
      mb,
      mc,
      md,
      mtx,
      mty,
      clipMask,
      ws,
      depth,
      stableTransform,
      useNative,
    );
    return;
  }

  // For dstIn: only rasterize target within overlap bbox!
  final bx0 = isDstOut ? tx0 : mx0;
  final by0 = isDstOut ? ty0 : my0;
  final bx1 = isDstOut ? tx1 : mx1;
  final by1 = isDstOut ? ty1 : my1;
  final bw = bx1 - bx0;
  final bh = by1 - by0;
  final boxPixels = bw * bh;

  final prof = fastlottieProfileEnabled ? ws.profiler : null;
  if (fastlottieProfileEnabled && prof != null && prof.analyzeStructure) {
    prof.complexMatteLayers++;
  }
  final tMatteClear0 =
      fastlottieProfileEnabled && prof != null && prof.measureTiming
      ? prof.nowTicks()
      : 0;
  final layerBufPlane = ws._acquireScratch(depth * 3, boxPixels);
  if (useNative) {
    simdClearPixels(layerBufPlane, boxPixels);
  } else {
    SwarBlender.clearPixels(layerBufPlane.typedList, boxPixels);
  }
  if (fastlottieProfileEnabled && prof != null && prof.measureTiming) {
    prof.complexCompositeTicks += prof.nowTicks() - tMatteClear0;
  }
  _renderLayerInto(
    layer,
    frame,
    alpha,
    layerBufPlane,
    bx0,
    by0,
    bw,
    bx0,
    by0,
    bx1,
    by1,
    ma,
    mb,
    mc,
    md,
    mtx,
    mty,
    null,
    ws,
    depth + 1,
    stableTransform,
    useNative,
    0,
    true,
    true,
  );

  final tMatteClear1 =
      fastlottieProfileEnabled && prof != null && prof.measureTiming
      ? prof.nowTicks()
      : 0;
  final matteBufPlane = ws._acquireScratch(depth * 3 + 1, boxPixels);
  if (useNative) {
    simdClearPixels(matteBufPlane, boxPixels);
  } else {
    SwarBlender.clearPixels(matteBufPlane.typedList, boxPixels);
  }
  if (fastlottieProfileEnabled && prof != null && prof.measureTiming) {
    prof.complexCompositeTicks += prof.nowTicks() - tMatteClear1;
  }
  if (overlap) {
    _renderLayerInto(
      matte,
      frame,
      matteParentAlpha,
      matteBufPlane,
      bx0,
      by0,
      bw,
      mx0,
      my0,
      mx1,
      my1,
      ma,
      mb,
      mc,
      md,
      mtx,
      mty,
      null,
      ws,
      depth + 1,
      stableTransform,
      useNative,
      0,
      true,
      true,
      !isLuma,
    );
  }

  // Composite matte into layerBuf, and blend layerBuf onto dst.
  final tMatteComp0 =
      fastlottieProfileEnabled && prof != null && prof.measureTiming
      ? prof.nowTicks()
      : 0;
  if (clipMask != null) {
    _compositeMatteWithClipMaskDart(
      dst.typedList,
      dstOriginX,
      dstOriginY,
      dstStride,
      layerBufPlane.typedList,
      matteBufPlane.typedList,
      bw,
      bh,
      bx0,
      by0,
      isDstOut,
      isLuma,
      bm,
      clipMask,
    );
  } else if (bm == 0 &&
      useNative &&
      nativeCompositeMatte(
        dst,
        dstOriginX,
        dstOriginY,
        dstStride,
        layerBufPlane,
        matteBufPlane,
        bw,
        bh,
        bx0,
        by0,
        isDstOut,
        isLuma,
      )) {
    if (fastlottieTelemetryEnabled) ws.nativeMatteComposites++;
  } else {
    _compositeMatteDart(
      dst.typedList,
      dstOriginX,
      dstOriginY,
      dstStride,
      layerBufPlane.typedList,
      matteBufPlane.typedList,
      bw,
      bh,
      bx0,
      by0,
      isDstOut,
      isLuma,
      bm,
    );
  }
  if (fastlottieProfileEnabled && prof != null) {
    if (prof.measureTiming) {
      prof.complexCompositeTicks += prof.nowTicks() - tMatteComp0;
    }
    prof._recordRootComposite(
      dst,
      dstOriginX,
      dstOriginY,
      dstStride,
      bx0,
      by0,
      bx1,
      by1,
    );
  }
}

void _compositeMatteWithClipMaskDart(
  Uint32List target,
  int dstOriginX,
  int dstOriginY,
  int dstStride,
  Uint32List layerBuf,
  Uint32List matteBuf,
  int bw,
  int bh,
  int bx0,
  int by0,
  bool isDstOut,
  bool isLuma,
  int bm,
  RleSpans clipMask,
) {
  final bx1 = bx0 + bw;
  final by1 = by0 + bh;
  final data = clipMask.data;
  final count = clipMask.spanCount * 2;
  for (var i = 0; i < count; i += 2) {
    final w0 = data[i];
    final y = w0 >>> 16;
    if (y < by0) continue;
    if (y >= by1) break;
    final w1 = data[i + 1];
    final sx = w0 & 0xFFFF;
    final len = w1 >>> 8;
    final xStart = sx < bx0 ? bx0 : sx;
    final xEnd = sx + len > bx1 ? bx1 : sx + len;
    if (xStart >= xEnd) continue;
    final cov = (w1 & 0xFF) + 1;
    final srcRow = (y - by0) * bw - bx0;
    final dstRow = (y - dstOriginY) * dstStride - dstOriginX;
    for (var x = xStart; x < xEnd; x++) {
      final tPx = layerBuf[srcRow + x];
      if (tPx == 0) continue;
      final mPx = matteBuf[srcRow + x];
      final int factor;
      if (!isLuma) {
        final mAlpha = mPx >>> 24;
        factor = isDstOut ? (255 - mAlpha) : mAlpha;
      } else {
        final r = (mPx >>> 16) & 0xFF;
        final g = (mPx >>> 8) & 0xFF;
        final b = mPx & 0xFF;
        final rawLum = (19595 * r + 38470 * g + 7471 * b + 32768) >>> 16;
        final lum = rawLum > 255 ? 255 : rawLum;
        factor = isDstOut ? (255 - lum) : lum;
      }
      if (factor == 0) continue;
      var masked = factor == 255
          ? tPx
          : SwarBlender.scalePremul255(tPx, factor);
      if (cov != 256) masked = SwarBlender.scalePremul(masked, cov);
      if (masked == 0) continue;
      final d = dstRow + x;
      target[d] = bm == 0
          ? SwarBlender.blendSrcOver(masked, target[d])
          : SwarBlender.blendPixel(masked, target[d], bm);
    }
  }
}

void _compositeMatteDart(
  Uint32List target,
  int dstOriginX,
  int dstOriginY,
  int dstStride,
  Uint32List layerBuf,
  Uint32List matteBuf,
  int bw,
  int bh,
  int bx0,
  int by0,
  bool isDstOut,
  bool isLuma,
  int bm,
) {
  if (bw <= 0 || bh <= 0) return;
  final dstColOffset = bx0 - dstOriginX;
  final firstDst = (by0 - dstOriginY) * dstStride + dstColOffset;
  final lastDstEnd =
      (by0 + bh - 1 - dstOriginY) * dstStride + dstColOffset + bw;
  final srcCount = bw * bh;
  if (firstDst < 0 ||
      lastDstEnd > target.length ||
      srcCount > layerBuf.length ||
      srcCount > matteBuf.length) {
    return;
  }
  if (!isLuma && bm == 0) {
    final canSimd =
        !_isWeb &&
        bw >= 16 &&
        (bw & 3) == 0 &&
        (dstStride & 3) == 0 &&
        (dstColOffset & 3) == 0 &&
        (target.offsetInBytes & 15) == 0 &&
        (layerBuf.offsetInBytes & 15) == 0 &&
        (matteBuf.offsetInBytes & 15) == 0;
    if (!isDstOut) {
      if (canSimd) {
        _compositeMatteAlphaDstInSimdUnchecked(
          target,
          target.buffer.asInt32x4List(
            target.offsetInBytes,
            target.length >>> 2,
          ),
          dstOriginY,
          dstStride,
          dstColOffset,
          layerBuf,
          layerBuf.buffer.asInt32x4List(layerBuf.offsetInBytes, srcCount >>> 2),
          matteBuf,
          matteBuf.buffer.asInt32x4List(matteBuf.offsetInBytes, srcCount >>> 2),
          bw,
          bh,
          by0,
        );
        return;
      }
      _compositeMatteAlphaDstInUnchecked(
        target,
        dstOriginY,
        dstStride,
        dstColOffset,
        layerBuf,
        matteBuf,
        bw,
        bh,
        by0,
      );
      return;
    }
    if (canSimd) {
      _compositeMatteAlphaDstOutSimdUnchecked(
        target,
        target.buffer.asInt32x4List(target.offsetInBytes, target.length >>> 2),
        dstOriginY,
        dstStride,
        dstColOffset,
        layerBuf,
        layerBuf.buffer.asInt32x4List(layerBuf.offsetInBytes, srcCount >>> 2),
        matteBuf,
        matteBuf.buffer.asInt32x4List(matteBuf.offsetInBytes, srcCount >>> 2),
        bw,
        bh,
        by0,
      );
      return;
    }
    _compositeMatteAlphaDstOutUnchecked(
      target,
      dstOriginY,
      dstStride,
      dstColOffset,
      layerBuf,
      matteBuf,
      bw,
      bh,
      by0,
    );
    return;
  }

  for (var row = 0; row < bh; row++) {
    final srcRow = row * bw;
    final dstRow = (by0 + row - dstOriginY) * dstStride + dstColOffset;
    for (var col = 0; col < bw; col++) {
      final tPx = layerBuf[srcRow + col];
      if (tPx == 0) continue;
      final mPx = matteBuf[srcRow + col];
      final int factor;
      if (!isLuma) {
        final mAlpha = mPx >>> 24;
        factor = isDstOut ? (255 - mAlpha) : mAlpha;
      } else {
        // Matte pixels are already premultiplied (r = R_straight * mAlpha / 255),
        // so BT.601 luminance directly on premultiplied RGB equals
        // mAlpha * luma_straight, preserving subpixel anti-aliasing and opacity.
        final r = (mPx >>> 16) & 0xFF;
        final g = (mPx >>> 8) & 0xFF;
        final b = mPx & 0xFF;
        final rawLum = (19595 * r + 38470 * g + 7471 * b + 32768) >>> 16;
        final lum = rawLum > 255 ? 255 : rawLum;
        factor = isDstOut ? (255 - lum) : lum;
      }
      if (factor == 0) continue;
      final masked = factor == 255
          ? tPx
          : SwarBlender.scalePremul255(tPx, factor);
      final i = dstRow + col;
      target[i] = bm == 0
          ? SwarBlender.blendSrcOver(masked, target[i])
          : SwarBlender.blendPixel(masked, target[i], bm);
    }
  }
}

@pragma('vm:unsafe:no-bounds-checks')
@pragma('vm:unsafe:no-interrupts')
void _compositeMatteAlphaDstInSimdUnchecked(
  Uint32List target,
  Int32x4List target4,
  int dstOriginY,
  int dstStride,
  int dstColOffset,
  Uint32List layerBuf,
  Int32x4List layer4,
  Uint32List matteBuf,
  Int32x4List matte4,
  int bw,
  int bh,
  int by0,
) {
  final alphaMask = Int32x4.splat(0xFF000000);
  final bw4 = bw >>> 2;
  final dstStride4 = dstStride >>> 2;
  final dstCol4 = dstColOffset >>> 2;
  for (var row = 0; row < bh; row++) {
    final sRow4 = row * bw4;
    final dRow4 = (by0 + row - dstOriginY) * dstStride4 + dstCol4;
    for (var q = 0; q < bw4; q++) {
      final tv = layer4[sRow4 + q];
      if (!tv.anyTrue) continue;
      final mv = matte4[sRow4 + q];
      final ma = mv & alphaMask;
      if (!ma.anyTrue) continue;
      if (ma.equal(alphaMask).allTrue &&
          (tv & alphaMask).equal(alphaMask).allTrue) {
        target4[dRow4 + q] = tv;
        continue;
      }
      final s = (sRow4 + q) << 2;
      final d = (dRow4 + q) << 2;
      for (var k = 0; k < 4; k++) {
        final t = layerBuf[s + k];
        if (t == 0) continue;
        final m = matteBuf[s + k] >>> 24;
        if (m == 0) continue;
        final masked = m == 255 ? t : SwarBlender.scalePremul255(t, m);
        target[d + k] = SwarBlender.blendSrcOver(masked, target[d + k]);
      }
    }
  }
}

@pragma('vm:unsafe:no-bounds-checks')
@pragma('vm:unsafe:no-interrupts')
void _compositeMatteAlphaDstOutSimdUnchecked(
  Uint32List target,
  Int32x4List target4,
  int dstOriginY,
  int dstStride,
  int dstColOffset,
  Uint32List layerBuf,
  Int32x4List layer4,
  Uint32List matteBuf,
  Int32x4List matte4,
  int bw,
  int bh,
  int by0,
) {
  final alphaMask = Int32x4.splat(0xFF000000);
  final bw4 = bw >>> 2;
  final dstStride4 = dstStride >>> 2;
  final dstCol4 = dstColOffset >>> 2;
  for (var row = 0; row < bh; row++) {
    final sRow4 = row * bw4;
    final dRow4 = (by0 + row - dstOriginY) * dstStride4 + dstCol4;
    for (var q = 0; q < bw4; q++) {
      final tv = layer4[sRow4 + q];
      if (!tv.anyTrue) continue;
      final mv = matte4[sRow4 + q];
      final ma = mv & alphaMask;
      if (ma.equal(alphaMask).allTrue) continue;
      if (!ma.anyTrue && (tv & alphaMask).equal(alphaMask).allTrue) {
        target4[dRow4 + q] = tv;
        continue;
      }
      final s = (sRow4 + q) << 2;
      final d = (dRow4 + q) << 2;
      for (var k = 0; k < 4; k++) {
        final t = layerBuf[s + k];
        if (t == 0) continue;
        final f = 255 - (matteBuf[s + k] >>> 24);
        if (f == 0) continue;
        final masked = f == 255 ? t : SwarBlender.scalePremul255(t, f);
        target[d + k] = SwarBlender.blendSrcOver(masked, target[d + k]);
      }
    }
  }
}

@pragma('vm:unsafe:no-bounds-checks')
@pragma('vm:unsafe:no-interrupts')
void _compositeMatteAlphaDstInUnchecked(
  Uint32List target,
  int dstOriginY,
  int dstStride,
  int dstColOffset,
  Uint32List layerBuf,
  Uint32List matteBuf,
  int bw,
  int bh,
  int by0,
) {
  // Alpha dstIn + normal SrcOver (most common matte path).
  final colEnd4 = bw - 3;
  for (var row = 0; row < bh; row++) {
    final srcRow = row * bw;
    final dstRow = (by0 + row - dstOriginY) * dstStride + dstColOffset;
    var col = 0;
    while (col < colEnd4) {
      final s = srcRow + col;
      final t0 = layerBuf[s];
      final t1 = layerBuf[s + 1];
      final t2 = layerBuf[s + 2];
      final t3 = layerBuf[s + 3];
      if (((t0 | t1) | (t2 | t3)) == 0) {
        col += 4;
        continue;
      }
      final mp0 = matteBuf[s];
      final mp1 = matteBuf[s + 1];
      final mp2 = matteBuf[s + 2];
      final mp3 = matteBuf[s + 3];
      if ((((mp0 | mp1) | (mp2 | mp3)) & 0xFF000000) == 0) {
        col += 4;
        continue;
      }
      final d = dstRow + col;
      if (((mp0 & mp1) & (mp2 & mp3)) >= 0xFF000000) {
        if (((t0 & t1) & (t2 & t3)) >= 0xFF000000) {
          target[d] = t0;
          target[d + 1] = t1;
          target[d + 2] = t2;
          target[d + 3] = t3;
        } else {
          if (t0 != 0) target[d] = SwarBlender.blendSrcOver(t0, target[d]);
          if (t1 != 0) {
            target[d + 1] = SwarBlender.blendSrcOver(t1, target[d + 1]);
          }
          if (t2 != 0) {
            target[d + 2] = SwarBlender.blendSrcOver(t2, target[d + 2]);
          }
          if (t3 != 0) {
            target[d + 3] = SwarBlender.blendSrcOver(t3, target[d + 3]);
          }
        }
        col += 4;
        continue;
      }
      final m0 = mp0 >>> 24;
      if (t0 != 0 && m0 != 0) {
        final masked = m0 == 255 ? t0 : SwarBlender.scalePremul255(t0, m0);
        target[d] = SwarBlender.blendSrcOver(masked, target[d]);
      }
      final m1 = mp1 >>> 24;
      if (t1 != 0 && m1 != 0) {
        final masked = m1 == 255 ? t1 : SwarBlender.scalePremul255(t1, m1);
        target[d + 1] = SwarBlender.blendSrcOver(masked, target[d + 1]);
      }
      final m2 = mp2 >>> 24;
      if (t2 != 0 && m2 != 0) {
        final masked = m2 == 255 ? t2 : SwarBlender.scalePremul255(t2, m2);
        target[d + 2] = SwarBlender.blendSrcOver(masked, target[d + 2]);
      }
      final m3 = mp3 >>> 24;
      if (t3 != 0 && m3 != 0) {
        final masked = m3 == 255 ? t3 : SwarBlender.scalePremul255(t3, m3);
        target[d + 3] = SwarBlender.blendSrcOver(masked, target[d + 3]);
      }
      col += 4;
    }
    while (col < bw) {
      final tPx = layerBuf[srcRow + col];
      if (tPx != 0) {
        final mAlpha = matteBuf[srcRow + col] >>> 24;
        if (mAlpha != 0) {
          final masked = mAlpha == 255
              ? tPx
              : SwarBlender.scalePremul255(tPx, mAlpha);
          final i = dstRow + col;
          target[i] = SwarBlender.blendSrcOver(masked, target[i]);
        }
      }
      col++;
    }
  }
}

@pragma('vm:unsafe:no-bounds-checks')
@pragma('vm:unsafe:no-interrupts')
void _compositeMatteAlphaDstOutUnchecked(
  Uint32List target,
  int dstOriginY,
  int dstStride,
  int dstColOffset,
  Uint32List layerBuf,
  Uint32List matteBuf,
  int bw,
  int bh,
  int by0,
) {
  // Alpha dstOut (inverted) + normal SrcOver.
  final colEnd4 = bw - 3;
  for (var row = 0; row < bh; row++) {
    final srcRow = row * bw;
    final dstRow = (by0 + row - dstOriginY) * dstStride + dstColOffset;
    var col = 0;
    while (col < colEnd4) {
      final s = srcRow + col;
      final t0 = layerBuf[s];
      final t1 = layerBuf[s + 1];
      final t2 = layerBuf[s + 2];
      final t3 = layerBuf[s + 3];
      if (((t0 | t1) | (t2 | t3)) == 0) {
        col += 4;
        continue;
      }
      final mp0 = matteBuf[s];
      final mp1 = matteBuf[s + 1];
      final mp2 = matteBuf[s + 2];
      final mp3 = matteBuf[s + 3];
      if (((mp0 & mp1) & (mp2 & mp3)) >= 0xFF000000) {
        col += 4;
        continue;
      }
      final d = dstRow + col;
      if ((((mp0 | mp1) | (mp2 | mp3)) & 0xFF000000) == 0) {
        if (((t0 & t1) & (t2 & t3)) >= 0xFF000000) {
          target[d] = t0;
          target[d + 1] = t1;
          target[d + 2] = t2;
          target[d + 3] = t3;
        } else {
          if (t0 != 0) target[d] = SwarBlender.blendSrcOver(t0, target[d]);
          if (t1 != 0) {
            target[d + 1] = SwarBlender.blendSrcOver(t1, target[d + 1]);
          }
          if (t2 != 0) {
            target[d + 2] = SwarBlender.blendSrcOver(t2, target[d + 2]);
          }
          if (t3 != 0) {
            target[d + 3] = SwarBlender.blendSrcOver(t3, target[d + 3]);
          }
        }
        col += 4;
        continue;
      }
      final f0 = 255 - (mp0 >>> 24);
      if (t0 != 0 && f0 != 0) {
        final masked = f0 == 255 ? t0 : SwarBlender.scalePremul255(t0, f0);
        target[d] = SwarBlender.blendSrcOver(masked, target[d]);
      }
      final f1 = 255 - (mp1 >>> 24);
      if (t1 != 0 && f1 != 0) {
        final masked = f1 == 255 ? t1 : SwarBlender.scalePremul255(t1, f1);
        target[d + 1] = SwarBlender.blendSrcOver(masked, target[d + 1]);
      }
      final f2 = 255 - (mp2 >>> 24);
      if (t2 != 0 && f2 != 0) {
        final masked = f2 == 255 ? t2 : SwarBlender.scalePremul255(t2, f2);
        target[d + 2] = SwarBlender.blendSrcOver(masked, target[d + 2]);
      }
      final f3 = 255 - (mp3 >>> 24);
      if (t3 != 0 && f3 != 0) {
        final masked = f3 == 255 ? t3 : SwarBlender.scalePremul255(t3, f3);
        target[d + 3] = SwarBlender.blendSrcOver(masked, target[d + 3]);
      }
      col += 4;
    }
    while (col < bw) {
      final tPx = layerBuf[srcRow + col];
      if (tPx != 0) {
        final factor = 255 - (matteBuf[srcRow + col] >>> 24);
        if (factor != 0) {
          final masked = factor == 255
              ? tPx
              : SwarBlender.scalePremul255(tPx, factor);
          final i = dstRow + col;
          target[i] = SwarBlender.blendSrcOver(masked, target[i]);
        }
      }
      col++;
    }
  }
}

double _transformedMinX(Rect r, double ma, double mc, double mtx) =>
    (ma * (ma >= 0 ? r.left : r.right)) +
    (mc * (mc >= 0 ? r.top : r.bottom)) +
    mtx;
double _transformedMaxX(Rect r, double ma, double mc, double mtx) =>
    (ma * (ma >= 0 ? r.right : r.left)) +
    (mc * (mc >= 0 ? r.bottom : r.top)) +
    mtx;
double _transformedMinY(Rect r, double mb, double md, double mty) =>
    (mb * (mb >= 0 ? r.left : r.right)) +
    (md * (md >= 0 ? r.top : r.bottom)) +
    mty;
double _transformedMaxY(Rect r, double mb, double md, double mty) =>
    (mb * (mb >= 0 ? r.right : r.left)) +
    (md * (md >= 0 ? r.bottom : r.top)) +
    mty;

@pragma('vm:prefer-inline')
double _transformedMinX4(Float64List b, double ma, double mc, double mtx) =>
    (ma * (ma >= 0 ? b[0] : b[2])) + (mc * (mc >= 0 ? b[1] : b[3])) + mtx;

@pragma('vm:prefer-inline')
double _transformedMinY4(Float64List b, double mb, double md, double mty) =>
    (mb * (mb >= 0 ? b[0] : b[2])) + (md * (md >= 0 ? b[1] : b[3])) + mty;

@pragma('vm:prefer-inline')
double _transformedMaxX4(Float64List b, double ma, double mc, double mtx) =>
    (ma * (ma >= 0 ? b[2] : b[0])) + (mc * (mc >= 0 ? b[3] : b[1])) + mtx;

@pragma('vm:prefer-inline')
double _transformedMaxY4(Float64List b, double mb, double md, double mty) =>
    (mb * (mb >= 0 ? b[2] : b[0])) + (md * (md >= 0 ? b[3] : b[1])) + mty;

@pragma('vm:prefer-inline')
int _clampFloor(double v, int lo, int hi, [int pad = 0]) {
  if (v.isNaN || v <= lo - pad) return lo;
  if (v >= hi - pad) return hi;
  final f = v.floor() + pad;
  return f < lo ? lo : (f > hi ? hi : f);
}

@pragma('vm:prefer-inline')
int _clampCeil(double v, int lo, int hi, [int pad = 0]) {
  if (v.isNaN || v <= lo - pad) return lo;
  if (v >= hi - pad) return hi;
  final c = v.ceil() + pad;
  return c < lo ? lo : (c > hi ? hi : c);
}

void _composeAffine(
  _Transform t,
  double frame,
  double pa,
  double pb,
  double pc,
  double pd,
  double ptx,
  double pty,
  Float64List out,
) {
  if (t.isSpatialIdentity) {
    out[0] = pa;
    out[1] = pb;
    out[2] = pc;
    out[3] = pd;
    out[4] = ptx;
    out[5] = pty;
    return;
  }
  if (t.isTranslationOnly) {
    t._evalTranslation(frame);
    final dx = t._dx, dy = t._dy;
    out[0] = pa;
    out[1] = pb;
    out[2] = pc;
    out[3] = pd;
    out[4] = ptx + pa * dx + pc * dy;
    out[5] = pty + pb * dx + pd * dy;
    return;
  }
  final m = t.matrix(frame);
  final la = m[0], lb = m[1], lc = m[4], ld = m[5], ltx = m[12], lty = m[13];
  out[0] = pa * la + pc * lb;
  out[1] = pb * la + pd * lb;
  out[2] = pa * lc + pc * ld;
  out[3] = pb * lc + pd * ld;
  out[4] = pa * ltx + pc * lty + ptx;
  out[5] = pb * ltx + pd * lty + pty;
}

int _ensureParentMatrixOffset(
  _Layer p,
  double frame,
  double ra,
  double rb,
  double rc,
  double rd,
  double rtx,
  double rty,
  _MatCacheSlab slab,
  Float64List tmp6,
) {
  final idx = p.index;
  final base = idx * 6;
  if (slab.stamp[idx] == slab.gen) return base;
  final mats = slab.mats;
  final double pa, pb, pc, pd, ptx, pty;
  final grand = p.parent;
  if (grand == null) {
    pa = ra;
    pb = rb;
    pc = rc;
    pd = rd;
    ptx = rtx;
    pty = rty;
  } else {
    final pBase = _ensureParentMatrixOffset(
      grand,
      frame,
      ra,
      rb,
      rc,
      rd,
      rtx,
      rty,
      slab,
      tmp6,
    );
    pa = mats[pBase];
    pb = mats[pBase + 1];
    pc = mats[pBase + 2];
    pd = mats[pBase + 3];
    ptx = mats[pBase + 4];
    pty = mats[pBase + 5];
  }
  _composeAffine(p.transform, frame, pa, pb, pc, pd, ptx, pty, tmp6);
  mats[base] = tmp6[0];
  mats[base + 1] = tmp6[1];
  mats[base + 2] = tmp6[2];
  mats[base + 3] = tmp6[3];
  mats[base + 4] = tmp6[4];
  mats[base + 5] = tmp6[5];
  slab.stamp[idx] = slab.gen;
  return base;
}

void _renderLayerInto(
  _Layer layer,
  double frame,
  int parentAlpha,
  NativePixelBuffer dst,
  int dstOriginX,
  int dstOriginY,
  int dstStride,
  int clipX0,
  int clipY0,
  int clipX1,
  int clipY1,
  double ma,
  double mb,
  double mc,
  double md,
  double mtx,
  double mty,
  RleSpans? clipMask,
  RasterWorkspace ws,
  int depth,
  bool stableTransform, [
  bool useNative = true,
  int blendMode = 0,
  bool applyMaskAlpha = true,
  bool isolated = false,
  bool alphaOnly = false,
  bool rawShadowContent = false,
  bool applyFill = true,
]) {
  if (!layer.visible(frame)) return;
  final nativeDst = useNative ? dst : null;
  final alpha = rawShadowContent ? 255 : layer.layerAlpha(frame, parentAlpha);
  final maskAlpha = applyMaskAlpha ? layer.singleMaskAlpha(frame) : 255;
  if (alpha == 0 || maskAlpha == 0) return;
  final shadow =
      rawShadowContent || alphaOnly && alpha == 255 && maskAlpha == 255
      ? null
      : layer.innerShadow;
  if (shadow != null) {
    final bounds = layer.worldBounds(frame);
    if (bounds == null) return;
    const shadowBoundPad = 65537;
    final left = _clampFloor(
      _transformedMinX(bounds, ma, mc, mtx),
      clipX0 - shadowBoundPad,
      clipX1 + shadowBoundPad,
      -1,
    );
    final top = _clampFloor(
      _transformedMinY(bounds, mb, md, mty),
      clipY0 - shadowBoundPad,
      clipY1 + shadowBoundPad,
      -1,
    );
    final right = _clampCeil(
      _transformedMaxX(bounds, ma, mc, mtx),
      clipX0 - shadowBoundPad,
      clipX1 + shadowBoundPad,
      1,
    );
    final bottom = _clampCeil(
      _transformedMaxY(bounds, mb, md, mty),
      clipY0 - shadowBoundPad,
      clipY1 + shadowBoundPad,
      1,
    );
    final x0 = math.max(left, clipX0), y0 = math.max(top, clipY0);
    final x1 = math.min(right, clipX1), y1 = math.min(bottom, clipY1);
    if (x0 >= x1 || y0 >= y1) return;
    // The style follows the layer transform, but still scales with the
    // composition (including any enclosing precomp). Clamp to the maximum
    // software viewport + 2 so fixed-point shifts cannot wrap dart2js 32-bit
    // bitwise ops or trigger signed int32 overflow UB in native kernels.
    const maxShadowOffset = 65537.0;
    final rawDx = ma * shadow.dx + mc * shadow.dy;
    final rawDy = mb * shadow.dx + md * shadow.dy;
    final dx = rawDx.isFinite
        ? rawDx.clamp(-maxShadowOffset, maxShadowOffset)
        : 0.0;
    final dy = rawDy.isFinite
        ? rawDy.clamp(-maxShadowOffset, maxShadowOffset)
        : 0.0;
    final shiftX = (dx * 256).round();
    final shiftY = (dy * 256).round();
    // dart2js `>>` returns an unsigned uint32 on negative operands; recover the
    // signed 32-bit floor quotient so positive shadow offsets do not wrap to +4e9.
    final stepX = (-shiftX >> 8).toSigned(32);
    final stepY = (-shiftY >> 8).toSigned(32);
    final weightX = -shiftX & 255, weightY = -shiftY & 255;
    // Include alpha just outside the output clip when the shifted sample
    // needs it. Shift negative sample coordinates into non-negative scratch
    // space so 16-bit RleSpans never clip the output window or forge x=0/y=0 edges.
    final reqSx0 = math.min(x0, x0 + stepX);
    final reqSy0 = math.min(y0, y0 + stepY);
    final reqSx1 = math.max(x1, x1 + stepX + (weightX == 0 ? 0 : 1));
    final reqSy1 = math.max(y1, y1 + stepY + (weightY == 0 ? 0 : 1));
    var rawSx0 = math.min(x0, math.max(left, reqSx0));
    var rawSy0 = math.min(y0, math.max(top, reqSy0));
    var rawSx1 = math.max(x1, math.min(right, reqSx1));
    var rawSy1 = math.max(y1, math.min(bottom, reqSy1));
    if (rawSx1 - rawSx0 > 65535) {
      rawSx0 = math.max(rawSx0, x1 - 65535);
      rawSx1 = math.min(rawSx1, rawSx0 + 65535);
    }
    if (rawSy1 - rawSy0 > 65535) {
      rawSy0 = math.max(rawSy0, y1 - 65535);
      rawSy1 = math.min(rawSy1, rawSy0 + 65535);
    }
    if (rawSx0 >= 0 && rawSx1 > 65535) rawSx1 = 65535;
    if (rawSy0 >= 0 && rawSy1 > 65535) rawSy1 = 65535;
    const maxShadowScratchPixels = 16 * 1024 * 1024;
    if ((rawSx1 - rawSx0) * (rawSy1 - rawSy0) > maxShadowScratchPixels) {
      rawSx0 = x0;
      rawSy0 = y0;
      rawSx1 = x1;
      rawSy1 = y1;
    }
    final shiftOffX = rawSx0 < 0 ? -rawSx0 : 0;
    final shiftOffY = rawSy0 < 0 ? -rawSy0 : 0;
    final renderSx0 = rawSx0 + shiftOffX;
    final renderSy0 = rawSy0 + shiftOffY;
    final renderSx1 = rawSx1 + shiftOffX;
    final renderSy1 = rawSy1 + shiftOffY;
    final reuse =
        isolated &&
        clipMask == null &&
        shiftOffX == 0 &&
        shiftOffY == 0 &&
        rawSx0 == x0 &&
        rawSy0 == y0 &&
        rawSx1 == x1 &&
        rawSy1 == y1;
    final w = renderSx1 - renderSx0, h = renderSy1 - renderSy0;
    final plane = reuse ? dst : ws._acquireScratch(depth * 3 + 2, w * h);
    final renderOx = reuse ? dstOriginX : renderSx0;
    final renderOy = reuse ? dstOriginY : renderSy0;
    final srcOx = reuse ? dstOriginX : rawSx0;
    final srcOy = reuse ? dstOriginY : rawSy0;
    final stride = reuse ? dstStride : w;
    if (!reuse) {
      if (ws.preferNative) {
        simdClearPixels(plane, w * h);
      } else {
        SwarBlender.clearPixels(plane.typedList, w * h);
      }
    }
    // Render the unclipped silhouette (clipMask: null) so enclosing parent
    // masks do not carve false inner-shadow borders; apply clipMask once on composite.
    final prevMatsShadow = ws._activeParentMats;
    ws._activeParentMats = null;
    try {
      _renderLayerInto(
        layer,
        frame,
        255,
        plane,
        renderOx,
        renderOy,
        stride,
        renderSx0,
        renderSy0,
        renderSx1,
        renderSy1,
        ma,
        mb,
        mc,
        md,
        mtx + shiftOffX,
        mty + shiftOffY,
        null,
        ws,
        reuse ? depth : depth + 1,
        stableTransform,
        reuse ? useNative : ws.preferNative,
        0,
        false,
        false,
        false,
        true,
      );
    } finally {
      ws._activeParentMats = prevMatsShadow;
    }
    final opacity = SwarBlender.div255(alpha * maskAlpha);
    final skipTint = alphaOnly || (shiftX == 0 && shiftY == 0);
    if (!skipTint &&
        clipMask == null &&
        blendMode == 0 &&
        nativeDst != null &&
        stride == w &&
        srcOx == rawSx0 &&
        srcOy == rawSy0 &&
        (!reuse || opacity == 255) &&
        nativeInnerShadow(
          nativeDst,
          (y0 - dstOriginY) * dstStride + x0 - dstOriginX,
          dstStride,
          plane,
          w,
          h,
          x0 - rawSx0,
          y0 - rawSy0,
          x1 - x0,
          y1 - y0,
          stepX,
          stepY,
          weightX,
          weightY,
          ((255 - shadow.channel(16)) << 16) |
              ((255 - shadow.channel(8)) << 8) |
              (255 - shadow.channel(0)),
          opacity,
        )) {
      return;
    }
    _compositeInnerShadow(
      shadow,
      opacity,
      blendMode,
      plane.typedList,
      srcOx,
      srcOy,
      stride,
      (rawSx0, rawSy0, rawSx1, rawSy1),
      dst.typedList,
      dstOriginX,
      dstOriginY,
      dstStride,
      (x0, y0, x1, y1),
      stepX,
      stepY,
      weightX,
      weightY,
      reuse,
      skipTint,
      clipMask,
    );
    return;
  }
  final fill = applyFill ? layer.fillEffect : null;
  final color = fill?.argb(frame);
  final argb = alphaOnly && color != null && color >>> 24 == 255 ? null : color;
  if (maskAlpha != 255 || argb != null) {
    final opacity = argb == null
        ? maskAlpha
        : SwarBlender.div255((argb >>> 24) * maskAlpha);
    if (opacity == 0) return;
    final bounds = layer.worldBounds(frame);
    if (bounds == null) return;
    final x0 = _clampFloor(
      _transformedMinX(bounds, ma, mc, mtx),
      clipX0,
      clipX1,
      -1,
    );
    final y0 = _clampFloor(
      _transformedMinY(bounds, mb, md, mty),
      clipY0,
      clipY1,
      -1,
    );
    final x1 = _clampCeil(
      _transformedMaxX(bounds, ma, mc, mtx),
      clipX0,
      clipX1,
      1,
    );
    final y1 = _clampCeil(
      _transformedMaxY(bounds, mb, md, mty),
      clipY0,
      clipY1,
      1,
    );
    final w = x1 - x0, h = y1 - y0;
    if (w <= 0 || h <= 0) return;
    final plane = ws._acquireScratch(depth * 3 + 2, w * h);
    if (useNative) {
      simdClearPixels(plane, w * h);
    } else {
      SwarBlender.clearPixels(plane.typedList, w * h);
    }
    _renderLayerInto(
      layer,
      frame,
      parentAlpha,
      plane,
      x0,
      y0,
      w,
      x0,
      y0,
      x1,
      y1,
      ma,
      mb,
      mc,
      md,
      mtx,
      mty,
      clipMask,
      ws,
      depth + 1,
      stableTransform,
      useNative,
      0,
      false,
      false,
      alphaOnly,
      false,
      false,
    );
    final pixels = plane.typedList;
    final target = dst.typedList;
    var row = (y0 - dstOriginY) * dstStride + x0 - dstOriginX;
    for (var y = 0; y < h; y++, row += dstStride) {
      for (var x = 0; x < w; x++) {
        final p = pixels[y * w + x];
        if (p == 0) continue;
        final src = argb == null
            ? SwarBlender.scalePremul255(p, opacity)
            : SwarBlender.scalePremul255(
                0xff000000 | (argb & 0xffffff),
                SwarBlender.div255((p >>> 24) * opacity),
              );
        final i = row + x;
        target[i] = blendMode == 0
            ? SwarBlender.blendSrcOver(src, target[i])
            : SwarBlender.blendPixel(src, target[i], blendMode);
      }
    }
    return;
  }

  // Build parent->child transform chain iteratively into affine matrix.
  var ca = ma, cb = mb, cc = mc, cd = md, ctx = mtx, cty = mty;
  if (layer.hasAnySpatialTransform) {
    final parent = layer.parent;
    final m = ws._stackMatrix(depth);
    if (parent == null) {
      _composeAffine(layer.transform, frame, ca, cb, cc, cd, ctx, cty, m);
    } else if (ws._activeParentMats case final slab?) {
      final pBase = _ensureParentMatrixOffset(
        parent,
        frame,
        ca,
        cb,
        cc,
        cd,
        ctx,
        cty,
        slab,
        m,
      );
      final mats = slab.mats;
      _composeAffine(
        layer.transform,
        frame,
        mats[pBase],
        mats[pBase + 1],
        mats[pBase + 2],
        mats[pBase + 3],
        mats[pBase + 4],
        mats[pBase + 5],
        m,
      );
    } else {
      var chainLen = 1;
      for (_Layer? p = parent; p != null; p = p.parent) {
        chainLen++;
      }
      final chain = ws._layerChain;
      while (chain.length < chainLen) {
        chain.add(null);
      }
      var k = chainLen - 1;
      for (_Layer? p = layer; p != null; p = p.parent) {
        chain[k--] = p;
      }
      for (var i = 0; i < chainLen; i++) {
        _composeAffine(chain[i]!.transform, frame, ca, cb, cc, cd, ctx, cty, m);
        chain[i] = null;
        ca = m[0];
        cb = m[1];
        cc = m[2];
        cd = m[3];
        ctx = m[4];
        cty = m[5];
      }
    }
    ca = m[0];
    cb = m[1];
    cc = m[2];
    cd = m[3];
    ctx = m[4];
    cty = m[5];
  }

  final stable = stableTransform && layer.hasStaticSpatialChain;
  RleSpans? effectiveClipMask = clipMask;
  var effClipX0 = clipX0,
      effClipY0 = clipY0,
      effClipX1 = clipX1,
      effClipY1 = clipY1;
  final masks = layer.masks;
  if (masks != null && layer.hasActiveMasks) {
    // Retain the mask before intersecting any ancestor coverage. An ancestor's
    // animated mask can change even while this transform and clip box are fixed.
    final retainMask =
        ws.retainCoverage && stable && layer.hasStaticMaskCoverage;
    final retained = retainMask
        ? ws._retained(
            layer,
            ca,
            cb,
            cc,
            cd,
            ctx,
            cty,
            clipX0,
            clipY0,
            clipX1,
            clipY1,
          )
        : null;
    RleSpans layerMaskSpans;
    if (retained == null) {
      layerMaskSpans = ws._acquireMaskSpans(depth)..clear();
      _rasterLayerMask(
        masks,
        frame,
        ca,
        cb,
        cc,
        cd,
        ctx,
        cty,
        clipX0,
        clipY0,
        clipX1,
        clipY1,
        layerMaskSpans,
        ws,
        depth,
      );
      if (retainMask) {
        ws._retain(
          layer,
          ca,
          cb,
          cc,
          cd,
          ctx,
          cty,
          clipX0,
          clipY0,
          clipX1,
          clipY1,
          layerMaskSpans,
        );
      }
    } else {
      layerMaskSpans = retained;
    }
    if (layerMaskSpans.spanCount == 0) return;
    if (clipMask != null) {
      final intersected = ws._acquireIntersectMaskSpans(depth);
      RleSpans.intersect(layerMaskSpans, clipMask, intersected);
      if (intersected.spanCount == 0) return;
      effectiveClipMask = intersected;
    } else {
      effectiveClipMask = layerMaskSpans;
    }
    effClipX0 = math.max(effClipX0, effectiveClipMask.minX);
    effClipY0 = math.max(effClipY0, effectiveClipMask.minY);
    effClipX1 = math.min(effClipX1, effectiveClipMask.maxX);
    effClipY1 = math.min(effClipY1, effectiveClipMask.maxY);
    if (effClipX0 >= effClipX1 || effClipY0 >= effClipY1) return;
  }

  final group = layer.group;
  final child = layer.child;
  // Isolate layers carrying complex fractional-opacity masks (multi-mask,
  // subtract, or inverted mask with < 100% opacity) so overlapping paints and
  // precomp children are masked once as a unit, matching Canvas saveLayer(dstIn).
  final isRotatedPrecompOnly =
      group == null && child != null && !(cb.abs() < 1e-9 && cc.abs() < 1e-9);
  final isolateComplexMask =
      !isRotatedPrecompOnly &&
      effectiveClipMask != null &&
      masks != null &&
      layer.hasActiveMasks &&
      layer._hasComplexMaskOpacity(frame);
  final NativePixelBuffer renderDst;
  final int renderOx, renderOy, renderStride, renderBlend;
  final RleSpans? renderClipMask;
  if (isolateComplexMask) {
    final w = effClipX1 - effClipX0;
    final h = effClipY1 - effClipY0;
    renderDst = ws._acquireScratch(depth * 3 + 2, w * h);
    if (useNative) {
      simdClearPixels(renderDst, w * h);
    } else {
      SwarBlender.clearPixels(renderDst.typedList, w * h);
    }
    renderOx = effClipX0;
    renderOy = effClipY0;
    renderStride = w;
    renderBlend = 0;
    renderClipMask = null;
  } else {
    renderDst = dst;
    renderOx = dstOriginX;
    renderOy = dstOriginY;
    renderStride = dstStride;
    renderBlend = blendMode;
    renderClipMask = effectiveClipMask;
  }
  if (group != null) {
    _renderGroupInto(
      group,
      frame,
      alpha,
      renderDst,
      renderOx,
      renderOy,
      renderStride,
      effClipX0,
      effClipY0,
      effClipX1,
      effClipY1,
      ca,
      cb,
      cc,
      cd,
      ctx,
      cty,
      renderClipMask,
      ws,
      depth + 1,
      stable,
      useNative,
      renderBlend,
    );
  }

  if (child != null) {
    final childFrame = layer.childFrame(frame);
    final cw = child.width, ch = child.height;
    // Precomps containing non-normal blend modes must always isolate against a
    // clean transparent backdrop (matching Canvas `_Compiler.draw` and Lottie/AE
    // precomp semantics), regardless of whether the precomp is axis-aligned or
    // rotated.
    final isolateChildBlend = child.hasNonNormalBlend;
    // Axis-aligned clip rect when no rotation/skew (cb == 0 && cc == 0), else precomp scratch.
    if (cb.abs() < 1e-9 && cc.abs() < 1e-9) {
      final childBounds = isolateChildBlend
          ? child.worldBounds(childFrame)
          : child.boundsRect;
      if (childBounds != null) {
        final pad = isolateChildBlend ? 1 : 0;
        final nx0 = _clampFloor(
          _transformedMinX(childBounds, ca, cc, ctx),
          effClipX0,
          effClipX1,
          -pad,
        );
        final nx1 = _clampCeil(
          _transformedMaxX(childBounds, ca, cc, ctx),
          effClipX0,
          effClipX1,
          pad,
        );
        final ny0 = _clampFloor(
          _transformedMinY(childBounds, cb, cd, cty),
          effClipY0,
          effClipY1,
          -pad,
        );
        final ny1 = _clampCeil(
          _transformedMaxY(childBounds, cb, cd, cty),
          effClipY0,
          effClipY1,
          pad,
        );
        if (nx0 < nx1 && ny0 < ny1) {
          if (!isolateChildBlend) {
            _renderCompilerInto(
              child,
              childFrame,
              alpha,
              renderDst,
              renderOx,
              renderOy,
              renderStride,
              nx0,
              ny0,
              nx1,
              ny1,
              ca,
              cb,
              cc,
              cd,
              ctx,
              cty,
              renderClipMask,
              ws,
              depth + 1,
              stable,
              useNative,
            );
          } else {
            final bw = nx1 - nx0, bh = ny1 - ny0;
            final preDepth = isolateComplexMask ? depth + 1 : depth;
            final preBufPlane = ws._acquireScratch(preDepth * 3 + 2, bw * bh);
            if (useNative) {
              simdClearPixels(preBufPlane, bw * bh);
            } else {
              SwarBlender.clearPixels(preBufPlane.typedList, bw * bh);
            }
            _renderCompilerInto(
              child,
              childFrame,
              255,
              preBufPlane,
              nx0,
              ny0,
              bw,
              nx0,
              ny0,
              nx1,
              ny1,
              ca,
              cb,
              cc,
              cd,
              ctx,
              cty,
              null,
              ws,
              preDepth + 1,
              stable,
              useNative,
            );
            if (renderClipMask != null) {
              final preBuf = preBufPlane.typedList;
              final target = renderDst.typedList;
              final count = renderClipMask.spanCount * 2;
              final sdata = renderClipMask.data;
              for (var k = 0; k < count; k += 2) {
                final w0 = sdata[k], w1 = sdata[k + 1];
                final y = w0 >>> 16;
                if (y < ny0 || y >= ny1) continue;
                final x = w0 & 0xFFFF;
                final len = w1 >>> 8;
                final sx0 = x < nx0 ? nx0 : x;
                final sx1 = (x + len) > nx1 ? nx1 : (x + len);
                if (sx0 >= sx1) continue;
                final cov = (w1 & 0xFF) + 1;
                final sRow = (y - ny0) * bw - nx0;
                final dRow = (y - renderOy) * renderStride - renderOx;
                for (var cx = sx0; cx < sx1; cx++) {
                  final p = preBuf[sRow + cx];
                  if (p == 0) continue;
                  var scaled = cov == 256 ? p : SwarBlender.scalePremul(p, cov);
                  if (alpha != 255) {
                    scaled = SwarBlender.scalePremul255(scaled, alpha);
                  }
                  if (scaled == 0) continue;
                  final i = dRow + cx;
                  target[i] = renderBlend == 0
                      ? SwarBlender.blendSrcOver(scaled, target[i])
                      : SwarBlender.blendPixel(scaled, target[i], renderBlend);
                }
              }
            } else if (!useNative ||
                !nativeBlendRectAlpha(
                  renderDst,
                  (ny0 - renderOy) * renderStride + (nx0 - renderOx),
                  renderStride,
                  preBufPlane,
                  bw,
                  bh,
                  renderBlend,
                  alpha,
                )) {
              SwarBlender.compositeBlended(
                renderDst.typedList,
                nx0 - renderOx,
                ny0 - renderOy,
                renderStride,
                preBufPlane.typedList,
                0,
                0,
                bw,
                bw,
                bh,
                renderBlend,
                alpha: alpha,
              );
            }
          }
        }
      }
    } else {
      // Rotated/skewed precomp clip quad via bounded scratch buffer masked by clip quad RLE.
      final childBounds = child.worldBounds(childFrame);
      if (childBounds != null) {
        final rx0 = _clampFloor(
          _transformedMinX(childBounds, ca, cc, ctx),
          effClipX0,
          effClipX1,
          -1,
        );
        final ry0 = _clampFloor(
          _transformedMinY(childBounds, cb, cd, cty),
          effClipY0,
          effClipY1,
          -1,
        );
        final rx1 = _clampCeil(
          _transformedMaxX(childBounds, ca, cc, ctx),
          effClipX0,
          effClipX1,
          1,
        );
        final ry1 = _clampCeil(
          _transformedMaxY(childBounds, cb, cd, cty),
          effClipY0,
          effClipY1,
          1,
        );
        if (rx0 < rx1 && ry0 < ry1) {
          final bw = rx1 - rx0, bh = ry1 - ry0;
          final preDepth = isolateComplexMask ? depth + 1 : depth;
          final preBufPlane = ws._acquireScratch(preDepth * 3 + 2, bw * bh);
          if (useNative) {
            simdClearPixels(preBufPlane, bw * bh);
          } else {
            SwarBlender.clearPixels(preBufPlane.typedList, bw * bh);
          }
          final childAlpha = isolateChildBlend ? 255 : alpha;
          final childCompositeAlpha = isolateChildBlend ? alpha : 255;
          _renderCompilerInto(
            child,
            childFrame,
            childAlpha,
            preBufPlane,
            rx0,
            ry0,
            bw,
            rx0,
            ry0,
            rx1,
            ry1,
            ca,
            cb,
            cc,
            cd,
            ctx,
            cty,
            null,
            ws,
            preDepth + 1,
            stable,
            useNative,
          );
          // Rasterize transformed precomp clip rect into ws._clipSpans.
          ws._polyPath
            ..clear()
            ..beginContour(true)
            ..addVertex(ctx, cty)
            ..addVertex(ca * cw + ctx, cb * cw + cty)
            ..addVertex(ca * cw + cc * ch + ctx, cb * cw + cd * ch + cty)
            ..addVertex(cc * ch + ctx, cd * ch + cty)
            ..endContour();
          ws._rasterize(ws._polyPath, false, ws._clipSpans, rx0, ry0, rx1, ry1);
          var spansToBlend = ws._clipSpans;
          if (renderClipMask != null) {
            RleSpans.intersect(
              ws._clipSpans,
              renderClipMask,
              ws._intersectSpans,
            );
            spansToBlend = ws._intersectSpans;
          }
          final count = spansToBlend.spanCount * 2;
          final sdata = spansToBlend.data;
          final preBuf = preBufPlane.typedList;
          final target = renderDst.typedList;
          for (var k = 0; k < count; k += 2) {
            final w0 = sdata[k], w1 = sdata[k + 1];
            final y = w0 >>> 16,
                x = w0 & 0xFFFF,
                len = w1 >>> 8,
                cov = (w1 & 0xFF) + 1;
            final sRow = (y - ry0) * bw + (x - rx0);
            final dRow = (y - renderOy) * renderStride + (x - renderOx);
            for (var c = 0; c < len; c++) {
              final p = preBuf[sRow + c];
              if (p != 0) {
                var scaled = cov == 256 ? p : SwarBlender.scalePremul(p, cov);
                if (childCompositeAlpha != 255) {
                  scaled = SwarBlender.scalePremul255(
                    scaled,
                    childCompositeAlpha,
                  );
                }
                if (scaled == 0) continue;
                final i = dRow + c;
                target[i] = renderBlend == 0
                    ? SwarBlender.blendSrcOver(scaled, target[i])
                    : SwarBlender.blendPixel(scaled, target[i], renderBlend);
              }
            }
          }
        }
      }
    }
  }

  if (isolateComplexMask) {
    final sdata = effectiveClipMask.data;
    final count = effectiveClipMask.spanCount * 2;
    final srcPx = renderDst.typedList;
    final target = dst.typedList;
    for (var k = 0; k < count; k += 2) {
      final w0 = sdata[k], w1 = sdata[k + 1];
      final y = w0 >>> 16,
          x = w0 & 0xFFFF,
          len = w1 >>> 8,
          cov = (w1 & 0xFF) + 1;
      final sRow = (y - renderOy) * renderStride + (x - renderOx);
      final dRow = (y - dstOriginY) * dstStride + (x - dstOriginX);
      for (var c = 0; c < len; c++) {
        final p = srcPx[sRow + c];
        if (p == 0) continue;
        final scaled = cov == 256 ? p : SwarBlender.scalePremul(p, cov);
        final i = dRow + c;
        target[i] = blendMode == 0
            ? SwarBlender.blendSrcOver(scaled, target[i])
            : SwarBlender.blendPixel(scaled, target[i], blendMode);
      }
    }
  }
}

void _compositeInnerShadow(
  _InnerShadow shadow,
  int opacity,
  int blendMode,
  Uint32List src,
  int sx,
  int sy,
  int srcStride,
  _RasterClip samples,
  Uint32List dst,
  int dx,
  int dy,
  int dstStride,
  _RasterClip output,
  int stepX,
  int stepY,
  int wx,
  int wy,
  bool inPlace,
  bool skipTint, [
  RleSpans? clipMask,
]) {
  final (sx0, sy0, sx1, sy1) = samples;
  final (x0, y0, x1, y1) = output;
  final r = 255 - shadow.channel(16), g = 255 - shadow.channel(8);
  final b = 255 - shadow.channel(0);
  final div255 = SwarBlender.div255;

  int tintPixel(int p, int x, int? i0, int? i1) {
    if (skipTint) return p;
    final xA = x + stepX, xB = xA + 1;
    final validA = xA >= sx0 && xA < sx1;
    final validB = xB >= sx0 && xB < sx1;
    final a00 = i0 != null && validA ? src[i0 + xA] >>> 24 : 0;
    final a01 = i0 != null && validB ? src[i0 + xB] >>> 24 : 0;
    final a10 = i1 != null && validA ? src[i1 + xA] >>> 24 : 0;
    final a11 = i1 != null && validB ? src[i1 + xB] >>> 24 : 0;
    final edge =
        255 -
        (a00 & a01 & a10 & a11 == 255
            ? 255
            : (((a00 * (256 - wx) + a01 * wx) * (256 - wy) +
                      (a10 * (256 - wx) + a11 * wx) * wy +
                      32768) >>>
                  16));
    if (edge == 0) return p;
    return (p & 0xff000000) |
        (div255(((p >>> 16) & 255) * (255 - div255(r * edge))) << 16) |
        (div255(((p >>> 8) & 255) * (255 - div255(g * edge))) << 8) |
        div255((p & 255) * (255 - div255(b * edge)));
  }

  if (clipMask != null) {
    final data = clipMask.data;
    final count = clipMask.spanCount * 2;
    for (var sIdx = 0; sIdx < count; sIdx += 2) {
      final w0 = data[sIdx];
      final y = w0 >>> 16;
      if (y < y0) continue;
      if (y >= y1) break;
      final w1 = data[sIdx + 1];
      final cx = w0 & 0xFFFF;
      final len = w1 >>> 8;
      final xStart = cx < x0 ? x0 : cx;
      final xEnd = cx + len > x1 ? x1 : cx + len;
      if (xStart >= xEnd) continue;
      final cov = (w1 & 0xFF) + 1;
      final row0 = y + stepY;
      final row1 = row0 + 1;
      final i0 = row0 >= sy0 && row0 < sy1
          ? (row0 - sy) * srcStride - sx
          : null;
      final i1 = row1 >= sy0 && row1 < sy1
          ? (row1 - sy) * srcStride - sx
          : null;
      final srcRow = (y - sy) * srcStride - sx;
      final dstRow = (y - dy) * dstStride - dx;
      for (var x = xStart; x < xEnd; x++) {
        var p = src[srcRow + x];
        if (p == 0) continue;
        p = tintPixel(p, x, i0, i1);
        if (opacity != 255) p = SwarBlender.scalePremul255(p, opacity);
        if (cov != 256) p = SwarBlender.scalePremul(p, cov);
        if (p == 0) continue;
        final i = dstRow + x;
        dst[i] = blendMode == 0
            ? SwarBlender.blendSrcOver(p, dst[i])
            : SwarBlender.blendPixel(p, dst[i], blendMode);
      }
    }
    return;
  }

  // An in-place pass needs the original sample alpha. RGB writes preserve it;
  // apply layer opacity only after all samples have been read.
  for (var y = y0; y < y1; y++) {
    final row0 = y + stepY;
    final row1 = row0 + 1;
    final i0 = row0 >= sy0 && row0 < sy1 ? (row0 - sy) * srcStride - sx : null;
    final i1 = row1 >= sy0 && row1 < sy1 ? (row1 - sy) * srcStride - sx : null;
    final srcRow = (y - sy) * srcStride - sx;
    final dstRow = (y - dy) * dstStride - dx;
    for (var x = x0; x < x1; x++) {
      var p = src[srcRow + x];
      if (p == 0) continue;
      p = tintPixel(p, x, i0, i1);
      final i = dstRow + x;
      if (inPlace) {
        dst[i] = p;
      } else {
        if (opacity != 255) p = SwarBlender.scalePremul255(p, opacity);
        dst[i] = blendMode == 0
            ? SwarBlender.blendSrcOver(p, dst[i])
            : SwarBlender.blendPixel(p, dst[i], blendMode);
      }
    }
  }
  if (inPlace && opacity != 255) {
    for (var y = y0; y < y1; y++) {
      final row = (y - dy) * dstStride - dx;
      for (var x = x0; x < x1; x++) {
        dst[row + x] = SwarBlender.scalePremul255(dst[row + x], opacity);
      }
    }
  }
}

void _rasterLayerMask(
  List<_Mask> masks,
  double frame,
  double ca,
  double cb,
  double cc,
  double cd,
  double ctx,
  double cty,
  int x0,
  int y0,
  int x1,
  int y1,
  RleSpans out,
  RasterWorkspace ws,
  int depth,
) {
  final maskPoly = ws._acquireMaskPoly(depth);
  final scaleX = math.sqrt(ca * ca + cb * cb);
  final scaleY = math.sqrt(cc * cc + cd * cd);
  final maxScale = math.max(scaleX, scaleY);
  final localFlatness = maxScale <= 1e-6
      ? 0.25
      : (0.25 / maxScale).clamp(0.005, 1.5);
  final flatnessSq = localFlatness * localFlatness;
  final localPoly = ws._acquireMaskLocalPoly(depth);

  void rasterMask(_Mask mask, RleSpans target) {
    localPoly.clear();
    maskPoly.clear();
    _flattenLeaf(mask.geometry, frame, flatnessSq, localPoly);
    maskPoly.appendTransformed(localPoly, ca, cb, cc, cd, ctx, cty);
    ws._rasterize(maskPoly, false, target, x0, y0, x1, y1);
    final amount = mask.expand?.scalar(frame) ?? 0;
    if (amount == 0 || target.spanCount == 0 && amount < 0) return;
    final band = ws._strokePoly..clear();
    _expandMaskBand(localPoly, amount, localFlatness, band, ws._strokeScratch);
    maskPoly.clear();
    maskPoly.appendTransformed(band, ca, cb, cc, cd, ctx, cty);
    final edge = ws._acquireBooleanSpans(3);
    final original = ws._acquireBooleanSpans(4);
    ws._rasterize(maskPoly, false, edge, x0, y0, x1, y1);
    target.swap(original);
    RleSpans.combine(original, edge, target, amount > 0 ? 2 : 3);
  }

  if (masks.length == 1 && masks.single.clipsToPathAlone) {
    // Single-mask opacity is applied when compositing the rendered layer.
    rasterMask(masks.single, out);
  } else {
    final operand = ws._acquireBooleanSpans(0);
    final previous = ws._acquireBooleanSpans(1);
    final full = ws._acquireBooleanSpans(2);
    var started = false;
    for (final mask in masks) {
      if (mask.mode == 'n') continue;
      final op = switch (mask.mode) {
        's' => 3,
        'i' => 4,
        'f' => 5,
        _ => 2,
      };
      rasterMask(mask, operand);
      final opacity = (_clampPercent(mask.opacity.scalar(frame)) * 2.56)
          .round()
          .clamp(0, 256);
      if (opacity != 256) operand.scaleCoverage(opacity);
      if (mask.inverted || (!started && op == 3)) {
        if (full.spanCount == 0) {
          for (var y = y0; y < y1; y++) {
            full.addSpan(y, x0, x1 - x0, 256);
          }
        }
        if (mask.inverted) {
          operand.swap(previous);
          RleSpans.combine(full, previous, operand, 3);
        }
      }
      if (!started && op != 3) {
        out.swap(operand);
      } else if (!started) {
        RleSpans.combine(full, operand, out, op);
      } else {
        out.swap(previous);
        RleSpans.combine(previous, operand, out, op);
      }
      started = true;
    }
  }
}

void _expandMaskBand(
  PolyPath outline,
  double amount,
  double flatness,
  PolyPath band,
  _StrokeScratch scratch,
) {
  // Filled mask contours are implicitly closed. Add or remove a round band
  // in mask space so nonuniform transforms also scale the expansion.
  for (var i = 0; i < outline.contourCount; i++) {
    outline.contourClosed[i] = 1;
  }
  _expandStroke(outline, amount.abs(), 2, 2, 4, flatness, band, scratch);
}

void _renderGroupInto(
  _Group group,
  double frame,
  int alpha,
  NativePixelBuffer dst,
  int dstOriginX,
  int dstOriginY,
  int dstStride,
  int clipX0,
  int clipY0,
  int clipX1,
  int clipY1,
  double ma,
  double mb,
  double mc,
  double md,
  double mtx,
  double mty,
  RleSpans? clipMask,
  RasterWorkspace ws,
  int depth,
  bool stableTransform, [
  bool useNative = true,
  int blendMode = 0,
]) {
  final transform = group.transform;
  final nextAlpha = transform.isFullyOpaque
      ? alpha
      : (alpha * _clampOpacityPercent(transform.opacity.scalar(frame)) / 100)
            .round()
            .clamp(0, 255);
  if (nextAlpha == 0) return;

  var ga = ma, gb = mb, gc = mc, gd = md, gtx = mtx, gty = mty;
  if (!transform.isSpatialIdentity) {
    final m = ws._stackMatrix(depth);
    _composeAffine(transform, frame, ma, mb, mc, md, mtx, mty, m);
    ga = m[0];
    gb = m[1];
    gc = m[2];
    gd = m[3];
    gtx = m[4];
    gty = m[5];
  }

  final stable = stableTransform && transform.isSpatialStatic;
  final draws = group.softwareDraws;
  for (var i = draws.length - 1; i >= 0; i--) {
    final d = draws[i];
    if (d is _Group) {
      _renderGroupInto(
        d,
        frame,
        nextAlpha,
        dst,
        dstOriginX,
        dstOriginY,
        dstStride,
        clipX0,
        clipY0,
        clipX1,
        clipY1,
        ga,
        gb,
        gc,
        gd,
        gtx,
        gty,
        clipMask,
        ws,
        depth + 1,
        stable,
        useNative,
        blendMode,
      );
    } else if (d is _Style) {
      _renderStyleInto(
        d,
        frame,
        nextAlpha,
        dst,
        dstOriginX,
        dstOriginY,
        dstStride,
        clipX0,
        clipY0,
        clipX1,
        clipY1,
        ga,
        gb,
        gc,
        gd,
        gtx,
        gty,
        clipMask,
        ws,
        stable,
        useNative,
        blendMode,
      );
    }
  }
}

void _renderStyleInto(
  _Style style,
  double frame,
  int alpha,
  NativePixelBuffer dst,
  int dstOriginX,
  int dstOriginY,
  int dstStride,
  int clipX0,
  int clipY0,
  int clipX1,
  int clipY1,
  double ma,
  double mb,
  double mc,
  double md,
  double mtx,
  double mty,
  RleSpans? clipMask,
  RasterWorkspace ws,
  bool stableTransform, [
  bool useNative = true,
  int blendMode = 0,
]) {
  final prof = fastlottieProfileEnabled ? ws.profiler : null;
  if (fastlottieProfileEnabled && prof != null && prof.analyzeStructure) {
    prof.stylesVisited++;
  }
  final a = (alpha * _clampOpacityPercent(style.opacity.scalar(frame)) / 100)
      .round()
      .clamp(0, 255);
  if (a == 0) {
    if (fastlottieProfileEnabled && prof != null && prof.analyzeStructure) {
      prof.stylesCulledOpacity++;
    }
    return;
  }
  final canFuseSolid =
      clipMask == null && style.gradient == null && blendMode == 0;
  final canTileGradient =
      clipMask == null &&
      style.gradient != null &&
      !style.gradient!.hasFocalPoint &&
      blendMode == 0 &&
      isNativeGradientSupported;
  final tileEligible =
      ws._tileActive &&
      (canFuseSolid || canTileGradient) &&
      useNative &&
      !ws.retainLoopCoverage &&
      identical(dst, ws._tileDst) &&
      dstOriginX == 0 &&
      dstOriginY == 0 &&
      clipX0 >= 0 &&
      clipY0 >= 0 &&
      clipX1 <= ws._tileW &&
      clipY1 <= ws._tileH;
  final retainStyle =
      ws.retainCoverage &&
      !tileEligible &&
      stableTransform &&
      style.hasStaticCoverage;
  final retainLoop = ws.retainLoopCoverage && !retainStyle;
  final loopFrameKey = style.hasStaticCoverage ? 0.0 : frame;
  var spans = retainStyle
      ? ws._retained(
          style,
          ma,
          mb,
          mc,
          md,
          mtx,
          mty,
          clipX0,
          clipY0,
          clipX1,
          clipY1,
        )
      : (retainLoop
            ? ws._retainedLoop(
                style,
                loopFrameKey,
                ma,
                mb,
                mc,
                md,
                mtx,
                mty,
                clipX0,
                clipY0,
                clipX1,
                clipY1,
              )
            : null);
  final captureLoop = retainLoop && spans == null && ws._canInsertLoopCoverage;
  final captureAny = retainStyle || captureLoop;
  if (spans == null) {
    if (!style.stroke && style.hasBooleanFill) {
      if (ws._tileActive && identical(dst, ws._tileDst)) {
        ws._flushTilesMidFrame();
      }
      final bounds4 = ws._bounds4;
      if (!style.writeDrawBounds(frame, bounds4, ws._tmpBounds4)) return;
      final bx0 = _clampFloor(
        _transformedMinX4(bounds4, ma, mc, mtx),
        clipX0,
        clipX1,
        -2,
      );
      final by0 = _clampFloor(
        _transformedMinY4(bounds4, mb, md, mty),
        clipY0,
        clipY1,
        -2,
      );
      final bx1 = _clampCeil(
        _transformedMaxX4(bounds4, ma, mc, mtx),
        clipX0,
        clipX1,
        2,
      );
      final by1 = _clampCeil(
        _transformedMaxY4(bounds4, mb, md, mty),
        clipY0,
        clipY1,
        2,
      );
      if (bx0 >= bx1 || by0 >= by1) {
        if (fastlottieProfileEnabled && prof != null && prof.analyzeStructure) {
          prof.stylesCulledBounds++;
        }
        return;
      }
      if (fastlottieProfileEnabled && prof != null && prof.analyzeStructure) {
        prof.pathBooleanFill++;
      }
      spans = ws._spans;
      final tBool0 =
          fastlottieProfileEnabled && prof != null && prof.measureTiming
          ? prof.nowTicks()
          : 0;
      _rasterBooleanSources(
        style.sources,
        0,
        style.sources.length,
        frame,
        (ma, mb, mc, md, mtx, mty),
        (bx0, by0, bx1, by1),
        style.evenOdd,
        spans,
        ws,
        0,
      );
      if (fastlottieProfileEnabled && prof != null && prof.measureTiming) {
        prof.geoPrepTicks += prof.nowTicks() - tBool0;
      }
    } else {
      final useTile = tileEligible && !captureAny;
      if (ws._tileActive && !useTile && identical(dst, ws._tileDst)) {
        ws._flushTilesMidFrame();
      }
      if (canFuseSolid && useNative && !captureAny) {
        final staticLeaf = style.staticFillLeaf;
        if (staticLeaf != null) {
          final bounds4 = ws._bounds4;
          if (!style.writeDrawBounds(frame, bounds4, ws._tmpBounds4)) return;
          final x0 = _clampFloor(
            _transformedMinX4(bounds4, ma, mc, mtx),
            clipX0,
            clipX1,
            -2,
          );
          final y0 = _clampFloor(
            _transformedMinY4(bounds4, mb, md, mty),
            clipY0,
            clipY1,
            -2,
          );
          final x1 = _clampCeil(
            _transformedMaxX4(bounds4, ma, mc, mtx),
            clipX0,
            clipX1,
            2,
          );
          final y1 = _clampCeil(
            _transformedMaxY4(bounds4, mb, md, mty),
            clipY0,
            clipY1,
            2,
          );
          if (x0 >= x1 || y0 >= y1) {
            if (fastlottieProfileEnabled &&
                prof != null &&
                prof.analyzeStructure) {
              prof.stylesCulledBounds++;
            }
            return;
          }
          final tStaticPoly0 =
              fastlottieProfileEnabled && prof != null && prof.measureTiming
              ? prof.nowTicks()
              : 0;
          final cached = ws._staticPolyline(staticLeaf, frame);
          if (fastlottieProfileEnabled && prof != null && prof.measureTiming) {
            prof.geoPrepTicks += prof.nowTicks() - tStaticPoly0;
          }
          if (cached.contourCount == 0) return;
          final color = _stylePremul(style, frame, a);
          final tXformFfi0 =
              fastlottieProfileEnabled && prof != null && prof.measureTiming
              ? prof.nowTicks()
              : 0;
          final okXform = useTile
              ? ws._tilePushPolyXform(
                  cached,
                  ma,
                  mb,
                  mc,
                  md,
                  mtx,
                  mty,
                  style.evenOdd,
                  x0,
                  y0,
                  x1,
                  y1,
                  color,
                )
              : ws._rasterizeSolidTransformed(
                  cached,
                  ma,
                  mb,
                  mc,
                  md,
                  mtx,
                  mty,
                  style.evenOdd,
                  x0,
                  y0,
                  x1,
                  y1,
                  dst,
                  dstOriginX,
                  dstOriginY,
                  dstStride,
                  color,
                );
          if (fastlottieProfileEnabled && prof != null && prof.measureTiming) {
            prof.ffiSolidXformTicks += prof.nowTicks() - tXformFfi0;
          }
          if (okXform) {
            if (fastlottieProfileEnabled && prof != null) {
              if (prof.analyzeStructure) prof.pathStaticXformFused++;
              prof._recordStyleDrawn(
                style,
                frame,
                a,
                ma,
                mb,
                mc,
                md,
                mtx,
                mty,
                dst,
                dstOriginX,
                dstOriginY,
                dstStride,
                x0,
                y0,
                x1,
                y1,
                isOpaqueSolid: (color >>> 24) == 255,
                solidColor: color,
                blendMode: 0,
                hasClipMask: false,
              );
            }
            return;
          }
          if (useTile) ws._flushTilesMidFrame();
        }
      }
      final source = style.dynamicBezierFillLeaf;
      if (source != null &&
          canFuseSolid &&
          useNative &&
          !captureAny &&
          ws.fuseFillTransforms) {
        {
          final pts = source.track.at(frame);
          final count = pts.length ~/ 6;
          if (count >= 1 &&
              count <= 128 &&
              style.writeDrawBounds(frame, ws._bounds4, ws._tmpBounds4)) {
            final bounds4 = ws._bounds4;
            final x0 = _clampFloor(
              _transformedMinX4(bounds4, ma, mc, mtx),
              clipX0,
              clipX1,
              -2,
            );
            final y0 = _clampFloor(
              _transformedMinY4(bounds4, mb, md, mty),
              clipY0,
              clipY1,
              -2,
            );
            final x1 = _clampCeil(
              _transformedMaxX4(bounds4, ma, mc, mtx),
              clipX0,
              clipX1,
              2,
            );
            final y1 = _clampCeil(
              _transformedMaxY4(bounds4, mb, md, mty),
              clipY0,
              clipY1,
              2,
            );
            if (x0 >= x1 || y0 >= y1) {
              if (fastlottieProfileEnabled &&
                  prof != null &&
                  prof.analyzeStructure) {
                prof.stylesCulledBounds++;
              }
              return;
            }
            var closingCurve = source.closed;
            if (source.closures.isNotEmpty) {
              final kf = source.track.keyframes!;
              if (frame <= kf.firstTime) {
                closingCurve = source.closures.first.$1;
              } else if (frame >= kf.lastTime) {
                closingCurve = source.closures.last.$1;
              } else {
                final (startClosed, endClosed) =
                    source.closures[source.track.segmentIndex];
                closingCurve = startClosed && endClosed;
              }
            }
            final color = _stylePremul(style, frame, a);
            final tBezFfi0 =
                fastlottieProfileEnabled && prof != null && prof.measureTiming
                ? prof.nowTicks()
                : 0;
            final okBez = useTile
                ? ws._tilePushBezier(
                    pts,
                    count,
                    closingCurve,
                    ma,
                    mb,
                    mc,
                    md,
                    mtx,
                    mty,
                    0.0625,
                    style.evenOdd,
                    x0,
                    y0,
                    x1,
                    y1,
                    color,
                  )
                : ws._bezierFillSolid(
                    pts,
                    count,
                    closingCurve,
                    ma,
                    mb,
                    mc,
                    md,
                    mtx,
                    mty,
                    0.0625,
                    style.evenOdd,
                    x0,
                    y0,
                    x1,
                    y1,
                    dst,
                    dstOriginX,
                    dstOriginY,
                    dstStride,
                    color,
                  );
            if (fastlottieProfileEnabled &&
                prof != null &&
                prof.measureTiming) {
              prof.ffiBezierSolidTicks += prof.nowTicks() - tBezFfi0;
            }
            if (okBez) {
              if (fastlottieProfileEnabled && prof != null) {
                if (prof.analyzeStructure) prof.pathDynBezierFused++;
                prof._recordStyleDrawn(
                  style,
                  frame,
                  a,
                  ma,
                  mb,
                  mc,
                  md,
                  mtx,
                  mty,
                  dst,
                  dstOriginX,
                  dstOriginY,
                  dstStride,
                  x0,
                  y0,
                  x1,
                  y1,
                  isOpaqueSolid: (color >>> 24) == 255,
                  solidColor: color,
                  blendMode: 0,
                  hasClipMask: false,
                );
              }
              return;
            }
            if (useTile) ws._flushTilesMidFrame();
          }
        }
      }
      if (style.stroke &&
          canFuseSolid &&
          useNative &&
          !captureAny &&
          ws._nativeStroke) {
        final strokeWidth = style.width.scalar(frame);
        if (strokeWidth <= 0) return;
        final localBounds = ws._bounds4;
        if (!style.writeDrawBounds(frame, localBounds, ws._tmpBounds4)) return;
        final x0 = _clampFloor(
          _transformedMinX4(localBounds, ma, mc, mtx),
          clipX0,
          clipX1,
          -2,
        );
        final y0 = _clampFloor(
          _transformedMinY4(localBounds, mb, md, mty),
          clipY0,
          clipY1,
          -2,
        );
        final x1 = _clampCeil(
          _transformedMaxX4(localBounds, ma, mc, mtx),
          clipX0,
          clipX1,
          2,
        );
        final y1 = _clampCeil(
          _transformedMaxY4(localBounds, mb, md, mty),
          clipY0,
          clipY1,
          2,
        );
        if (x0 >= x1 || y0 >= y1) {
          if (fastlottieProfileEnabled &&
              prof != null &&
              prof.analyzeStructure) {
            prof.stylesCulledBounds++;
          }
          return;
        }
        final scaleX = math.sqrt(ma * ma + mb * mb);
        final scaleY = math.sqrt(mc * mc + md * md);
        final maxScale = math.max(scaleX, scaleY);
        final localFlatness = maxScale <= 1e-6
            ? 0.25
            : (0.25 / maxScale).clamp(0.005, 1.5);
        final bezStroke = style.bezierStrokeLeaf;
        if (useTile && bezStroke != null) {
          final pts = bezStroke.track.at(frame);
          final count = pts.length ~/ 6;
          if (count >= 1 && count <= 128) {
            var closingCurve = bezStroke.closed;
            if (bezStroke.closures.isNotEmpty) {
              final kf = bezStroke.track.keyframes!;
              if (frame <= kf.firstTime) {
                closingCurve = bezStroke.closures.first.$1;
              } else if (frame >= kf.lastTime) {
                closingCurve = bezStroke.closures.last.$1;
              } else {
                final (startClosed, endClosed) =
                    bezStroke.closures[bezStroke.track.segmentIndex];
                closingCurve = startClosed && endClosed;
              }
            }
            final color = _stylePremul(style, frame, a);
            final tStrokeFfi0 =
                fastlottieProfileEnabled && prof != null && prof.measureTiming
                ? prof.nowTicks()
                : 0;
            final okBezStroke = ws._tilePushBezierStroke(
              pts,
              count,
              closingCurve,
              strokeWidth * 0.5,
              style.cap,
              style.join,
              style.miter,
              localFlatness,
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
            if (fastlottieProfileEnabled &&
                prof != null &&
                prof.measureTiming) {
              prof.ffiSolidTicks += prof.nowTicks() - tStrokeFfi0;
            }
            if (okBezStroke) {
              if (fastlottieProfileEnabled && prof != null) {
                if (prof.analyzeStructure) prof.pathSolidFused++;
                prof._recordStyleDrawn(
                  style,
                  frame,
                  a,
                  ma,
                  mb,
                  mc,
                  md,
                  mtx,
                  mty,
                  dst,
                  dstOriginX,
                  dstOriginY,
                  dstStride,
                  x0,
                  y0,
                  x1,
                  y1,
                  isOpaqueSolid: (color >>> 24) == 255,
                  solidColor: color,
                  blendMode: 0,
                  hasClipMask: false,
                );
              }
              return;
            }
          }
        }
        final flatnessSq = localFlatness * localFlatness;
        final tStrokePrep0 =
            fastlottieProfileEnabled && prof != null && prof.measureTiming
            ? prof.nowTicks()
            : 0;
        final targetPoly = ws._polyPath..clear();
        for (var i = style.sourceCount - 1; i >= 0; i--) {
          _appendSourceLocal(
            style.sourceAt(i),
            frame,
            1.0,
            0.0,
            0.0,
            1.0,
            0.0,
            0.0,
            flatnessSq,
            targetPoly,
            ws,
          );
        }
        if (fastlottieProfileEnabled && prof != null && prof.measureTiming) {
          final dt = prof.nowTicks() - tStrokePrep0;
          prof.geoFlattenTicks += dt;
          prof.geoPrepTicks += dt;
        }
        if (targetPoly.contourCount == 0) return;
        PolyPath finalLocalPoly = targetPoly;
        final dash = style.dash;
        if (dash != null) {
          final tDash0 =
              fastlottieProfileEnabled && prof != null && prof.measureTiming
              ? prof.nowTicks()
              : 0;
          final dashed = ws._workPolyA..clear();
          _applyDash(targetPoly, dash, frame, dashed, ws._cumLengths);
          if (fastlottieProfileEnabled && prof != null && prof.measureTiming) {
            final dt = prof.nowTicks() - tDash0;
            prof.geoDashTicks += dt;
            prof.geoPrepTicks += dt;
          }
          finalLocalPoly = dashed;
          if (finalLocalPoly.contourCount == 0) return;
        }
        final color = _stylePremul(style, frame, a);
        final tStrokeFfi0 =
            fastlottieProfileEnabled && prof != null && prof.measureTiming
            ? prof.nowTicks()
            : 0;
        final okStroke = useTile
            ? ws._tilePushStroke(
                finalLocalPoly,
                strokeWidth * 0.5,
                style.cap,
                style.join,
                style.miter,
                localFlatness,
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
              )
            : ws._strokeFillSolid(
                finalLocalPoly,
                strokeWidth * 0.5,
                style.cap,
                style.join,
                style.miter,
                localFlatness,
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
                dstOriginX,
                dstOriginY,
                dstStride,
                color,
              );
        if (fastlottieProfileEnabled && prof != null && prof.measureTiming) {
          prof.ffiSolidTicks += prof.nowTicks() - tStrokeFfi0;
        }
        if (okStroke) {
          if (fastlottieProfileEnabled && prof != null) {
            if (prof.analyzeStructure) prof.pathSolidFused++;
            prof._recordStyleDrawn(
              style,
              frame,
              a,
              ma,
              mb,
              mc,
              md,
              mtx,
              mty,
              dst,
              dstOriginX,
              dstOriginY,
              dstStride,
              x0,
              y0,
              x1,
              y1,
              isOpaqueSolid: (color >>> 24) == 255,
              solidColor: color,
              blendMode: 0,
              hasClipMask: false,
            );
          }
          return;
        }
        if (useTile) ws._flushTilesMidFrame();
      }
      final tPrep0 =
          fastlottieProfileEnabled && prof != null && prof.measureTiming
          ? prof.nowTicks()
          : 0;
      final prepared = _prepareStylePolygon(
        style,
        frame,
        clipX0,
        clipY0,
        clipX1,
        clipY1,
        ma,
        mb,
        mc,
        md,
        mtx,
        mty,
        ws,
      );
      if (fastlottieProfileEnabled && prof != null && prof.measureTiming) {
        prof.geoPrepTicks += prof.nowTicks() - tPrep0;
      }
      if (!prepared) {
        return;
      }
      final x0 = ws._clipX0, y0 = ws._clipY0, x1 = ws._clipX1, y1 = ws._clipY1;
      final useEvenOdd = !style.stroke && style.evenOdd;
      if (canTileGradient && useTile) {
        final grad = style.gradient!;
        final det = ma * md - mb * mc;
        if (det.abs() <= 1e-12) return;
        final invDet = 1.0 / det;
        final ia = md * invDet;
        final ib = -mb * invDet;
        final ic = -mc * invDet;
        final id = ma * invDet;
        final itx = (mc * mty - md * mtx) * invDet;
        final ity = (mb * mtx - ma * mty) * invDet;
        final tLut0 =
            fastlottieProfileEnabled && prof != null && prof.measureTiming
            ? prof.nowTicks()
            : 0;
        final lut = _evalGradientLut(grad, frame, ws);
        if (fastlottieProfileEnabled && prof != null && prof.measureTiming) {
          prof.gradLutTicks += prof.nowTicks() - tLut0;
        }
        final s = grad.start.at(frame);
        final e = grad.end.at(frame);
        final tGradTile0 =
            fastlottieProfileEnabled && prof != null && prof.measureTiming
            ? prof.nowTicks()
            : 0;
        final okGrad = ws._tilePushGradient(
          ws._workPolyB,
          useEvenOdd,
          x0,
          y0,
          x1,
          y1,
          lut,
          grad.stops.isStatic,
          a,
          grad.radial,
          ia,
          ib,
          ic,
          id,
          itx,
          ity,
          s[0],
          s[1],
          e[0],
          e[1],
        );
        if (fastlottieProfileEnabled && prof != null && prof.measureTiming) {
          prof.ffiSolidTicks += prof.nowTicks() - tGradTile0;
        }
        if (okGrad) {
          if (fastlottieProfileEnabled && prof != null) {
            if (prof.analyzeStructure) {
              if (grad.radial) {
                prof.pathGradRadial++;
              } else {
                prof.pathGradLinear++;
              }
            }
            prof._recordStyleDrawn(
              style,
              frame,
              a,
              ma,
              mb,
              mc,
              md,
              mtx,
              mty,
              dst,
              dstOriginX,
              dstOriginY,
              dstStride,
              x0,
              y0,
              x1,
              y1,
              isOpaqueSolid: false,
              solidColor: 0,
              blendMode: 0,
              hasClipMask: false,
            );
          }
          return;
        }
        ws._flushTilesMidFrame();
      }
      if (canFuseSolid && useNative) {
        final color = _stylePremul(style, frame, a);
        final tSolidFfi0 =
            fastlottieProfileEnabled && prof != null && prof.measureTiming
            ? prof.nowTicks()
            : 0;
        final okSolid = useTile
            ? ws._tilePushPoly(ws._workPolyB, useEvenOdd, x0, y0, x1, y1, color)
            : ws._rasterizeSolid(
                ws._workPolyB,
                useEvenOdd,
                captureAny ? ws._spans : null,
                x0,
                y0,
                x1,
                y1,
                dst,
                dstOriginX,
                dstOriginY,
                dstStride,
                color,
              );
        if (fastlottieProfileEnabled && prof != null && prof.measureTiming) {
          prof.ffiSolidTicks += prof.nowTicks() - tSolidFfi0;
        }
        if (okSolid) {
          if (fastlottieProfileEnabled && prof != null) {
            if (prof.analyzeStructure) prof.pathSolidFused++;
            prof._recordStyleDrawn(
              style,
              frame,
              a,
              ma,
              mb,
              mc,
              md,
              mtx,
              mty,
              dst,
              dstOriginX,
              dstOriginY,
              dstStride,
              x0,
              y0,
              x1,
              y1,
              isOpaqueSolid: (color >>> 24) == 255,
              solidColor: color,
              blendMode: 0,
              hasClipMask: false,
            );
          }
          if (retainStyle && ws._spans.spanCount > 0) {
            ws._retain(
              style,
              ma,
              mb,
              mc,
              md,
              mtx,
              mty,
              clipX0,
              clipY0,
              clipX1,
              clipY1,
              ws._spans,
            );
          } else if (captureLoop && ws._spans.spanCount > 0) {
            ws._retainLoop(
              style,
              loopFrameKey,
              ma,
              mb,
              mc,
              md,
              mtx,
              mty,
              clipX0,
              clipY0,
              clipX1,
              clipY1,
              ws._spans,
            );
          }
          return;
        }
        if (useTile) ws._flushTilesMidFrame();
      } else if (canFuseSolid && !useNative && !captureAny) {
        final color = _stylePremul(style, frame, a);
        final tDartSolid0 =
            fastlottieProfileEnabled && prof != null && prof.measureTiming
            ? prof.nowTicks()
            : 0;
        final okDartSolid = ws._rasterizeSolidDart(
          ws._workPolyB,
          useEvenOdd,
          x0,
          y0,
          x1,
          y1,
          dst.typedList,
          dstOriginX,
          dstOriginY,
          dstStride,
          color,
        );
        if (fastlottieProfileEnabled && prof != null && prof.measureTiming) {
          prof.dartSolidTicks += prof.nowTicks() - tDartSolid0;
        }
        if (okDartSolid) {
          if (fastlottieProfileEnabled && prof != null) {
            if (prof.analyzeStructure) prof.pathSolidFused++;
            prof._recordStyleDrawn(
              style,
              frame,
              a,
              ma,
              mb,
              mc,
              md,
              mtx,
              mty,
              dst,
              dstOriginX,
              dstOriginY,
              dstStride,
              x0,
              y0,
              x1,
              y1,
              isOpaqueSolid: (color >>> 24) == 255,
              solidColor: color,
              blendMode: 0,
              hasClipMask: false,
            );
          }
          return;
        }
      }
      final tRaster0 =
          fastlottieProfileEnabled && prof != null && prof.measureTiming
          ? prof.nowTicks()
          : 0;
      ws._rasterize(ws._workPolyB, useEvenOdd, ws._spans, x0, y0, x1, y1);
      if (fastlottieProfileEnabled && prof != null && prof.measureTiming) {
        prof.rasterSpansTicks += prof.nowTicks() - tRaster0;
      }
      spans = ws._spans;
    }
    if (retainStyle && spans.spanCount > 0) {
      ws._retain(
        style,
        ma,
        mb,
        mc,
        md,
        mtx,
        mty,
        clipX0,
        clipY0,
        clipX1,
        clipY1,
        spans,
      );
    } else if (captureLoop && spans.spanCount > 0) {
      ws._retainLoop(
        style,
        loopFrameKey,
        ma,
        mb,
        mc,
        md,
        mtx,
        mty,
        clipX0,
        clipY0,
        clipX1,
        clipY1,
        spans,
      );
    }
  }
  if (clipMask != null) {
    final tInter0 =
        fastlottieProfileEnabled && prof != null && prof.measureTiming
        ? prof.nowTicks()
        : 0;
    RleSpans.intersect(spans, clipMask, ws._intersectSpans);
    if (fastlottieProfileEnabled && prof != null && prof.measureTiming) {
      prof.rleIntersectTicks += prof.nowTicks() - tInter0;
    }
    spans = ws._intersectSpans;
  }
  if (spans.spanCount == 0) return;
  if (ws._tileActive && identical(dst, ws._tileDst)) {
    ws._flushTilesMidFrame();
  }

  // Rasterizing or allocating a gradient may grow the Wasm heap. Acquire a
  // fresh view only after that work and use it in allocation-free pixel loops.
  final nativeDst = useNative ? dst : null;
  final grad = style.gradient;
  if (grad == null) {
    final color = _stylePremul(style, frame, a);
    final tBlend0 =
        fastlottieProfileEnabled && prof != null && prof.measureTiming
        ? prof.nowTicks()
        : 0;
    if (blendMode == 0) {
      SwarBlender.fillSolidSpans(
        dst.typedList,
        dstOriginX,
        dstOriginY,
        dstStride,
        spans,
        color,
        nativeDst,
      );
    } else {
      SwarBlender.blendSolidSpans(
        dst.typedList,
        dstOriginX,
        dstOriginY,
        dstStride,
        spans,
        color,
        blendMode,
        nativeDst,
      );
    }
    if (fastlottieProfileEnabled && prof != null) {
      if (prof.measureTiming) {
        prof.solidBlendTicks += prof.nowTicks() - tBlend0;
      }
      if (prof.analyzeStructure) prof.pathSolidSpans++;
      prof._recordStyleDrawn(
        style,
        frame,
        a,
        ma,
        mb,
        mc,
        md,
        mtx,
        mty,
        dst,
        dstOriginX,
        dstOriginY,
        dstStride,
        spans.minX,
        spans.minY,
        spans.maxX,
        spans.maxY,
        isOpaqueSolid: blendMode == 0 && (color >>> 24) == 255,
        solidColor: color,
        blendMode: blendMode,
        hasClipMask: clipMask != null,
      );
    }
  } else {
    final det = ma * md - mb * mc;
    if (det.abs() <= 1e-12) return;
    final invDet = 1.0 / det;
    final ia = md * invDet;
    final ib = -mb * invDet;
    final ic = -mc * invDet;
    final id = ma * invDet;
    final itx = (mc * mty - md * mtx) * invDet;
    final ity = (mb * mtx - ma * mty) * invDet;
    final tLut0 = fastlottieProfileEnabled && prof != null && prof.measureTiming
        ? prof.nowTicks()
        : 0;
    final lut = _evalGradientLut(grad, frame, ws);
    if (fastlottieProfileEnabled && prof != null && prof.measureTiming) {
      prof.gradLutTicks += prof.nowTicks() - tLut0;
    }
    final s = grad.start.at(frame);
    final e = grad.end.at(frame);
    final tGrad0 =
        fastlottieProfileEnabled && prof != null && prof.measureTiming
        ? prof.nowTicks()
        : 0;
    var isFocal = false;
    var handled = false;
    if (grad.hasFocalPoint) {
      final fx = e[0] - s[0], fy = e[1] - s[1];
      final focus = grad.focalOffset(frame, fx, fy);
      if (focus != null) {
        isFocal = true;
        _fillFocalGradientSpans(
          dst.typedList,
          dstOriginX,
          dstOriginY,
          dstStride,
          spans,
          lut.typedList,
          a,
          blendMode,
          (ia, ib, ic, id, itx, ity),
          s[0],
          s[1],
          math.max(.001, _hypot(fx, fy)),
          focus,
        );
        handled = true;
      }
    }
    if (!handled &&
        nativeDst != null &&
        isNativeGradientSupported &&
        nativeGradientSpans(
          nativeDst,
          dstOriginX,
          dstOriginY,
          dstStride,
          spans.buffer,
          spans.spanCount,
          lut,
          a,
          blendMode,
          grad.radial,
          ia,
          ib,
          ic,
          id,
          itx,
          ity,
          s[0],
          s[1],
          e[0],
          e[1],
        )) {
      handled = true;
    }
    if (!handled) {
      if (grad.radial) {
        SwarBlender.fillRadialGradientSpans(
          dst.typedList,
          dstOriginX,
          dstOriginY,
          dstStride,
          spans,
          lut.typedList,
          a,
          ia,
          ib,
          ic,
          id,
          itx,
          ity,
          s[0],
          s[1],
          e[0],
          e[1],
        );
      } else {
        SwarBlender.fillLinearGradientSpans(
          dst.typedList,
          dstOriginX,
          dstOriginY,
          dstStride,
          spans,
          lut.typedList,
          a,
          ia,
          ib,
          ic,
          id,
          itx,
          ity,
          s[0],
          s[1],
          e[0],
          e[1],
        );
      }
    }
    if (fastlottieProfileEnabled && prof != null) {
      if (prof.measureTiming) {
        prof.gradBlendTicks += prof.nowTicks() - tGrad0;
      }
      if (prof.analyzeStructure) {
        if (isFocal) {
          prof.pathGradFocal++;
        } else if (grad.radial) {
          prof.pathGradRadial++;
        } else {
          prof.pathGradLinear++;
        }
      }
      prof._recordStyleDrawn(
        style,
        frame,
        a,
        ma,
        mb,
        mc,
        md,
        mtx,
        mty,
        dst,
        dstOriginX,
        dstOriginY,
        dstStride,
        spans.minX,
        spans.minY,
        spans.maxX,
        spans.maxY,
        isOpaqueSolid: false,
        solidColor: 0,
        blendMode: blendMode,
        hasClipMask: clipMask != null,
      );
    }
  }
}

void _fillFocalGradientSpans(
  Uint32List dst,
  int ox,
  int oy,
  int stride,
  RleSpans spans,
  Uint32List lut,
  int opacity,
  int blendMode,
  _RasterAffine inverse,
  double cx,
  double cy,
  double radius,
  (double, double) focus,
) {
  final (ia, ib, ic, id, itx, ity) = inverse;
  final (fx, fy) = focus;
  final k = 1 - fx * fx - fy * fy;
  if (!(k > 1e-12) || !(radius > 0.0) || !radius.isFinite) return;
  final stepX = ia / radius, stepY = ib / radius;
  final data = spans.data;
  for (var i = 0; i < spans.spanCount * 2; i += 2) {
    final xy = data[i], run = data[i + 1];
    final x = xy & 65535, y = xy >>> 16;
    final cov = (run & 255) + 1;
    var dx = (ia * (x + .5) + ic * (y + .5) + itx - cx) / radius - fx;
    var dy = (ib * (x + .5) + id * (y + .5) + ity - cy) / radius - fy;
    final start = (y - oy) * stride + x - ox;
    final end = start + (run >>> 8);
    for (var p = start; p < end; p++, dx += stepX, dy += stepY) {
      // Solve |focus + (pixel - focus) / t| = 1 for the positive t.
      final dot = dx * fx + dy * fy;
      final disc = dot * dot + k * (dx * dx + dy * dy);
      final root = disc > 0.0 ? math.sqrt(disc) : 0.0;
      final t = (dot + root) / k;
      final idx = !(t > 0.0)
          ? 0
          : (t >= 1.0 ? 1023 : (t * 1023.0 + .5).toInt());
      var color = lut[idx];
      if (opacity != 255) color = SwarBlender.scalePremul255(color, opacity);
      if (cov != 256) color = SwarBlender.scalePremul(color, cov);
      dst[p] = blendMode == 0
          ? SwarBlender.blendSrcOver(color, dst[p])
          : SwarBlender.blendPixel(color, dst[p], blendMode);
    }
  }
}

// Evaluate boolean fills in device-space coverage, so this path can run on
// worker isolates. Coverage multiplication approximates subpixel intersections;
// strokes and trims still need contour geometry.
typedef _RasterAffine = (double, double, double, double, double, double);
typedef _RasterClip = (int, int, int, int);

bool _hasBooleanPath(_PathSource source) => switch (source) {
  _MergePathSource s => s.hasBooleanPath,
  _Group s => s.hasBooleanPath,
  _Shape s => _hasBooleanPath(s.content),
  _ => false,
};

void _rasterBooleanSources(
  List<_PathSource> sources,
  int start,
  int end,
  double frame,
  _RasterAffine matrix,
  _RasterClip clip,
  bool evenOdd,
  RleSpans out,
  RasterWorkspace ws,
  int depth,
) {
  if (end - start == 1 && _hasBooleanPath(sources[start])) {
    _rasterBooleanSource(
      sources[start],
      frame,
      matrix,
      clip,
      evenOdd,
      out,
      ws,
      depth,
    );
    return;
  }
  final (a, b, c, d, tx, ty) = matrix;
  final poly = ws._workPolyB..clear();
  for (var i = start; i < end; i++) {
    final source = sources[i];
    if (!_hasBooleanPath(source)) {
      _appendSourceLocal(source, frame, a, b, c, d, tx, ty, 0.0625, poly, ws);
    }
  }
  if (poly.contourCount == 0) {
    out.clear();
  } else {
    ws._rasterize(poly, evenOdd, out, clip.$1, clip.$2, clip.$3, clip.$4);
  }

  final base = depth * 2;
  RleSpans? operand, previous;
  for (var i = start; i < end; i++) {
    final source = sources[i];
    if (!_hasBooleanPath(source)) continue;
    if (out.spanCount == 0) {
      _rasterBooleanSource(
        source,
        frame,
        matrix,
        clip,
        evenOdd,
        out,
        ws,
        depth + 1,
      );
    } else {
      operand ??= ws._acquireBooleanSpans(base);
      _rasterBooleanSource(
        source,
        frame,
        matrix,
        clip,
        evenOdd,
        operand,
        ws,
        depth + 1,
      );
      previous ??= ws._acquireBooleanSpans(base + 1);
      previous.swap(out);
      RleSpans.combine(previous, operand, out, evenOdd ? 5 : 2);
    }
  }
}

void _rasterBooleanSource(
  _PathSource source,
  double frame,
  _RasterAffine matrix,
  _RasterClip clip,
  bool evenOdd,
  RleSpans out,
  RasterWorkspace ws,
  int depth,
) {
  switch (source) {
    case _Group group:
      final (a, b, c, d, tx, ty) = matrix;
      if (!group.transform.isSpatialIdentity) {
        final m = ws._groupMatrix(depth);
        _composeAffine(group.transform, frame, a, b, c, d, tx, ty, m);
        matrix = (m[0], m[1], m[2], m[3], m[4], m[5]);
      }
      _rasterBooleanSources(
        group.sources,
        0,
        group.sources.length,
        frame,
        matrix,
        clip,
        evenOdd,
        out,
        ws,
        depth + 1,
      );
    case _Shape shape:
      _rasterBooleanSource(
        shape.content,
        frame,
        matrix,
        clip,
        evenOdd,
        out,
        ws,
        depth + 1,
      );
    case _MergePathSource merge:
      final sources = merge.sources;
      if (merge.mode == 1) {
        _rasterBooleanSources(
          sources,
          0,
          sources.length,
          frame,
          matrix,
          clip,
          evenOdd,
          out,
          ws,
          depth + 1,
        );
        return;
      }
      if (sources.isEmpty) {
        out.clear();
        return;
      }
      void rasterOperand(_PathSource operandSrc, RleSpans target) {
        if (_hasBooleanPath(operandSrc)) {
          _rasterBooleanSource(
            operandSrc,
            frame,
            matrix,
            clip,
            false,
            target,
            ws,
            depth + 1,
          );
        } else {
          final (a, b, c, d, tx, ty) = matrix;
          final poly = ws._workPolyB..clear();
          _appendSourceLocal(
            operandSrc,
            frame,
            a,
            b,
            c,
            d,
            tx,
            ty,
            0.0625,
            poly,
            ws,
          );
          ws._rasterize(
            poly,
            false,
            target,
            clip.$1,
            clip.$2,
            clip.$3,
            clip.$4,
          );
        }
      }
      rasterOperand(sources[0], out);
      if (sources.length == 1) {
        if (merge.mode == 3 || merge.mode == 4) out.clear();
        return;
      }
      // Fold left sequentially ((S0 op S1) op S2) with distinct ping-pong
      // buffers so RleSpans.combine never clears its own input.
      final base = depth * 2;
      final lhs = ws._acquireBooleanSpans(base);
      final rhs = ws._acquireBooleanSpans(base + 1);
      for (var i = 1; i < sources.length; i++) {
        if (out.spanCount == 0 && (merge.mode == 3 || merge.mode == 4)) {
          return;
        }
        rasterOperand(sources[i], rhs);
        lhs.swap(out);
        RleSpans.combine(lhs, rhs, out, merge.mode);
      }
    default:
      throw StateError('Expected a boolean path');
  }
}

// Geometry, stroke and trim produce coverage; paint/opacity are applied later.
bool _prepareStylePolygon(
  _Style style,
  double frame,
  int clipX0,
  int clipY0,
  int clipX1,
  int clipY1,
  double ma,
  double mb,
  double mc,
  double md,
  double mtx,
  double mty,
  RasterWorkspace ws,
) {
  double strokeWidth = 0;
  if (style.stroke) {
    strokeWidth = style.width.scalar(frame);
    if (strokeWidth <= 0) return false;
  }

  // Early bounding-box clip culling before Bézier flattening, dash, or stroke expansion.
  final localBounds = ws._bounds4;
  if (!style.writeDrawBounds(frame, localBounds, ws._tmpBounds4)) return false;
  final effClipX0 = _clampFloor(
    _transformedMinX4(localBounds, ma, mc, mtx),
    clipX0,
    clipX1,
    -2,
  );
  final effClipY0 = _clampFloor(
    _transformedMinY4(localBounds, mb, md, mty),
    clipY0,
    clipY1,
    -2,
  );
  final effClipX1 = _clampCeil(
    _transformedMaxX4(localBounds, ma, mc, mtx),
    clipX0,
    clipX1,
    2,
  );
  final effClipY1 = _clampCeil(
    _transformedMaxY4(localBounds, mb, md, mty),
    clipY0,
    clipY1,
    2,
  );
  if (effClipX0 >= effClipX1 || effClipY0 >= effClipY1) {
    if (fastlottieProfileEnabled) {
      final prof = ws.profiler;
      if (prof != null && prof.analyzeStructure) prof.stylesCulledBounds++;
    }
    return false;
  }

  final prof = fastlottieProfileEnabled ? ws.profiler : null;

  // Static leaves can be placed directly in device space, even when their
  // parent animates. Fill has no local-space dash or stroke expansion step.
  final leaf = style.staticFillLeaf;
  if (leaf != null) {
    final cached = ws._staticPolyline(leaf, frame);
    if (cached.contourCount == 0) return false;
    final tXform0 =
        fastlottieProfileEnabled && prof != null && prof.measureTiming
        ? prof.nowTicks()
        : 0;
    (ws._workPolyB..clear()).appendTransformed(
      cached,
      ma,
      mb,
      mc,
      md,
      mtx,
      mty,
    );
    if (fastlottieProfileEnabled && prof != null && prof.measureTiming) {
      prof.geoXformCopyTicks += prof.nowTicks() - tXform0;
    }
    ws._clipX0 = effClipX0;
    ws._clipY0 = effClipY0;
    ws._clipX1 = effClipX1;
    ws._clipY1 = effClipY1;
    return true;
  }

  // Only plain animated Bézier fills qualify: stroke, dash, trim and boolean
  // sources require their existing local-space semantics. Transform control
  // points once, then subdivide directly into the device polygon.
  if (ws.fuseFillTransforms &&
      !style.stroke &&
      style.dash == null &&
      style.sourceCount == 1) {
    var source = style.sourceAt(0);
    while (source is _Shape) {
      source = source.content;
    }
    if (source is _BezierGeometry && !source.isPathStatic) {
      final device = ws._workPolyB..clear();
      final tFlat0 =
          fastlottieProfileEnabled && prof != null && prof.measureTiming
          ? prof.nowTicks()
          : 0;
      _flattenBezier(
        source,
        frame,
        0.0625,
        device,
        transform: (ma, mb, mc, md, mtx, mty),
      );
      if (fastlottieProfileEnabled && prof != null && prof.measureTiming) {
        prof.geoFlattenTicks += prof.nowTicks() - tFlat0;
      }
      if (fastlottieTelemetryEnabled) ws.fusedFillDraws++;
      if (device.contourCount == 0) return false;
      ws._clipX0 = effClipX0;
      ws._clipY0 = effClipY0;
      ws._clipX1 = effClipX1;
      ws._clipY1 = effClipY1;
      return true;
    }
  }

  // Determine screen-aware curve flatness tolerance in local units.
  final scaleX = math.sqrt(ma * ma + mb * mb);
  final scaleY = math.sqrt(mc * mc + md * md);
  final maxScale = math.max(scaleX, scaleY);
  final localFlatness = maxScale <= 1e-6
      ? 0.25
      : (0.25 / maxScale).clamp(0.005, 1.5);
  final flatnessSq = localFlatness * localFlatness;

  // Build local polyline path (or transformed polyline path).
  final targetPoly = ws._polyPath..clear();
  final tFlat1 = fastlottieProfileEnabled && prof != null && prof.measureTiming
      ? prof.nowTicks()
      : 0;
  for (var i = style.sourceCount - 1; i >= 0; i--) {
    _appendSourceLocal(
      style.sourceAt(i),
      frame,
      1.0,
      0.0,
      0.0,
      1.0,
      0.0,
      0.0,
      flatnessSq,
      targetPoly,
      ws,
    );
  }
  if (fastlottieProfileEnabled && prof != null && prof.measureTiming) {
    prof.geoFlattenTicks += prof.nowTicks() - tFlat1;
  }
  if (targetPoly.contourCount == 0) return false;

  PolyPath finalLocalPoly = targetPoly;
  final dash = style.dash;
  if (dash != null) {
    final dashed = ws._workPolyA..clear();
    final tDash0 =
        fastlottieProfileEnabled && prof != null && prof.measureTiming
        ? prof.nowTicks()
        : 0;
    _applyDash(targetPoly, dash, frame, dashed, ws._cumLengths);
    if (fastlottieProfileEnabled && prof != null && prof.measureTiming) {
      prof.geoDashTicks += prof.nowTicks() - tDash0;
    }
    finalLocalPoly = dashed;
    if (finalLocalPoly.contourCount == 0) return false;
  }

  if (style.stroke) {
    final expanded = ws._strokePoly..clear();
    final tStroke0 =
        fastlottieProfileEnabled && prof != null && prof.measureTiming
        ? prof.nowTicks()
        : 0;
    _expandStroke(
      finalLocalPoly,
      strokeWidth * 0.5,
      style.cap,
      style.join,
      style.miter,
      localFlatness,
      expanded,
      ws._strokeScratch,
    );
    if (fastlottieProfileEnabled && prof != null && prof.measureTiming) {
      prof.geoStrokeTicks += prof.nowTicks() - tStroke0;
    }
    finalLocalPoly = expanded;
    if (finalLocalPoly.contourCount == 0) return false;
  }

  // Transform final local contour to device pixel coordinates and rasterize.
  final devicePoly = ws._workPolyB..clear();
  final tXform1 = fastlottieProfileEnabled && prof != null && prof.measureTiming
      ? prof.nowTicks()
      : 0;
  devicePoly.appendTransformed(finalLocalPoly, ma, mb, mc, md, mtx, mty);
  if (fastlottieProfileEnabled && prof != null && prof.measureTiming) {
    prof.geoXformCopyTicks += prof.nowTicks() - tXform1;
  }

  ws._clipX0 = effClipX0;
  ws._clipY0 = effClipY0;
  ws._clipX1 = effClipX1;
  ws._clipY1 = effClipY1;
  return true;
}

int _stylePremul(_Style style, double frame, int alpha) {
  final c = style.color.at(frame);
  return SwarBlender.premulBgra(
    alpha,
    _clampUnitByte(c[0]),
    _clampUnitByte(c[1]),
    _clampUnitByte(c[2]),
  );
}

NativePixelBuffer _evalGradientLut(
  _GradientSpec grad,
  double frame,
  RasterWorkspace ws,
) {
  // The LUT is sampled in normalized gradient space. Moving either endpoint
  // changes which index a pixel reads, not the contents of the table.
  if (grad.stops.isStatic) {
    final cached = ws._staticGradientLuts[grad];
    if (cached != null) return cached.value;
    if (ws._staticGradientLuts.length >= RasterWorkspace.maxStaticLuts) {
      if (ws._tileActive) ws._flushTilesMidFrame();
      ws._invalidateTileTemporal();
      final oldest = ws._staticGradientLuts.keys.first;
      ws._staticGradientLuts.remove(oldest)!.value.dispose();
    }
    final lut = NativePixelBuffer(1024);
    ws._staticGradientLuts[grad] = _SceneCacheEntry(ws._renderingScene!, lut);
    _fillGradientLutFromValues(grad, grad.stops.at(frame), lut.typedList);
    return lut;
  }
  final values = grad.stops.at(frame);
  final cachedDyn = ws._getDynamicGradientLut(grad.count, values);
  if (cachedDyn != null) return cachedDyn;
  final lut = ws._putDynamicGradientLut(grad.count, values);
  _fillGradientLutFromValues(grad, values, lut.typedList);
  return lut;
}

void _fillGradientLutFromValues(
  _GradientSpec grad,
  Float32List values,
  Uint32List lut,
) {
  final count = grad.count;
  final rgb = grad._rgb;
  final colorOffsets = grad._colorOffsets;
  for (var i = 0; i < count; i++) {
    final base = 4 * i;
    final outBase = 3 * i;
    rgb[outBase] = Track.linearToSrgb(values[base + 1]);
    rgb[outBase + 1] = Track.linearToSrgb(values[base + 2]);
    rgb[outBase + 2] = Track.linearToSrgb(values[base + 3]);
    final v = values[base];
    final clamped = v <= 0.0 ? 0.0 : (v >= 1.0 ? 1.0 : v);
    colorOffsets[i] = i > 0 && clamped < colorOffsets[i - 1]
        ? colorOffsets[i - 1]
        : clamped;
  }

  const inv1023 = 1.0 / 1023.0;
  final alphaCount = grad._alphaCount;

  if (alphaCount == 0) {
    // Fast path: opaque gradient (no alpha stops) — no premultiply or alpha search.
    var left = 0;
    var segPrev = -1;
    var segRight = -1;
    var pL = 0.0;
    var invSpan = 0.0;
    var r0 = 0.0, g0 = 0.0, b0 = 0.0;
    var dr = 0.0, dg = 0.0, db = 0.0;
    for (var k = 0; k < 1024; k++) {
      final p = k * inv1023;
      while (left < count - 1 && colorOffsets[left + 1] <= p) {
        left++;
      }
      final prev = left == 0 ? 0 : (p < colorOffsets[left] ? left - 1 : left);
      final right = prev + 1 < count ? prev + 1 : count - 1;
      if (prev != segPrev || right != segRight) {
        segPrev = prev;
        segRight = right;
        pL = colorOffsets[prev];
        final span = colorOffsets[right] - pL;
        invSpan = span <= 1e-12 ? 0.0 : 1.0 / span;
        final l3 = prev * 3;
        final r3 = right * 3;
        r0 = rgb[l3];
        g0 = rgb[l3 + 1];
        b0 = rgb[l3 + 2];
        dr = rgb[r3] - r0;
        dg = rgb[r3 + 1] - g0;
        db = rgb[r3 + 2] - b0;
      }
      final rawT = invSpan == 0.0 ? 0.0 : (p - pL) * invSpan;
      final t = rawT <= 0.0 ? 0.0 : (rawT >= 1.0 ? 1.0 : rawT);
      final rf = r0 + dr * t;
      final gf = g0 + dg * t;
      final bf = b0 + db * t;
      final ri = rf <= 0.0 ? 0 : (rf >= 1.0 ? 255 : (rf * 255.0 + 0.5).toInt());
      final gi = gf <= 0.0 ? 0 : (gf >= 1.0 ? 255 : (gf * 255.0 + 0.5).toInt());
      final bi = bf <= 0.0 ? 0 : (bf >= 1.0 ? 255 : (bf * 255.0 + 0.5).toInt());
      lut[k] = 0xFF000000 | (ri << 16) | (gi << 8) | bi;
    }
    return;
  }

  // General path with alpha stops: monotonic two-pointer cursor for alpha too.
  final alphaFirst = count * 4;
  final alphaEnd = values.length;
  var aIdx = alphaFirst + 2;
  var left = 0;
  var segPrev = -1;
  var segRight = -1;
  var pL = 0.0;
  var invSpan = 0.0;
  var r0 = 0.0, g0 = 0.0, b0 = 0.0;
  var dr = 0.0, dg = 0.0, db = 0.0;
  for (var k = 0; k < 1024; k++) {
    final p = k * inv1023;
    while (left < count - 1 && colorOffsets[left + 1] <= p) {
      left++;
    }
    final prev = left == 0 ? 0 : (p < colorOffsets[left] ? left - 1 : left);
    final right = prev + 1 < count ? prev + 1 : count - 1;
    if (prev != segPrev || right != segRight) {
      segPrev = prev;
      segRight = right;
      pL = colorOffsets[prev];
      final span = colorOffsets[right] - pL;
      invSpan = span <= 1e-12 ? 0.0 : 1.0 / span;
      final l3 = prev * 3;
      final r3 = right * 3;
      r0 = rgb[l3];
      g0 = rgb[l3 + 1];
      b0 = rgb[l3 + 2];
      dr = rgb[r3] - r0;
      dg = rgb[r3 + 1] - g0;
      db = rgb[r3 + 2] - b0;
    }
    final rawT = invSpan == 0.0 ? 0.0 : (p - pL) * invSpan;
    final t = rawT <= 0.0 ? 0.0 : (rawT >= 1.0 ? 1.0 : rawT);
    final rf = r0 + dr * t;
    final gf = g0 + dg * t;
    final bf = b0 + db * t;

    final double af;
    if (p <= values[alphaFirst]) {
      af = values[alphaFirst + 1];
    } else {
      while (aIdx < alphaEnd && values[aIdx] < p) {
        aIdx += 2;
      }
      if (aIdx >= alphaEnd) {
        af = values[alphaEnd - 1];
      } else {
        final aSpan = values[aIdx] - values[aIdx - 2];
        final at = aSpan == 0.0 ? 0.0 : (p - values[aIdx - 2]) / aSpan;
        af = values[aIdx - 1] + (values[aIdx + 1] - values[aIdx - 1]) * at;
      }
    }
    final ai = af <= 0.0 ? 0 : (af >= 1.0 ? 255 : (af * 255.0 + 0.5).toInt());
    final ri = rf <= 0.0 ? 0 : (rf >= 1.0 ? 255 : (rf * 255.0 + 0.5).toInt());
    final gi = gf <= 0.0 ? 0 : (gf >= 1.0 ? 255 : (gf * 255.0 + 0.5).toInt());
    final bi = bf <= 0.0 ? 0 : (bf >= 1.0 ? 255 : (bf * 255.0 + 0.5).toInt());
    lut[k] = SwarBlender.premulBgra(ai, ri, gi, bi);
  }
}
