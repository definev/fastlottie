part of '../raster/raster_core.dart';

// Flat transform node flags.
const int _xfStatic = 1;
const int _xfStaticChain = 2;
const int _xfTransOnly = 4;

// Flat draw command opcodes.
const int _opLayerSimple = 0;
const int _opGroupOpacity = 1;
const int _opGroupOpacityPop = 2;
const int _opDrawStyle = 3;
const int _opLayerComplex = 4;
const int _opPushPrecomp = 5;
const int _opPopPrecomp = 6;

// _opLayerSimple arg3 flags.
const int _layerFlagDynamicOpacity = 1;

// _opDrawStyle arg3 flags.
const int _styleFlagStableTransform = 1;

// Stride for precompMeta Float64List: [ip, op, offset, invStretch, clipW, clipH]
const int _precompMetaStride = 6;

// Maximum nested precomp inlining depth.
const int _maxInlinePrecompDepth = 16;

/// Compiled flat representation of a [_Compiler] scene graph.
///
/// Built lazily (or during warm fork) from the compiled AST without mutating
/// the AST or affecting `contentKey`. Eliminates recursive `_Group` traversal,
/// skips permanently non-drawable layers (`hidden`, `null`, `isMatteSource`),
/// folds static transforms & opacities across `Layer -> Group -> SubGroup`,
/// inlines eligible axis-aligned precompositions, indexes timeline visibility
/// intervals for large staggered scenes, and evaluates parented transforms
/// topologically into a flat slab.
final class _FlatScene {
  _FlatScene({
    required this.transformCount,
    required this.parentIdx,
    required this.xfFlags,
    required this.xfFrameMapIdx,
    required this.bakedLocal,
    required this.xfTransforms,
    required this.frameMaps,
    required this.opCount,
    required this.opcodes,
    required this.args,
    required this.layerIp,
    required this.layerOp,
    required this.layerOpacityTracks,
    required this.groupOpacityTracks,
    required this.precompMeta,
    required this.precompOpacityTracks,
    required this.styles,
    required this.complexLayers,
    required this.complexOwners,
    required this.complexParentXf,
    required this.hasComplexLayers,
    required this.intervalTimes,
    required this.intervalRangeOffset,
    required this.activeRanges,
  });

  // --- Topo-sorted Transform Table (parentIdx[i] < i, -1 = root) ---
  final int transformCount;
  final Int32List parentIdx;
  final Uint8List xfFlags;
  final Uint16List xfFrameMapIdx; // 0 = root frame, >0 = index into frameMaps
  final Float64List bakedLocal; // 6 doubles per transform (a, b, c, d, tx, ty)
  final List<_Transform?> xfTransforms; // null when _xfStatic
  final Float64List frameMaps; // stride 2: [invStretch, bias] (index 0 = 1, 0)

  // --- Flat Draw Command Stream (painter's order: back-to-front) ---
  final int opCount;
  final Uint8List opcodes;
  final Int32List args; // stride 4 per op: [arg0, arg1, arg2, arg3]

  // --- Simple Layer Metadata (SoA) ---
  final Float64List layerIp;
  final Float64List layerOp;
  final List<Track?> layerOpacityTracks;

  // --- Dynamic Group Opacity Tracks ---
  final List<Track> groupOpacityTracks;

  // --- Inlined Precomp Metadata ---
  final Float64List precompMeta; // stride 6: [ip, op, offset, invStretch, w, h]
  final List<Track?> precompOpacityTracks;

  // --- Referenced Leaf Styles & Complex Layers ---
  final List<_Style> styles;
  final List<_Layer> complexLayers;
  final List<_Compiler> complexOwners;
  final Int32List complexParentXf;
  final bool hasComplexLayers;

  // --- Optional Timeline Visibility Interval Index (empty if disabled) ---
  final Float64List intervalTimes; // K + 1 sorted boundaries
  final Int32List
  intervalRangeOffset; // K + 1 offsets into activeRanges (in pairs * 2)
  final Int32List activeRanges; // pairs of [pcStart, pcEnd]
  int _intervalCursor = 0;

  bool get hasIntervalIndex => intervalTimes.length >= 3;

  /// Returns interval index `k` such that `intervalTimes[k] <= frame < intervalTimes[k+1]`,
  /// or `-1` if `frame` is outside `[intervalTimes.first, intervalTimes.last)`.
  int findInterval(double frame) {
    final times = intervalTimes;
    final lastIdx = times.length - 1;
    if (frame < times[0] || frame >= times[lastIdx]) return -1;
    final c = _intervalCursor;
    if (c < lastIdx && frame >= times[c] && frame < times[c + 1]) {
      return c;
    }
    if (c + 1 < lastIdx && frame >= times[c + 1] && frame < times[c + 2]) {
      return _intervalCursor = c + 1;
    }
    var lo = 0;
    var hi = lastIdx - 1;
    while (lo <= hi) {
      final mid = (lo + hi) >>> 1;
      if (frame < times[mid]) {
        hi = mid - 1;
      } else if (frame >= times[mid + 1]) {
        lo = mid + 1;
      } else {
        return _intervalCursor = mid;
      }
    }
    return -1;
  }

  // --- Lazy Tier C (Canvas) per-scene scratch state ---
  Float64List? _canvasWorldMats;
  Int32List? _canvasStamp;
  int _canvasGen = 0;
  Float64List? _canvasM16;
  Int32List? _canvasAlphaStack;
  Float64List? _canvasPrecompFrameStack;
  Int32List? _canvasPrecompAlphaStack;

  static _FlatScene compile(_Compiler rootComp) {
    final parentIdxList = <int>[];
    final xfFlagsList = <int>[];
    final xfFrameMapIdxList = <int>[];
    final bakedLocalList = <double>[];
    final xfTransformsList = <_Transform?>[];
    // frameMaps[0] = (1.0, 0.0) for root composition frame.
    final frameMapsList = <double>[1.0, 0.0];

    int addFrameMap(double invStretch, double bias) {
      if ((invStretch - 1.0).abs() < 1e-12 && bias.abs() < 1e-12) return 0;
      final idx = frameMapsList.length ~/ 2;
      if (idx >= 65535) return -1;
      frameMapsList
        ..add(invStretch)
        ..add(bias);
      return idx;
    }

    int addStaticBaked(
      int parent,
      bool staticChain,
      double a,
      double b,
      double c,
      double d,
      double tx,
      double ty,
    ) {
      final isIdent =
          (a - 1.0).abs() < 1e-12 &&
          b.abs() < 1e-12 &&
          c.abs() < 1e-12 &&
          (d - 1.0).abs() < 1e-12 &&
          tx.abs() < 1e-12 &&
          ty.abs() < 1e-12;
      if (isIdent) return parent;
      final isTransOnly =
          (a - 1.0).abs() < 1e-12 &&
          b.abs() < 1e-12 &&
          c.abs() < 1e-12 &&
          (d - 1.0).abs() < 1e-12;
      final idx = parentIdxList.length;
      parentIdxList.add(parent);
      var f = _xfStatic;
      if (staticChain) f |= _xfStaticChain;
      if (isTransOnly) f |= _xfTransOnly;
      xfFlagsList.add(f);
      xfFrameMapIdxList.add(0);
      bakedLocalList
        ..add(a)
        ..add(b)
        ..add(c)
        ..add(d)
        ..add(tx)
        ..add(ty);
      xfTransformsList.add(null);
      return idx;
    }

    int addDynamicTransform(int parent, _Transform t, int frameMapIdx) {
      final idx = parentIdxList.length;
      parentIdxList.add(parent);
      xfFlagsList.add(t.isTranslationOnly ? _xfTransOnly : 0);
      xfFrameMapIdxList.add(frameMapIdx);
      bakedLocalList
        ..add(1.0)
        ..add(0.0)
        ..add(0.0)
        ..add(1.0)
        ..add(0.0)
        ..add(0.0);
      xfTransformsList.add(t);
      return idx;
    }

    final tmp6 = Float64List(6);
    void evalStaticLocal(_Transform t, Float64List out) {
      _composeAffine(t, 0.0, 1.0, 0.0, 0.0, 1.0, 0.0, 0.0, out);
    }

    final opcodesList = <int>[];
    final argsList = <int>[];
    final layerIpList = <double>[];
    final layerOpList = <double>[];
    final layerOpacityTracksList = <Track?>[];
    final groupOpacityTracksList = <Track>[];
    final precompMetaList = <double>[];
    final precompOpacityTracksList = <Track?>[];
    final stylesList = <_Style>[];
    final complexLayersList = <_Layer>[];
    final complexOwnersList = <_Compiler>[];
    final complexParentXfList = <int>[];

    // Top-level blocks for Timeline Visibility Interval Index.
    final topIp = <double>[];
    final topOp = <double>[];
    final topPcStart = <int>[];
    final topPcEnd = <int>[];

    int emitOp(int op, int a0, int a1, int a2, int a3) {
      final pc = opcodesList.length;
      opcodesList.add(op);
      argsList
        ..add(a0)
        ..add(a1)
        ..add(a2)
        ..add(a3);
      return pc;
    }

    void patchArg1(int pc, int val) {
      argsList[pc * 4 + 1] = val;
    }

    void emitCompiler(
      _Compiler comp,
      int compBaseXf,
      bool compStableChain,
      int frameMapIdx,
      double mapInvStretch,
      double mapBias,
      int precompDepth,
      bool recordTopLevel,
    ) {
      final layerToXf = Map<_Layer, int>.identity();

      int ensureLayerTransform(_Layer layer) {
        final cached = layerToXf[layer];
        if (cached != null) return cached;

        if (!layer.hasAnySpatialTransform) {
          return layerToXf[layer] = compBaseXf;
        }

        final baseIsStaticChain =
            compBaseXf == -1 || (xfFlagsList[compBaseXf] & _xfStaticChain) != 0;

        if (layer.hasStaticSpatialChain && baseIsStaticChain) {
          final chain = <_Layer>[];
          for (_Layer? p = layer; p != null; p = p.parent) {
            chain.add(p);
          }
          var a = 1.0, b = 0.0, c = 0.0, d = 1.0, tx = 0.0, ty = 0.0;
          if (compBaseXf != -1) {
            final pb = compBaseXf * 6;
            a = bakedLocalList[pb];
            b = bakedLocalList[pb + 1];
            c = bakedLocalList[pb + 2];
            d = bakedLocalList[pb + 3];
            tx = bakedLocalList[pb + 4];
            ty = bakedLocalList[pb + 5];
          }
          for (var i = chain.length - 1; i >= 0; i--) {
            final t = chain[i].transform;
            if (!t.isSpatialIdentity) {
              _composeAffine(t, 0.0, a, b, c, d, tx, ty, tmp6);
              a = tmp6[0];
              b = tmp6[1];
              c = tmp6[2];
              d = tmp6[3];
              tx = tmp6[4];
              ty = tmp6[5];
            }
          }
          return layerToXf[layer] = addStaticBaked(
            -1,
            true,
            a,
            b,
            c,
            d,
            tx,
            ty,
          );
        }

        final parentXf = layer.parent == null
            ? compBaseXf
            : ensureLayerTransform(layer.parent!);
        final t = layer.transform;
        if (t.isSpatialIdentity) {
          return layerToXf[layer] = parentXf;
        }
        if (t.isSpatialStatic) {
          evalStaticLocal(t, tmp6);
          final parentStaticChain =
              parentXf == -1 || (xfFlagsList[parentXf] & _xfStaticChain) != 0;
          if (parentStaticChain && parentXf != -1) {
            final pb = parentXf * 6;
            final pa = bakedLocalList[pb];
            final pbb = bakedLocalList[pb + 1];
            final pc = bakedLocalList[pb + 2];
            final pd = bakedLocalList[pb + 3];
            final ptx = bakedLocalList[pb + 4];
            final pty = bakedLocalList[pb + 5];
            final la = tmp6[0], lb = tmp6[1], lc = tmp6[2], ld = tmp6[3];
            final ltx = tmp6[4], lty = tmp6[5];
            return layerToXf[layer] = addStaticBaked(
              -1,
              true,
              pa * la + pc * lb,
              pbb * la + pd * lb,
              pa * lc + pc * ld,
              pbb * lc + pd * ld,
              pa * ltx + pc * lty + ptx,
              pbb * ltx + pd * lty + pty,
            );
          }
          return layerToXf[layer] = addStaticBaked(
            parentXf,
            parentStaticChain,
            tmp6[0],
            tmp6[1],
            tmp6[2],
            tmp6[3],
            tmp6[4],
            tmp6[5],
          );
        }
        return layerToXf[layer] = addDynamicTransform(parentXf, t, frameMapIdx);
      }

      void emitGroup(
        _Group group,
        int baseXf,
        bool hasPendingStatic,
        double sa,
        double sb,
        double sc,
        double sd,
        double stx,
        double sty,
        double staticOpacity,
        int opacityDepth,
        bool stableChain,
      ) {
        final t = group.transform;
        var nextStaticOpacity = staticOpacity;
        var dynamicOpacityPc = -1;
        var nextOpacityDepth = opacityDepth;

        if (!t.isFullyOpaque) {
          if (t.opacity.isStatic) {
            final pct = _clampOpacityPercent(t.opacity.scalar(0.0));
            if (pct <= 0) return;
            nextStaticOpacity *= pct / 100.0;
          } else {
            final trackIdx = groupOpacityTracksList.length;
            groupOpacityTracksList.add(t.opacity);
            dynamicOpacityPc = emitOp(
              _opGroupOpacity,
              trackIdx,
              0,
              opacityDepth,
              0,
            );
            nextOpacityDepth = opacityDepth + 1;
          }
        }

        var curBaseXf = baseXf;
        var curHasPending = hasPendingStatic;
        var ca = sa, cb = sb, cc = sc, cd = sd, ctx = stx, cty = sty;
        final nextStable = stableChain && t.isSpatialStatic;

        if (!t.isSpatialIdentity) {
          if (t.isSpatialStatic) {
            if (curHasPending) {
              _composeAffine(t, 0.0, ca, cb, cc, cd, ctx, cty, tmp6);
              ca = tmp6[0];
              cb = tmp6[1];
              cc = tmp6[2];
              cd = tmp6[3];
              ctx = tmp6[4];
              cty = tmp6[5];
            } else {
              evalStaticLocal(t, tmp6);
              ca = tmp6[0];
              cb = tmp6[1];
              cc = tmp6[2];
              cd = tmp6[3];
              ctx = tmp6[4];
              cty = tmp6[5];
              curHasPending = true;
            }
          } else {
            if (curHasPending) {
              final baseIsStaticChain =
                  curBaseXf == -1 ||
                  (xfFlagsList[curBaseXf] & _xfStaticChain) != 0;
              if (baseIsStaticChain && curBaseXf != -1) {
                final pb = curBaseXf * 6;
                final pa = bakedLocalList[pb];
                final pbb = bakedLocalList[pb + 1];
                final pc = bakedLocalList[pb + 2];
                final pd = bakedLocalList[pb + 3];
                final ptx = bakedLocalList[pb + 4];
                final pty = bakedLocalList[pb + 5];
                curBaseXf = addStaticBaked(
                  -1,
                  true,
                  pa * ca + pc * cb,
                  pbb * ca + pd * cb,
                  pa * cc + pc * cd,
                  pbb * cc + pd * cd,
                  pa * ctx + pc * cty + ptx,
                  pbb * ctx + pd * cty + pty,
                );
              } else {
                curBaseXf = addStaticBaked(
                  curBaseXf,
                  baseIsStaticChain,
                  ca,
                  cb,
                  cc,
                  cd,
                  ctx,
                  cty,
                );
              }
              curHasPending = false;
              ca = 1.0;
              cb = 0.0;
              cc = 0.0;
              cd = 1.0;
              ctx = 0.0;
              cty = 0.0;
            }
            curBaseXf = addDynamicTransform(curBaseXf, t, frameMapIdx);
          }
        }

        var materializedStyleXf = -2;
        int resolveStyleXf() {
          if (materializedStyleXf != -2) return materializedStyleXf;
          if (!curHasPending) {
            return materializedStyleXf = curBaseXf;
          }
          final baseIsStaticChain =
              curBaseXf == -1 || (xfFlagsList[curBaseXf] & _xfStaticChain) != 0;
          if (baseIsStaticChain && curBaseXf != -1) {
            final pb = curBaseXf * 6;
            final pa = bakedLocalList[pb];
            final pbb = bakedLocalList[pb + 1];
            final pc = bakedLocalList[pb + 2];
            final pd = bakedLocalList[pb + 3];
            final ptx = bakedLocalList[pb + 4];
            final pty = bakedLocalList[pb + 5];
            return materializedStyleXf = addStaticBaked(
              -1,
              true,
              pa * ca + pc * cb,
              pbb * ca + pd * cb,
              pa * cc + pc * cd,
              pbb * cc + pd * cd,
              pa * ctx + pc * cty + ptx,
              pbb * ctx + pd * cty + pty,
            );
          }
          return materializedStyleXf = addStaticBaked(
            curBaseXf,
            baseIsStaticChain,
            ca,
            cb,
            cc,
            cd,
            ctx,
            cty,
          );
        }

        final draws = group.softwareDraws;
        for (var i = draws.length - 1; i >= 0; i--) {
          final d = draws[i];
          if (d is _Group) {
            emitGroup(
              d,
              curBaseXf,
              curHasPending,
              ca,
              cb,
              cc,
              cd,
              ctx,
              cty,
              nextStaticOpacity,
              nextOpacityDepth,
              nextStable,
            );
          } else if (d is _Style) {
            final staticAlpha = (nextStaticOpacity * 255.0).round().clamp(
              0,
              255,
            );
            if (staticAlpha == 0) continue;
            final styleIdx = stylesList.length;
            stylesList.add(d);
            final xfIdx = resolveStyleXf();
            emitOp(
              _opDrawStyle,
              styleIdx,
              xfIdx,
              staticAlpha,
              nextStable ? _styleFlagStableTransform : 0,
            );
          }
        }

        if (dynamicOpacityPc != -1) {
          emitOp(_opGroupOpacityPop, opacityDepth, 0, 0, 0);
          patchArg1(dynamicOpacityPc, opcodesList.length);
        }
      }

      final layers = comp.layers;
      for (var i = layers.length - 1; i >= 0; i--) {
        final layer = layers[i];
        if (layer.hidden ||
            layer.isMatteSource ||
            (layer.group == null && layer.child == null)) {
          continue;
        }

        final blockStartPc = opcodesList.length;
        final isSimpleBase =
            layer.matte == null &&
            !layer.hasActiveMasks &&
            layer.blendMode == 0 &&
            layer.innerShadow == null &&
            layer.fillEffect == null;

        // 1. Simple shape layer
        if (isSimpleBase && layer.child == null && layer.group != null) {
          final opTrack = layer.transform.opacity;
          var staticLayerAlpha = 255;
          var hasDynOpacity = false;
          if (!layer.transform.isFullyOpaque) {
            if (opTrack.isStatic) {
              staticLayerAlpha =
                  (_clampOpacityPercent(opTrack.scalar(0.0)) * 255 / 100)
                      .toInt()
                      .clamp(0, 255);
              if (staticLayerAlpha == 0) continue;
            } else {
              hasDynOpacity = true;
            }
          }

          final layerMetaIdx = layerIpList.length;
          layerIpList.add(layer.ip);
          layerOpList.add(layer.op);
          layerOpacityTracksList.add(hasDynOpacity ? opTrack : null);

          final layerBeginPc = emitOp(
            _opLayerSimple,
            layerMetaIdx,
            0,
            staticLayerAlpha,
            hasDynOpacity ? _layerFlagDynamicOpacity : 0,
          );

          final layerXf = ensureLayerTransform(layer);
          final beforeStyles = opcodesList.length;
          emitGroup(
            layer.group!,
            layerXf,
            false,
            1.0,
            0.0,
            0.0,
            1.0,
            0.0,
            0.0,
            1.0,
            0,
            compStableChain && layer.hasStaticSpatialChain,
          );

          if (opcodesList.length == beforeStyles) {
            opcodesList.removeLast();
            argsList.length -= 4;
            layerIpList.removeLast();
            layerOpList.removeLast();
            layerOpacityTracksList.removeLast();
            continue;
          }
          patchArg1(layerBeginPc, opcodesList.length);
          if (recordTopLevel) {
            topIp.add(layer.ip);
            topOp.add(layer.op);
            topPcStart.add(blockStartPc);
            topPcEnd.add(opcodesList.length);
          }
          continue;
        }

        // 2. Inlineable axis-aligned precomp layer
        final child = layer.child;
        if (isSimpleBase &&
            child != null &&
            layer.group == null &&
            precompDepth < _maxInlinePrecompDepth &&
            layer.timeRemap == null &&
            layer.stretch != 0.0 &&
            !child.hasNonNormalBlend &&
            layer.hasAxisAlignedSpatialChain) {
          final invStretch = 1.0 / layer.stretch;
          final childInvStretch = mapInvStretch * invStretch;
          final childBias = (mapBias - layer.offset) * invStretch;
          final childFrameMapIdx = addFrameMap(childInvStretch, childBias);
          if (childFrameMapIdx >= 0) {
            final opTrack = layer.transform.opacity;
            var staticLayerAlpha = 255;
            var hasDynOpacity = false;
            if (!layer.transform.isFullyOpaque) {
              if (opTrack.isStatic) {
                staticLayerAlpha =
                    (_clampOpacityPercent(opTrack.scalar(0.0)) * 255 / 100)
                        .toInt()
                        .clamp(0, 255);
                if (staticLayerAlpha == 0) continue;
              } else {
                hasDynOpacity = true;
              }
            }

            final layerXf = ensureLayerTransform(layer);
            final metaIdx = precompOpacityTracksList.length;
            precompMetaList
              ..add(layer.ip)
              ..add(layer.op)
              ..add(layer.offset)
              ..add(invStretch)
              ..add(child.width)
              ..add(child.height);
            precompOpacityTracksList.add(hasDynOpacity ? opTrack : null);

            final pushPc = emitOp(
              _opPushPrecomp,
              metaIdx,
              0, // patched after _opPopPrecomp
              layerXf,
              (staticLayerAlpha << 8) |
                  (precompDepth << 1) |
                  (hasDynOpacity ? 1 : 0),
            );
            final beforeChild = opcodesList.length;
            emitCompiler(
              child,
              layerXf,
              compStableChain && layer.hasStaticSpatialChain,
              childFrameMapIdx,
              childInvStretch,
              childBias,
              precompDepth + 1,
              false,
            );

            if (opcodesList.length == beforeChild) {
              opcodesList.removeLast();
              argsList.length -= 4;
              precompMetaList.length -= _precompMetaStride;
              precompOpacityTracksList.removeLast();
              continue;
            }
            emitOp(_opPopPrecomp, precompDepth, 0, 0, 0);
            patchArg1(pushPc, opcodesList.length);
            if (recordTopLevel) {
              topIp.add(layer.ip);
              topOp.add(layer.op);
              topPcStart.add(blockStartPc);
              topPcEnd.add(opcodesList.length);
            }
            continue;
          }
        }

        // 3. Complex layer (masks, mattes, blend modes, effects, rotated/timeRemap precomps)
        final complexIdx = complexLayersList.length;
        complexLayersList.add(layer);
        complexOwnersList.add(comp);
        complexParentXfList.add(compBaseXf);
        emitOp(_opLayerComplex, complexIdx, 0, 0, 0);
        if (recordTopLevel) {
          topIp.add(layer.ip);
          topOp.add(layer.op);
          topPcStart.add(blockStartPc);
          topPcEnd.add(opcodesList.length);
        }
      }
    }

    emitCompiler(rootComp, -1, true, 0, 1.0, 0.0, 0, true);

    // Build optional Timeline Visibility Interval Index for staggered scenes.
    var intervalTimes = Float64List(0);
    var intervalRangeOffset = Int32List(0);
    var activeRanges = Int32List(0);

    if (topIp.length >= 24 && rootComp.end > rootComp.start) {
      final start = rootComp.start;
      final end = rootComp.end;
      final bSet = <double>{start, end};
      for (var i = 0; i < topIp.length; i++) {
        final ip = topIp[i];
        final op = topOp[i];
        if (ip > start && ip < end) bSet.add(ip);
        if (op > start && op < end) bSet.add(op);
      }
      if (bSet.length >= 3 && bSet.length <= 513) {
        final sorted = bSet.toList()..sort();
        final kCount = sorted.length - 1;
        final offsets = Int32List(kCount + 1);
        final ranges = <int>[];
        for (var k = 0; k < kCount; k++) {
          offsets[k] = ranges.length;
          final mid = (sorted[k] + sorted[k + 1]) * 0.5;
          for (var i = 0; i < topIp.length; i++) {
            if (mid >= topIp[i] && mid < topOp[i]) {
              final s = topPcStart[i];
              final e = topPcEnd[i];
              if (ranges.isNotEmpty && ranges.last == s) {
                ranges[ranges.length - 1] = e;
              } else {
                ranges
                  ..add(s)
                  ..add(e);
              }
            }
          }
        }
        offsets[kCount] = ranges.length;
        intervalTimes = Float64List.fromList(sorted);
        intervalRangeOffset = offsets;
        activeRanges = Int32List.fromList(ranges);
      }
    }

    return _FlatScene(
      transformCount: parentIdxList.length,
      parentIdx: Int32List.fromList(parentIdxList),
      xfFlags: Uint8List.fromList(xfFlagsList),
      xfFrameMapIdx: Uint16List.fromList(xfFrameMapIdxList),
      bakedLocal: Float64List.fromList(bakedLocalList),
      xfTransforms: List<_Transform?>.of(xfTransformsList, growable: false),
      frameMaps: Float64List.fromList(frameMapsList),
      opCount: opcodesList.length,
      opcodes: Uint8List.fromList(opcodesList),
      args: Int32List.fromList(argsList),
      layerIp: Float64List.fromList(layerIpList),
      layerOp: Float64List.fromList(layerOpList),
      layerOpacityTracks: List<Track?>.of(
        layerOpacityTracksList,
        growable: false,
      ),
      groupOpacityTracks: List<Track>.of(
        groupOpacityTracksList,
        growable: false,
      ),
      precompMeta: Float64List.fromList(precompMetaList),
      precompOpacityTracks: List<Track?>.of(
        precompOpacityTracksList,
        growable: false,
      ),
      styles: List<_Style>.of(stylesList, growable: false),
      complexLayers: List<_Layer>.of(complexLayersList, growable: false),
      complexOwners: List<_Compiler>.of(complexOwnersList, growable: false),
      complexParentXf: Int32List.fromList(complexParentXfList),
      hasComplexLayers: complexLayersList.isNotEmpty,
      intervalTimes: intervalTimes,
      intervalRangeOffset: intervalRangeOffset,
      activeRanges: activeRanges,
    );
  }

  /// Ensures world matrix for [idx] is computed into [slab.mats] at `idx * 6`
  /// given root affine `(ra, rb, rc, rd, rtx, rty)` and root [rootFrame].
  int _ensureWorldMatrix(
    int idx,
    double rootFrame,
    double ra,
    double rb,
    double rc,
    double rd,
    double rtx,
    double rty,
    _MatCacheSlab slab,
    Float64List tmp6,
  ) {
    final base = idx * 6;
    if (slab.stamp[idx] == slab.gen) return base;
    final mats = slab.mats;
    final pIdx = parentIdx[idx];
    final double pa, pb, pc, pd, ptx, pty;
    if (pIdx < 0) {
      pa = ra;
      pb = rb;
      pc = rc;
      pd = rd;
      ptx = rtx;
      pty = rty;
    } else {
      final pBase = _ensureWorldMatrix(
        pIdx,
        rootFrame,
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
    final f = xfFlags[idx];
    if ((f & _xfStatic) != 0) {
      if ((f & _xfTransOnly) != 0) {
        final dx = bakedLocal[base + 4];
        final dy = bakedLocal[base + 5];
        mats[base] = pa;
        mats[base + 1] = pb;
        mats[base + 2] = pc;
        mats[base + 3] = pd;
        mats[base + 4] = ptx + pa * dx + pc * dy;
        mats[base + 5] = pty + pb * dx + pd * dy;
      } else {
        final la = bakedLocal[base];
        final lb = bakedLocal[base + 1];
        final lc = bakedLocal[base + 2];
        final ld = bakedLocal[base + 3];
        final ltx = bakedLocal[base + 4];
        final lty = bakedLocal[base + 5];
        mats[base] = pa * la + pc * lb;
        mats[base + 1] = pb * la + pd * lb;
        mats[base + 2] = pa * lc + pc * ld;
        mats[base + 3] = pb * lc + pd * ld;
        mats[base + 4] = pa * ltx + pc * lty + ptx;
        mats[base + 5] = pb * ltx + pd * lty + pty;
      }
    } else {
      final fm = xfFrameMapIdx[idx];
      final tf = fm == 0
          ? rootFrame
          : rootFrame * frameMaps[fm * 2] + frameMaps[fm * 2 + 1];
      _composeAffine(xfTransforms[idx]!, tf, pa, pb, pc, pd, ptx, pty, tmp6);
      mats[base] = tmp6[0];
      mats[base + 1] = tmp6[1];
      mats[base + 2] = tmp6[2];
      mats[base + 3] = tmp6[3];
      mats[base + 4] = tmp6[4];
      mats[base + 5] = tmp6[5];
    }
    slab.stamp[idx] = slab.gen;
    return base;
  }

  /// Ensures world matrix for [idx] in composition space (root = identity)
  /// for Tier C Canvas rendering.
  int _ensureCanvasWorldMatrix(int idx, double rootFrame) {
    final base = idx * 6;
    if ((xfFlags[idx] & _xfStaticChain) != 0) {
      return base;
    }
    final stamp = _canvasStamp!;
    final mats = _canvasWorldMats!;
    if (stamp[idx] == _canvasGen) return base;
    final pIdx = parentIdx[idx];
    final double pa, pb, pc, pd, ptx, pty;
    if (pIdx < 0) {
      pa = 1.0;
      pb = 0.0;
      pc = 0.0;
      pd = 1.0;
      ptx = 0.0;
      pty = 0.0;
    } else if ((xfFlags[pIdx] & _xfStaticChain) != 0) {
      final pBase = pIdx * 6;
      pa = bakedLocal[pBase];
      pb = bakedLocal[pBase + 1];
      pc = bakedLocal[pBase + 2];
      pd = bakedLocal[pBase + 3];
      ptx = bakedLocal[pBase + 4];
      pty = bakedLocal[pBase + 5];
    } else {
      final pBase = _ensureCanvasWorldMatrix(pIdx, rootFrame);
      pa = mats[pBase];
      pb = mats[pBase + 1];
      pc = mats[pBase + 2];
      pd = mats[pBase + 3];
      ptx = mats[pBase + 4];
      pty = mats[pBase + 5];
    }
    final f = xfFlags[idx];
    if ((f & _xfStatic) != 0) {
      if ((f & _xfTransOnly) != 0) {
        final dx = bakedLocal[base + 4];
        final dy = bakedLocal[base + 5];
        mats[base] = pa;
        mats[base + 1] = pb;
        mats[base + 2] = pc;
        mats[base + 3] = pd;
        mats[base + 4] = ptx + pa * dx + pc * dy;
        mats[base + 5] = pty + pb * dx + pd * dy;
      } else {
        final la = bakedLocal[base];
        final lb = bakedLocal[base + 1];
        final lc = bakedLocal[base + 2];
        final ld = bakedLocal[base + 3];
        final ltx = bakedLocal[base + 4];
        final lty = bakedLocal[base + 5];
        mats[base] = pa * la + pc * lb;
        mats[base + 1] = pb * la + pd * lb;
        mats[base + 2] = pa * lc + pc * ld;
        mats[base + 3] = pb * lc + pd * ld;
        mats[base + 4] = pa * ltx + pc * lty + ptx;
        mats[base + 5] = pb * ltx + pd * lty + pty;
      }
    } else {
      final fm = xfFrameMapIdx[idx];
      final tf = fm == 0
          ? rootFrame
          : rootFrame * frameMaps[fm * 2] + frameMaps[fm * 2 + 1];
      final t = xfTransforms[idx]!;
      if (t.isTranslationOnly) {
        t._evalTranslation(tf);
        final dx = t._dx, dy = t._dy;
        mats[base] = pa;
        mats[base + 1] = pb;
        mats[base + 2] = pc;
        mats[base + 3] = pd;
        mats[base + 4] = ptx + pa * dx + pc * dy;
        mats[base + 5] = pty + pb * dx + pd * dy;
      } else {
        final m = t.matrix(tf);
        final la = m[0],
            lb = m[1],
            lc = m[4],
            ld = m[5],
            ltx = m[12],
            lty = m[13];
        mats[base] = pa * la + pc * lb;
        mats[base + 1] = pb * la + pd * lb;
        mats[base + 2] = pa * lc + pc * ld;
        mats[base + 3] = pb * lc + pd * ld;
        mats[base + 4] = pa * ltx + pc * lty + ptx;
        mats[base + 5] = pb * ltx + pd * lty + pty;
      }
    }
    stamp[idx] = _canvasGen;
    return base;
  }

  /// Tier C (`ui.Canvas`) flat execution loop with Precomp Inlining & Interval Index.
  void drawCanvas(
    _Compiler comp,
    Canvas canvas,
    double rootFrame,
    int rootAlpha,
  ) {
    final nOps = opCount;
    if (nOps == 0) return;

    if (transformCount > 0) {
      if (_canvasStamp == null) {
        _canvasWorldMats = Float64List(transformCount * 6);
        _canvasStamp = Int32List(transformCount);
      }
      _canvasGen++;
    }
    final alphaStack = groupOpacityTracks.isNotEmpty
        ? (_canvasAlphaStack ??= Int32List(64))
        : null;
    final hasPrecomps = precompOpacityTracks.isNotEmpty;
    final pcFrameStack = hasPrecomps
        ? (_canvasPrecompFrameStack ??= Float64List(_maxInlinePrecompDepth))
        : null;
    final pcAlphaStack = hasPrecomps
        ? (_canvasPrecompAlphaStack ??= Int32List(_maxInlinePrecompDepth))
        : null;
    Float64List? m16 = _canvasM16;

    void applyTransformOnCanvas(int xfIdx) {
      final isStaticChain = (xfFlags[xfIdx] & _xfStaticChain) != 0;
      final base = _ensureCanvasWorldMatrix(xfIdx, rootFrame);
      final src = isStaticChain ? bakedLocal : _canvasWorldMats!;
      final a = src[base];
      final b = src[base + 1];
      final c = src[base + 2];
      final d = src[base + 3];
      final tx = src[base + 4];
      final ty = src[base + 5];
      canvas.save();
      if (a == 1.0 && b == 0.0 && c == 0.0 && d == 1.0) {
        if (tx != 0.0 || ty != 0.0) {
          canvas.translate(tx, ty);
        }
      } else {
        m16 ??= _canvasM16 = (Float64List(16)
          ..[10] = 1.0
          ..[15] = 1.0);
        m16![0] = a;
        m16![1] = b;
        m16![4] = c;
        m16![5] = d;
        m16![12] = tx;
        m16![13] = ty;
        canvas.transform(m16!);
      }
    }

    var activeXf = -1;

    void runRange(int pcStart, int pcEnd) {
      var curFrame = rootFrame;
      var compAlpha = rootAlpha;
      var curAlpha = rootAlpha;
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
            final depth = args[aBase + 2];
            alphaStack![depth] = curAlpha;
            final pct = _clampOpacityPercent(
              groupOpacityTracks[args[aBase]].scalar(curFrame),
            );
            curAlpha = (curAlpha * pct / 100).round().clamp(0, 255);
            if (curAlpha == 0) {
              curAlpha = alphaStack[depth];
              pc = args[aBase + 1];
              continue;
            }
            pc++;

          case _opGroupOpacityPop:
            curAlpha = alphaStack![args[aBase]];
            pc++;

          case _opDrawStyle:
            final staticAlpha = args[aBase + 2];
            final drawAlpha = staticAlpha == 255
                ? curAlpha
                : SwarBlender.div255(curAlpha * staticAlpha);
            if (drawAlpha != 0) {
              final xfIdx = args[aBase + 1];
              if (xfIdx != activeXf) {
                if (activeXf != -1) {
                  canvas.restore();
                }
                activeXf = xfIdx;
                if (xfIdx != -1) {
                  applyTransformOnCanvas(xfIdx);
                }
              }
              styles[args[aBase]].draw(canvas, curFrame, drawAlpha);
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
            final depth = (packed >>> 1) & 0x7F;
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
            if (activeXf != -1) {
              canvas.restore();
              activeXf = -1;
            }
            final cw = precompMeta[mBase + 4];
            final ch = precompMeta[mBase + 5];
            final xfIdx = args[aBase + 2];
            double minX = 0.0, minY = 0.0, maxX = cw, maxY = ch;
            if (xfIdx >= 0) {
              final isStaticChain = (xfFlags[xfIdx] & _xfStaticChain) != 0;
              final base = _ensureCanvasWorldMatrix(xfIdx, rootFrame);
              final src = isStaticChain ? bakedLocal : _canvasWorldMats!;
              final a = src[base], d = src[base + 3];
              final tx = src[base + 4], ty = src[base + 5];
              final x0 = tx, x1 = a * cw + tx;
              final y0 = ty, y1 = d * ch + ty;
              minX = x0 < x1 ? x0 : x1;
              maxX = x0 > x1 ? x0 : x1;
              minY = y0 < y1 ? y0 : y1;
              maxY = y0 > y1 ? y0 : y1;
            }
            canvas.save();
            canvas.clipRect(Rect.fromLTRB(minX, minY, maxX, maxY));
            pcFrameStack![depth] = curFrame;
            pcAlphaStack![depth] = compAlpha;
            curFrame =
                (curFrame - precompMeta[mBase + 2]) * precompMeta[mBase + 3];
            compAlpha = nextCompAlpha;
            curAlpha = nextCompAlpha;
            pc++;

          case _opPopPrecomp:
            if (activeXf != -1) {
              canvas.restore();
              activeXf = -1;
            }
            canvas.restore();
            final depth = args[aBase];
            curFrame = pcFrameStack![depth];
            compAlpha = pcAlphaStack![depth];
            curAlpha = compAlpha;
            pc++;

          case _opLayerComplex:
            if (activeXf != -1) {
              canvas.restore();
              activeXf = -1;
            }
            final cIdx = args[aBase];
            final pXf = complexParentXf[cIdx];
            if (pXf >= 0) {
              applyTransformOnCanvas(pXf);
              complexOwners[cIdx]._drawComplexLayerCanvas(
                complexLayers[cIdx],
                canvas,
                curFrame,
                compAlpha,
              );
              canvas.restore();
            } else {
              complexOwners[cIdx]._drawComplexLayerCanvas(
                complexLayers[cIdx],
                canvas,
                curFrame,
                compAlpha,
              );
            }
            pc++;

          default:
            pc++;
        }
      }
    }

    if (hasIntervalIndex) {
      final k = findInterval(rootFrame);
      if (k >= 0) {
        final rStart = intervalRangeOffset[k];
        final rEnd = intervalRangeOffset[k + 1];
        for (var r = rStart; r < rEnd; r += 2) {
          runRange(activeRanges[r], activeRanges[r + 1]);
        }
        if (activeXf != -1) {
          canvas.restore();
        }
        return;
      }
    }

    runRange(0, nOps);
    if (activeXf != -1) {
      canvas.restore();
    }
  }
}
