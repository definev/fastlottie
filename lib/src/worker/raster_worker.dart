import 'dart:math' as math;
import 'dart:typed_data';

import '../../decoding.dart';
import '../cache/bitstream_cache.dart';
import '../cache/cache_codec_stub.dart'
    if (dart.library.ffi) '../cache/cache_codec_io.dart';
import '../cache/lz4.dart';
import '../platform/geometry_kernel_stub.dart'
    if (dart.library.ffi) '../platform/geometry_kernel_io.dart'
    show nativeGeometryKernelCalls;
import '../platform/isolate_stub.dart'
    if (dart.library.isolate) '../platform/isolate_io.dart';
import '../platform/simd_stub.dart'
    if (dart.library.ffi) '../platform/simd_io.dart'
    if (dart.library.js_interop) '../platform/simd_wasm.dart';
import '../platform/telemetry.dart';
import '../raster/raster_core.dart';
import '../scene/options.dart';
import 'worker_messages.dart';

const _isWasm = bool.fromEnvironment('dart.tool.dart2wasm');
const _noWorkerArchive = bool.fromEnvironment('FASTLOTTIE_WORKER_NO_ARCHIVE');

void _unpackU32ToU8(Uint32List src, int pxCount, Uint8List dst) {
  var i = 0;
  var bp = 0;
  final end4 = pxCount - 3;
  while (i < end4) {
    final v0 = src[i];
    dst[bp] = v0;
    dst[bp + 1] = v0 >>> 8;
    dst[bp + 2] = v0 >>> 16;
    dst[bp + 3] = v0 >>> 24;
    final v1 = src[i + 1];
    dst[bp + 4] = v1;
    dst[bp + 5] = v1 >>> 8;
    dst[bp + 6] = v1 >>> 16;
    dst[bp + 7] = v1 >>> 24;
    final v2 = src[i + 2];
    dst[bp + 8] = v2;
    dst[bp + 9] = v2 >>> 8;
    dst[bp + 10] = v2 >>> 16;
    dst[bp + 11] = v2 >>> 24;
    final v3 = src[i + 3];
    dst[bp + 12] = v3;
    dst[bp + 13] = v3 >>> 8;
    dst[bp + 14] = v3 >>> 16;
    dst[bp + 15] = v3 >>> 24;
    i += 4;
    bp += 16;
  }
  while (i < pxCount) {
    final v = src[i++];
    dst[bp] = v;
    dst[bp + 1] = v >>> 8;
    dst[bp + 2] = v >>> 16;
    dst[bp + 3] = v >>> 24;
    bp += 4;
  }
}

// A scene is only needed while a vector miss is in flight or a clip is still
// warming frames. Twenty-four covers a full picker/chat viewport per shard
// without thrashing; a finished entry is dropped once every frame is cached.
const int maxWorkerScenes = 24;

int resolveWorkerSourceIndex(int sampleIdx, int totalFrames, double frameStep) {
  if (frameStep <= 0.0 || totalFrames <= 1) return 0;
  return math
      .min(sampleIdx * frameStep, totalFrames - 1.0)
      .floor()
      .clamp(0, totalFrames - 1);
}

void softwareWorkerEntry(WorkerEndpoint endpoint) {
  final ws = RasterWorkspace();
  final failedScenes = <String, String>{};
  final store = BitstreamStore(rasterVersion: rasterSemanticsVersion);
  final lz4 = Lz4Scratch();
  final scenes = <String, RasterScene>{};
  final sceneEntries =
      <String, Map<String, ({int requiredFrames, int lastTouch})>>{};
  final sceneTouchCounts = <String, int>{};
  const staleSceneEntryAge = 32;
  final telemetryClock = fastlottieTelemetryEnabled
      ? (Stopwatch()..start())
      : null;
  const defaultPixelCap = 256 * 256;
  const softPixelCap = 512 * 512;
  final pixels = NativePixelBuffer(defaultPixelCap);
  NativePixelBuffer? croppedPixels;
  var smallPixelStreak = 0;
  // Reusable concrete WasmGC byte/pixel scratch buffers so dart2wasm avoids
  // cross-type Uint8List.sublistView(Uint32List) (6x-40x slower) and
  // NativePixelBuffer.slice Uint32List views (TFA polymorphism).
  var wasmFrameBytes = Uint8List(0);
  var wasmStripBytes = Uint8List(0);
  NativePixelBuffer? wasmSlotPixels;

  NativePixelBuffer ensureCroppedPixels(int count) {
    var buf = croppedPixels;
    if (buf == null) {
      return croppedPixels = NativePixelBuffer(
        math.max(defaultPixelCap, count),
      );
    }
    if (buf.typedList.length < count) {
      var cap = math.max(defaultPixelCap, buf.typedList.length);
      while (cap < count) {
        cap *= 2;
      }
      smallPixelStreak = 0;
      buf.reallocate(cap, 0);
    }
    return buf;
  }

  Uint8List ensureWasmFrameBytes(int byteCount) {
    if (wasmFrameBytes.length < byteCount) {
      var cap = math.max(defaultPixelCap * 4, wasmFrameBytes.length);
      while (cap < byteCount) {
        cap *= 2;
      }
      wasmFrameBytes = Uint8List(cap);
    }
    return wasmFrameBytes;
  }

  Uint8List ensureWasmStripBytes(int byteCount) {
    if (wasmStripBytes.length < byteCount) {
      var cap = math.max(defaultPixelCap * 4, wasmStripBytes.length);
      while (cap < byteCount) {
        cap *= 2;
      }
      wasmStripBytes = Uint8List(cap);
    }
    return wasmStripBytes;
  }

  NativePixelBuffer ensureWasmSlotPixels(int count) {
    var slot = wasmSlotPixels;
    if (slot == null) {
      return wasmSlotPixels = NativePixelBuffer(
        math.max(defaultPixelCap, count),
      );
    }
    if (slot.typedList.length < count) {
      var cap = math.max(defaultPixelCap, slot.typedList.length);
      while (cap < count) {
        cap *= 2;
      }
      slot.reallocate(cap, 0);
    }
    return slot;
  }

  (int, int, int) frameTelemetry(
    int startedMicros,
    ({int calls, int copiedBytes}) beforeNative,
    int beforeGeometryCalls,
  ) {
    if (!fastlottieTelemetryEnabled) return const (0, 0, 0);
    final afterNative = readNativeKernelTelemetry();
    return (
      telemetryClock!.elapsedMicroseconds - startedMicros,
      afterNative.calls -
          beforeNative.calls +
          nativeGeometryKernelCalls -
          beforeGeometryCalls,
      afterNative.copiedBytes - beforeNative.copiedBytes,
    );
  }

  void ensurePixels(int count) {
    if (pixels.typedList.length < count) {
      var cap = math.max(defaultPixelCap, pixels.typedList.length);
      while (cap < count) {
        cap *= 2;
      }
      smallPixelStreak = 0;
      pixels.reallocate(cap, 0);
    }
  }

  Uint8List pixelBytes(int count) =>
      Uint8List.sublistView(pixels.typedList, 0, count);

  void recordPixelUse(int pxCount) {
    final oversizedPixels =
        pixels.typedList.length > softPixelCap ||
        (croppedPixels?.typedList.length ?? 0) > softPixelCap;
    final oversizedWasm =
        _isWasm &&
        (wasmFrameBytes.length > softPixelCap * 4 ||
            wasmStripBytes.length > softPixelCap * 4 ||
            (wasmSlotPixels?.typedList.length ?? 0) > softPixelCap);
    if (!oversizedPixels && !oversizedWasm) {
      smallPixelStreak = 0;
      return;
    }
    if (pxCount <= defaultPixelCap) {
      if (++smallPixelStreak >= 16) {
        smallPixelStreak = 0;
        if (pixels.typedList.length > softPixelCap) {
          pixels.reallocate(defaultPixelCap, 0);
        }
        if ((croppedPixels?.typedList.length ?? 0) > softPixelCap) {
          croppedPixels!.reallocate(defaultPixelCap, 0);
        }
        if (_isWasm) {
          if (wasmFrameBytes.length > softPixelCap * 4) {
            wasmFrameBytes = Uint8List(defaultPixelCap * 4);
          }
          if (wasmStripBytes.length > softPixelCap * 4) {
            wasmStripBytes = Uint8List(defaultPixelCap * 4);
          }
          if ((wasmSlotPixels?.typedList.length ?? 0) > softPixelCap) {
            wasmSlotPixels!.reallocate(defaultPixelCap, 0);
          }
        }
      }
    } else {
      smallPixelStreak = 0;
    }
  }

  void touchSceneEntry(
    String contentKey,
    String entryKey,
    int totalFrames, {
    required bool poster,
  }) {
    final scene = scenes.remove(contentKey);
    if (scene == null) return;
    scenes[contentKey] = scene;
    final seq = (sceneTouchCounts[contentKey] ?? 0) + 1;
    sceneTouchCounts[contentKey] = seq;
    final tracked = sceneEntries[contentKey] ??=
        <String, ({int requiredFrames, int lastTouch})>{};
    final req = poster ? 1 : totalFrames;
    final prev = tracked[entryKey];
    tracked[entryKey] = (
      requiredFrames: prev == null ? req : math.max(prev.requiredFrames, req),
      lastTouch: seq,
    );
    if (tracked.length > 1) {
      tracked.removeWhere(
        (key, info) =>
            key != entryKey && seq - info.lastTouch > staleSceneEntryAge,
      );
    }
  }

  void releaseSceneIfCached(
    String contentKey,
    String entryKey,
    int totalFrames, {
    required bool poster,
  }) {
    if (!scenes.containsKey(contentKey)) return;
    final tracked = sceneEntries[contentKey];
    if (tracked != null && tracked.isNotEmpty) {
      for (final entry in tracked.entries) {
        if (!store.hasAllFrames(entry.key, entry.value.requiredFrames)) return;
      }
    } else if (!store.hasAllFrames(entryKey, poster ? 1 : totalFrames)) {
      return;
    }
    sceneEntries.remove(contentKey);
    sceneTouchCounts.remove(contentKey);
    final scene = scenes.remove(contentKey);
    if (scene == null) return;
    // Coverage entries keep compiled draws and masked layers alive after
    // the scene map drops them.
    ws.releaseScene(scene);
  }

  void register(String key, RasterScene scene) {
    final previous = scenes.remove(key);
    if (previous != null) ws.releaseScene(previous);
    sceneEntries.remove(key);
    sceneTouchCounts.remove(key);
    failedScenes.remove(key);
    while (scenes.length >= maxWorkerScenes) {
      final oldestKey = scenes.keys.first;
      final oldest = scenes.remove(oldestKey)!;
      sceneEntries.remove(oldestKey);
      sceneTouchCounts.remove(oldestKey);
      ws.releaseScene(oldest);
    }
    scenes[key] = scene;
  }

  void reportMissing(int id, String key) {
    final error = failedScenes[key];
    endpoint.send(
      error == null
          ? (repSceneMissing, requestId: id, contentKey: key)
          : (repFrameError, requestId: id, message: error),
    );
  }

  void renderStripJob({
    required int reqId,
    required String entryKey,
    required String contentKey,
    required int stripStart,
    required int stripCount,
    required double startFrame,
    required double frameStep,
    required int width,
    required int height,
    required int totalFrames,
    required bool poster,
    required int cancelSlot,
    required int cancelToken,
  }) {
    try {
      if (cancelSlot >= 0 && nativeCancelSlotLoad(cancelSlot) != cancelToken) {
        endpoint.send((
          repStripCancelled,
          requestId: reqId,
          workerRamBytes: store.ramBytes,
        ));
        return;
      }
      final padY = stripCount > 1 ? 1 : 0;
      final fullStripHeight = stripCount * height + (stripCount - 1) * padY;
      final fullPxCount = width * fullStripHeight;
      final singleFramePx = width * height;
      final singleFrameBytes = singleFramePx << 2;
      final Uint8List? wasmStripOut;
      final Uint8List? wasmSlotByteBuf;
      if (_isWasm) {
        wasmStripOut = ensureWasmStripBytes(fullPxCount << 2);
        wasmSlotByteBuf = ensureWasmFrameBytes(singleFrameBytes);
      } else {
        wasmStripOut = null;
        wasmSlotByteBuf = null;
        ensurePixels(fullPxCount);
      }

      var vectorRenderedCount = 0;
      var compressedHitCount = 0;
      var latestDiskBytes = -1;
      var renderMicros = 0;
      var kernelCalls = 0;
      var geometryCopyBytes = 0;

      // Per-strip unique-slot compaction state (bounded by stripCount).
      final slotMap = Uint8List(stripCount);
      final uniqueSlotPxOffsets = List<int>.filled(stripCount, 0);
      final uniqueFpHi = List<int>.filled(stripCount, 0);
      final uniqueFpLo = List<int>.filled(stripCount, 0);
      final uniqueEmpty = List<bool>.filled(stripCount, false);
      final uniqueMinX = List<int>.filled(stripCount, 0);
      final uniqueMinY = List<int>.filled(stripCount, 0);
      final uniqueMaxX = List<int>.filled(stripCount, 0);
      final uniqueMaxY = List<int>.filled(stripCount, 0);
      var uniqueCount = 0;
      var firstEmptyUnique = -1;
      var hasNonEmpty = false;
      var unionMinX = width;
      var unionMinY = height;
      var unionMaxX = -1;
      var unionMaxY = -1;

      bool wasmSlotsEqual(int byteOffA, int byteOffB, int len) {
        final buf = wasmStripOut!;
        for (var i = 0; i < len; i++) {
          if (buf[byteOffA + i] != buf[byteOffB + i]) return false;
        }
        return true;
      }

      int findMatchingUniqueSlot({
        required int curSlotPxOffset,
        required int curFpHi,
        required int curFpLo,
        required bool isEmpty,
        required int minX,
        required int minY,
        required int maxX,
        required int maxY,
      }) {
        if (isEmpty) return firstEmptyUnique;
        if (curFpHi == 0 && curFpLo == 0) return -1;
        for (var u = 0; u < uniqueCount; u++) {
          if (uniqueEmpty[u] ||
              uniqueFpHi[u] != curFpHi ||
              uniqueFpLo[u] != curFpLo ||
              uniqueMinX[u] != minX ||
              uniqueMinY[u] != minY ||
              uniqueMaxX[u] != maxX ||
              uniqueMaxY[u] != maxY) {
            continue;
          }
          final prevOff = uniqueSlotPxOffsets[u];
          final equal = _isWasm
              ? wasmSlotsEqual(
                  prevOff << 2,
                  curSlotPxOffset << 2,
                  singleFrameBytes,
                )
              : pixelsEqualU32(
                  pixels.typedList,
                  prevOff,
                  pixels.typedList,
                  curSlotPxOffset,
                  singleFramePx,
                );
          if (equal) return u;
        }
        return -1;
      }

      int acceptSlot({
        required int curSlotPxOffset,
        required int curFpHi,
        required int curFpLo,
        required bool isEmpty,
        required int minX,
        required int minY,
        required int maxX,
        required int maxY,
      }) {
        final dup = findMatchingUniqueSlot(
          curSlotPxOffset: curSlotPxOffset,
          curFpHi: curFpHi,
          curFpLo: curFpLo,
          isEmpty: isEmpty,
          minX: minX,
          minY: minY,
          maxX: maxX,
          maxY: maxY,
        );
        if (dup >= 0) return dup;
        final u = uniqueCount++;
        uniqueSlotPxOffsets[u] = curSlotPxOffset;
        uniqueFpHi[u] = curFpHi;
        uniqueFpLo[u] = curFpLo;
        uniqueEmpty[u] = isEmpty;
        uniqueMinX[u] = minX;
        uniqueMinY[u] = minY;
        uniqueMaxX[u] = maxX;
        uniqueMaxY[u] = maxY;
        if (isEmpty) {
          if (firstEmptyUnique < 0) firstEmptyUnique = u;
        } else {
          hasNonEmpty = true;
          if (minX < unionMinX) unionMinX = minX;
          if (minY < unionMinY) unionMinY = minY;
          if (maxX > unionMaxX) unionMaxX = maxX;
          if (maxY > unionMaxY) unionMaxY = maxY;
        }
        return u;
      }

      RasterScene? scene;
      Map<int, int>? uniqueBySrcIdx;
      Map<int, int>? uniqueByCanonIdx;
      touchSceneEntry(contentKey, entryKey, totalFrames, poster: poster);

      store.beginDiskBatch();
      try {
        for (var j = 0; j < stripCount; j++) {
          if (cancelSlot >= 0 &&
              nativeCancelSlotLoad(cancelSlot) != cancelToken) {
            endpoint.send((
              repStripCancelled,
              requestId: reqId,
              workerRamBytes: store.ramBytes,
            ));
            recordPixelUse(fullPxCount);
            return;
          }
          final srcIdx = resolveWorkerSourceIndex(
            stripStart + j,
            totalFrames,
            frameStep,
          );
          final priorSrcUnique = uniqueBySrcIdx?[srcIdx];
          if (priorSrcUnique != null) {
            slotMap[j] = priorSrcUnique;
            compressedHitCount++;
            continue;
          }

          final candidateSlotY = uniqueCount * (height + padY);
          final slotPxOffset = candidateSlotY * width;
          final NativePixelBuffer? slot = _isWasm
              ? null
              : pixels.slice(slotPxOffset, singleFramePx);
          final Uint8List slotDstBytes = _isWasm
              ? wasmSlotByteBuf!
              : Uint8List.sublistView(slot!.typedList);

          final cacheHit = store.tryReadFrame(
            entryKey: entryKey,
            width: width,
            height: height,
            totalFrames: totalFrames,
            poster: poster,
            frameIndex: srcIdx,
            dstBgra: slotDstBytes,
          );

          if (cacheHit) {
            if (_isWasm) {
              final byteOff = slotPxOffset << 2;
              wasmStripOut!.setRange(
                byteOff,
                byteOff + singleFrameBytes,
                slotDstBytes,
              );
            }
            compressedHitCount++;
            final u = acceptSlot(
              curSlotPxOffset: slotPxOffset,
              curFpHi: store.lastFrameFpHi,
              curFpLo: store.lastFrameFpLo,
              isEmpty: store.lastFrameIsEmpty,
              minX: store.lastFrameMinX,
              minY: store.lastFrameMinY,
              maxX: store.lastFrameMaxX,
              maxY: store.lastFrameMaxY,
            );
            slotMap[j] = u;
            (uniqueBySrcIdx ??= <int, int>{})[srcIdx] = u;
            continue;
          }

          scene ??= scenes.remove(contentKey);
          if (scene == null) {
            reportMissing(reqId, contentKey);
            return;
          }
          scenes[contentKey] = scene;

          final useCanon =
              !poster &&
              totalFrames > 1 &&
              (startFrame - scene.start).abs() < 1e-9 &&
              srcIdx >= 0 &&
              srcIdx < totalFrames;
          final canonIdx = useCanon
              ? scene.canonicalSourceFrame(srcIdx, totalFrames)
              : srcIdx;

          if (canonIdx != srcIdx) {
            void recordAliasResult(
              Uint8List? dstForFallback,
              ({bool isEmpty, int minX, int minY, int maxX, int maxY}) bbox,
            ) {
              final aliased = store.aliasFrame(
                entryKey: entryKey,
                width: width,
                height: height,
                totalFrames: totalFrames,
                poster: poster,
                fromFrameIndex: canonIdx,
                toFrameIndex: srcIdx,
              );
              if (aliased.aliased) {
                if (aliased.entryDiskBytes > latestDiskBytes) {
                  latestDiskBytes = aliased.entryDiskBytes;
                }
                compressedHitCount++;
              } else if (dstForFallback != null) {
                final storedAlias = store.storeFrame(
                  entryKey: entryKey,
                  width: width,
                  height: height,
                  totalFrames: totalFrames,
                  poster: poster,
                  frameIndex: srcIdx,
                  srcBgra: dstForFallback,
                  scratch: lz4,
                  bbox: bbox,
                );
                if (storedAlias.entryDiskBytes > latestDiskBytes) {
                  latestDiskBytes = storedAlias.entryDiskBytes;
                }
                compressedHitCount++;
              } else {
                compressedHitCount++;
              }
            }

            final priorCanonUnique =
                uniqueByCanonIdx?[canonIdx] ?? uniqueBySrcIdx?[canonIdx];
            if (priorCanonUnique != null) {
              final prevOff = uniqueSlotPxOffsets[priorCanonUnique];
              final Uint8List fallbackSrc;
              if (_isWasm) {
                slotDstBytes.setRange(
                  0,
                  singleFrameBytes,
                  wasmStripOut!,
                  prevOff << 2,
                );
                fallbackSrc = slotDstBytes;
              } else {
                fallbackSrc = Uint8List.sublistView(
                  pixels.typedList,
                  prevOff,
                  prevOff + singleFramePx,
                );
              }
              recordAliasResult(fallbackSrc, (
                isEmpty: uniqueEmpty[priorCanonUnique],
                minX: uniqueMinX[priorCanonUnique],
                minY: uniqueMinY[priorCanonUnique],
                maxX: uniqueMaxX[priorCanonUnique],
                maxY: uniqueMaxY[priorCanonUnique],
              ));
              slotMap[j] = priorCanonUnique;
              (uniqueBySrcIdx ??= <int, int>{})[srcIdx] = priorCanonUnique;
              continue;
            }
            if (store.tryReadFrame(
              entryKey: entryKey,
              width: width,
              height: height,
              totalFrames: totalFrames,
              poster: poster,
              frameIndex: canonIdx,
              dstBgra: slotDstBytes,
            )) {
              if (_isWasm) {
                final byteOff = slotPxOffset << 2;
                wasmStripOut!.setRange(
                  byteOff,
                  byteOff + singleFrameBytes,
                  slotDstBytes,
                );
              }
              final fpHi = store.lastFrameFpHi;
              final fpLo = store.lastFrameFpLo;
              final bbox = (
                isEmpty: store.lastFrameIsEmpty,
                minX: store.lastFrameMinX,
                minY: store.lastFrameMinY,
                maxX: store.lastFrameMaxX,
                maxY: store.lastFrameMaxY,
              );
              recordAliasResult(slotDstBytes, bbox);
              final u = acceptSlot(
                curSlotPxOffset: slotPxOffset,
                curFpHi: fpHi,
                curFpLo: fpLo,
                isEmpty: bbox.isEmpty,
                minX: bbox.minX,
                minY: bbox.minY,
                maxX: bbox.maxX,
                maxY: bbox.maxY,
              );
              slotMap[j] = u;
              (uniqueBySrcIdx ??= <int, int>{})[srcIdx] = u;
              (uniqueByCanonIdx ??= <int, int>{})[canonIdx] = u;
              continue;
            }
          }

          final scnFrame = startFrame + canonIdx;
          final renderTarget = _isWasm
              ? ensureWasmSlotPixels(singleFramePx)
              : slot!;
          final startedMicros = fastlottieTelemetryEnabled
              ? telemetryClock!.elapsedMicroseconds
              : 0;
          final beforeNative = fastlottieTelemetryEnabled
              ? readNativeKernelTelemetry()
              : const (calls: 0, copiedBytes: 0);
          final beforeGeometryCalls = fastlottieTelemetryEnabled
              ? nativeGeometryKernelCalls
              : 0;
          renderSceneSoftware(scene, scnFrame, renderTarget, width, height, ws);
          if (fastlottieTelemetryEnabled) {
            final telemetry = frameTelemetry(
              startedMicros,
              beforeNative,
              beforeGeometryCalls,
            );
            renderMicros += telemetry.$1;
            kernelCalls += telemetry.$2;
            geometryCopyBytes += telemetry.$3;
          }
          vectorRenderedCount++;

          final bbox = findNonZeroBboxU32(
            renderTarget.typedList,
            width,
            height,
          );
          final Uint8List renderedSlotBytes;
          if (_isWasm) {
            _unpackU32ToU8(renderTarget.typedList, singleFramePx, slotDstBytes);
            renderedSlotBytes = slotDstBytes;
          } else {
            renderedSlotBytes = Uint8List.sublistView(slot!.typedList);
          }
          final stored = store.storeFrame(
            entryKey: entryKey,
            width: width,
            height: height,
            totalFrames: totalFrames,
            poster: poster,
            frameIndex: canonIdx,
            srcBgra: renderedSlotBytes,
            scratch: lz4,
            bbox: bbox,
          );
          if (_isWasm) {
            final byteOff = slotPxOffset << 2;
            wasmStripOut!.setRange(
              byteOff,
              byteOff + singleFrameBytes,
              renderedSlotBytes,
            );
          }
          if (stored.entryDiskBytes > latestDiskBytes) {
            latestDiskBytes = stored.entryDiskBytes;
          }
          if (canonIdx != srcIdx) {
            final aliased = store.aliasFrame(
              entryKey: entryKey,
              width: width,
              height: height,
              totalFrames: totalFrames,
              poster: poster,
              fromFrameIndex: canonIdx,
              toFrameIndex: srcIdx,
            );
            if (aliased.entryDiskBytes > latestDiskBytes) {
              latestDiskBytes = aliased.entryDiskBytes;
            }
          }
          final u = acceptSlot(
            curSlotPxOffset: slotPxOffset,
            curFpHi: stored.fpHi,
            curFpLo: stored.fpLo,
            isEmpty: bbox.isEmpty,
            minX: bbox.minX,
            minY: bbox.minY,
            maxX: bbox.maxX,
            maxY: bbox.maxY,
          );
          slotMap[j] = u;
          (uniqueBySrcIdx ??= <int, int>{})[srcIdx] = u;
          if (useCanon) {
            (uniqueByCanonIdx ??= <int, int>{})[canonIdx] = u;
          }
        }
      } finally {
        store.endDiskBatch();
      }

      // Completely transparent strip -> zero-texture empty sentinel.
      if (!hasNonEmpty) {
        endpoint.send((
          repStripReady,
          requestId: reqId,
          entryKey: entryKey,
          stripStart: stripStart,
          stripCount: stripCount,
          pixels: Uint8List(0),
          vectorCount: vectorRenderedCount,
          compressedCount: compressedHitCount,
          entryDiskBytes: latestDiskBytes,
          workerRamBytes: store.ramBytes,
          stripWidth: 0,
          stripHeight: 0,
          renderMicros: renderMicros,
          kernelCalls: kernelCalls,
          geometryCopyBytes: geometryCopyBytes,
          transferBytes: 0,
          fpHi: 0,
          fpLo: 0,
          cropX: 0,
          cropY: 0,
          cropW: 0,
          cropH: 0,
          uniqueCount: 0,
          slotMap: null,
        ));
        recordPixelUse(fullPxCount);
        releaseSceneIfCached(contentKey, entryKey, totalFrames, poster: poster);
        return;
      }

      // Expand tight union bbox by 1px transparent guard margin for bilinear
      // filtering (FilterQuality.low / resolutionScale < 1), then quantize
      // width/height to 16px (8px for <=64px) buckets so Metal/Skia/Impeller
      // texture pools recycle allocations by exact size and keep 64B row pitch.
      var cropX = math.max(0, unionMinX - 1);
      var cropY = math.max(0, unionMinY - 1);
      final rawCropW = math.min(width, unionMaxX + 2) - cropX;
      final rawCropH = math.min(height, unionMaxY + 2) - cropY;
      final alignW = width <= 64 ? 8 : 16;
      final alignH = height <= 64 ? 8 : 16;
      final cropW = math.min(
        width,
        ((rawCropW + alignW - 1) ~/ alignW) * alignW,
      );
      final cropH = math.min(
        height,
        ((rawCropH + alignH - 1) ~/ alignH) * alignH,
      );
      if (cropX + cropW > width) cropX = width - cropW;
      if (cropY + cropH > height) cropY = height - cropH;
      final outPadY = uniqueCount > 1 ? 1 : 0;
      final outStripHeight = uniqueCount * cropH + (uniqueCount - 1) * outPadY;
      final outPxCount = cropW * outStripHeight;
      final outByteCount = outPxCount << 2;

      var isIdentitySlotMap = uniqueCount == stripCount;
      if (isIdentitySlotMap) {
        for (var j = 0; j < stripCount; j++) {
          if (slotMap[j] != j) {
            isIdentitySlotMap = false;
            break;
          }
        }
      }
      final Uint8List? outSlotMap = isIdentitySlotMap ? null : slotMap;

      final fullFrameZeroCopy =
          cropX == 0 &&
          cropY == 0 &&
          cropW == width &&
          cropH == height &&
          uniqueCount == stripCount;

      final Object packed;
      if (_isWasm) {
        final outBytes = Uint8List(outByteCount);
        if (fullFrameZeroCopy) {
          if (outPadY > 0) {
            for (var u = 1; u < uniqueCount; u++) {
              final padByteStart = ((u * (height + outPadY) - 1) * width) << 2;
              wasmStripOut!.fillRange(
                padByteStart,
                padByteStart + (width << 2),
                0,
              );
            }
          }
          outBytes.setRange(0, outByteCount, wasmStripOut!);
        } else {
          final srcRowBytes = width << 2;
          final cropRowBytes = cropW << 2;
          final cropXBytes = cropX << 2;
          for (var u = 0; u < uniqueCount; u++) {
            final srcBase = (uniqueSlotPxOffsets[u] << 2) + cropXBytes;
            final dstSlotY = u * (cropH + outPadY);
            for (var y = 0; y < cropH; y++) {
              final s = srcBase + (cropY + y) * srcRowBytes;
              final d = (dstSlotY + y) * cropRowBytes;
              outBytes.setRange(d, d + cropRowBytes, wasmStripOut!, s);
            }
          }
        }
        packed = outBytes;
      } else if (fullFrameZeroCopy) {
        if (outPadY > 0) {
          for (var u = 1; u < uniqueCount; u++) {
            final padStart = (u * (height + outPadY) - 1) * width;
            pixels.typedList.fillRange(padStart, padStart + width, 0);
          }
        }
        packed = packBytesForIsolate(pixelBytes(outPxCount));
      } else {
        final outBuf = ensureCroppedPixels(outPxCount);
        final outU32 = outBuf.typedList;
        for (var u = 0; u < uniqueCount; u++) {
          final dstOffset = u * (cropH + outPadY) * cropW;
          copyCroppedU32(
            pixels.typedList,
            uniqueSlotPxOffsets[u],
            width,
            outU32,
            dstOffset,
            cropW,
            cropX,
            cropY,
            cropW,
            cropH,
          );
          if (outPadY > 0 && u + 1 < uniqueCount) {
            final padStart = dstOffset + cropH * cropW;
            outU32.fillRange(padStart, padStart + cropW, 0);
          }
        }
        packed = packBytesForIsolate(
          Uint8List.sublistView(outU32, 0, outPxCount),
        );
      }

      var hasStripFp = store.computeFingerprints;
      var stripFpHi = 0x9E3779B9;
      var stripFpLo = 0x85EBCA6B;
      if (hasStripFp) {
        for (var u = 0; u < uniqueCount; u++) {
          final sHi = uniqueFpHi[u];
          final sLo = uniqueFpLo[u];
          if (sHi == 0 && sLo == 0) {
            hasStripFp = false;
            break;
          }
          (stripFpHi, stripFpLo) = BitstreamStore.mixStripFingerprint(
            stripFpHi,
            stripFpLo,
            sHi,
            sLo,
          );
        }
      }
      final int fpHi;
      final int fpLo;
      if (!hasStripFp) {
        fpHi = 0;
        fpLo = 0;
      } else {
        (stripFpHi, stripFpLo) = BitstreamStore.mixStripFingerprint(
          stripFpHi,
          stripFpLo,
          (cropX & 0xFFFF) | ((cropY & 0xFFFF) << 16),
          (cropW & 0xFFFF) | ((cropH & 0xFFFF) << 16),
        );
        (fpHi, fpLo) = BitstreamStore.finalizeStripFingerprint(
          stripFpHi,
          stripFpLo,
          uniqueCount,
        );
      }
      endpoint.send((
        repStripReady,
        requestId: reqId,
        entryKey: entryKey,
        stripStart: stripStart,
        stripCount: stripCount,
        pixels: packed,
        vectorCount: vectorRenderedCount,
        compressedCount: compressedHitCount,
        entryDiskBytes: latestDiskBytes,
        workerRamBytes: store.ramBytes,
        stripWidth: cropW,
        stripHeight: outStripHeight,
        renderMicros: renderMicros,
        kernelCalls: kernelCalls,
        geometryCopyBytes: geometryCopyBytes,
        transferBytes: outByteCount,
        fpHi: fpHi,
        fpLo: fpLo,
        cropX: cropX,
        cropY: cropY,
        cropW: cropW,
        cropH: cropH,
        uniqueCount: uniqueCount,
        slotMap: outSlotMap,
      ));
      recordPixelUse(fullPxCount);
      releaseSceneIfCached(contentKey, entryKey, totalFrames, poster: poster);
    } catch (error) {
      endpoint.send((
        repFrameError,
        requestId: reqId,
        message: error.toString(),
      ));
    }
  }

  endpoint.messages.listen((Object? raw) {
    switch (raw) {
      case null:
        store.dispose();
        scenes.clear();
        sceneEntries.clear();
        sceneTouchCounts.clear();
        ws.dispose();
        pixels.dispose();
        croppedPixels?.dispose();
        croppedPixels = null;
        wasmSlotPixels?.dispose();
        wasmSlotPixels = null;
        endpoint.close();
        return;
      case (
        opConfigure,
        diskDirectory: final String? diskDir,
        maximumDiskBytes: final int diskLimit,
        maximumRamBytes: final int ramLimit,
        deduplicateUploads: final bool deduplicateUploads,
      ):
        store.maximumRamBytes = ramLimit;
        store.maximumDiskBytes = diskLimit;
        store.computeFingerprints = deduplicateUploads;
        store.setDiskDirectory(diskDir);
      case (
        opRegisterScene,
        contentKey: final String contentKey,
        scene: final RasterScene scene,
      ):
        register(contentKey, scene);
      case (
        opRegisterScene,
        contentKey: final String contentKey,
        bytes: final Uint8List bytes,
        useSimd: final bool simd,
      ):
        try {
          final Uint8List utf8Json;
          if (_noWorkerArchive) {
            if (bytes.length >= 2 && bytes[0] == 0x1f && bytes[1] == 0x8b) {
              throw const FormatException(
                'Compressed scene payload must be decoded before worker registration',
              );
            }
            utf8Json = bytes;
          } else {
            utf8Json = decodeLottieBytes(bytes);
          }
          register(
            contentKey,
            RasterScene.compileBytes(
              utf8Json,
              FastLottieOptions(useSimd: simd),
            ),
          );
        } catch (error) {
          if (failedScenes.length >= maxWorkerScenes) {
            failedScenes.remove(failedScenes.keys.first);
          }
          failedScenes[contentKey] = error.toString();
        }
      case (
        opRenderFrame,
        requestId: final int reqId,
        entryKey: final String entryKey,
        contentKey: final String contentKey,
        frame: final double frame,
        frameIndex: final int frameIndex,
        width: final int width,
        height: final int height,
        totalFrames: final int totalFrames,
        poster: final bool poster,
      ):
        try {
          touchSceneEntry(contentKey, entryKey, totalFrames, poster: poster);
          final pxCount = width * height;
          final frameByteLen = pxCount << 2;
          final Uint8List dstBytes;
          if (_isWasm) {
            dstBytes = ensureWasmFrameBytes(frameByteLen);
          } else {
            ensurePixels(pxCount);
            dstBytes = pixelBytes(pxCount);
          }

          final cacheHit = store.tryReadFrame(
            entryKey: entryKey,
            width: width,
            height: height,
            totalFrames: totalFrames,
            poster: poster,
            frameIndex: frameIndex,
            dstBgra: dstBytes,
          );

          void sendReady({
            required Uint8List bytes,
            required bool vectorRendered,
            required int entryDiskBytes,
            required int renderMicros,
            required int kernelCalls,
            required int geometryCopyBytes,
            required int fpHi,
            required int fpLo,
          }) {
            final packed = _isWasm
                ? (Uint8List(frameByteLen)..setRange(0, frameByteLen, bytes))
                : packBytesForIsolate(bytes);
            endpoint.send((
              repFrameReady,
              requestId: reqId,
              entryKey: entryKey,
              pixels: packed,
              vectorRendered: vectorRendered,
              entryDiskBytes: entryDiskBytes,
              workerRamBytes: store.ramBytes,
              renderMicros: renderMicros,
              kernelCalls: kernelCalls,
              geometryCopyBytes: geometryCopyBytes,
              transferBytes: frameByteLen,
              fpHi: fpHi,
              fpLo: fpLo,
            ));
            recordPixelUse(pxCount);
            releaseSceneIfCached(
              contentKey,
              entryKey,
              totalFrames,
              poster: poster,
            );
          }

          if (cacheHit) {
            sendReady(
              bytes: dstBytes,
              vectorRendered: false,
              entryDiskBytes: -1,
              renderMicros: 0,
              kernelCalls: 0,
              geometryCopyBytes: 0,
              fpHi: store.lastFrameFpHi,
              fpLo: store.lastFrameFpLo,
            );
            return;
          }

          final scene = scenes.remove(contentKey);
          if (scene == null) {
            reportMissing(reqId, contentKey);
            return;
          }
          scenes[contentKey] = scene;

          final useCanon =
              !poster &&
              totalFrames > 1 &&
              scene.hasCanonicalSourceFrames &&
              ((frame - frameIndex) - scene.start).abs() < 1e-9 &&
              frameIndex >= 0 &&
              frameIndex < totalFrames;
          final canonIdx = useCanon
              ? scene.canonicalSourceFrame(frameIndex, totalFrames)
              : frameIndex;

          if (canonIdx != frameIndex &&
              store.tryReadFrame(
                entryKey: entryKey,
                width: width,
                height: height,
                totalFrames: totalFrames,
                poster: poster,
                frameIndex: canonIdx,
                dstBgra: dstBytes,
              )) {
            final aliased = store.aliasFrame(
              entryKey: entryKey,
              width: width,
              height: height,
              totalFrames: totalFrames,
              poster: poster,
              fromFrameIndex: canonIdx,
              toFrameIndex: frameIndex,
            );
            final fpHi = aliased.aliased ? aliased.fpHi : store.lastFrameFpHi;
            final fpLo = aliased.aliased ? aliased.fpLo : store.lastFrameFpLo;
            sendReady(
              bytes: dstBytes,
              vectorRendered: false,
              entryDiskBytes: aliased.entryDiskBytes > 0
                  ? aliased.entryDiskBytes
                  : -1,
              renderMicros: 0,
              kernelCalls: 0,
              geometryCopyBytes: 0,
              fpHi: fpHi,
              fpLo: fpLo,
            );
            return;
          }

          if (_isWasm) ensurePixels(pxCount);
          final renderFrame = canonIdx != frameIndex
              ? scene.start + canonIdx
              : frame;
          final startedMicros = fastlottieTelemetryEnabled
              ? telemetryClock!.elapsedMicroseconds
              : 0;
          final beforeNative = fastlottieTelemetryEnabled
              ? readNativeKernelTelemetry()
              : const (calls: 0, copiedBytes: 0);
          final beforeGeometryCalls = fastlottieTelemetryEnabled
              ? nativeGeometryKernelCalls
              : 0;
          renderSceneSoftware(scene, renderFrame, pixels, width, height, ws);
          final telemetry = fastlottieTelemetryEnabled
              ? frameTelemetry(startedMicros, beforeNative, beforeGeometryCalls)
              : const (0, 0, 0);
          final Uint8List renderedBytes;
          if (_isWasm) {
            _unpackU32ToU8(pixels.typedList, pxCount, dstBytes);
            renderedBytes = dstBytes;
          } else {
            renderedBytes = pixelBytes(pxCount);
          }
          final stored = store.storeFrame(
            entryKey: entryKey,
            width: width,
            height: height,
            totalFrames: totalFrames,
            poster: poster,
            frameIndex: canonIdx,
            srcBgra: renderedBytes,
            scratch: lz4,
          );
          var entryDiskBytes = stored.entryDiskBytes;
          if (canonIdx != frameIndex) {
            final aliased = store.aliasFrame(
              entryKey: entryKey,
              width: width,
              height: height,
              totalFrames: totalFrames,
              poster: poster,
              fromFrameIndex: canonIdx,
              toFrameIndex: frameIndex,
            );
            if (aliased.entryDiskBytes > entryDiskBytes) {
              entryDiskBytes = aliased.entryDiskBytes;
            }
          }
          sendReady(
            bytes: renderedBytes,
            vectorRendered: true,
            entryDiskBytes: entryDiskBytes,
            renderMicros: telemetry.$1,
            kernelCalls: telemetry.$2,
            geometryCopyBytes: telemetry.$3,
            fpHi: stored.fpHi,
            fpLo: stored.fpLo,
          );
        } catch (error) {
          endpoint.send((
            repFrameError,
            requestId: reqId,
            message: error.toString(),
          ));
        }
      case (
        opRenderStrip,
        requestId: final int reqId,
        entryKey: final String entryKey,
        contentKey: final String contentKey,
        stripStart: final int stripStart,
        stripCount: final int stripCount,
        startFrame: final double startFrame,
        frameStep: final double frameStep,
        width: final int width,
        height: final int height,
        totalFrames: final int totalFrames,
        poster: final bool poster,
      ):
        renderStripJob(
          reqId: reqId,
          entryKey: entryKey,
          contentKey: contentKey,
          stripStart: stripStart,
          stripCount: stripCount,
          startFrame: startFrame,
          frameStep: frameStep,
          width: width,
          height: height,
          totalFrames: totalFrames,
          poster: poster,
          cancelSlot: -1,
          cancelToken: 0,
        );
      case (
        opRenderStripNative,
        requestId: final int reqId,
        entryKey: final String entryKey,
        contentKey: final String contentKey,
        stripStart: final int stripStart,
        stripCount: final int stripCount,
        startFrame: final double startFrame,
        frameStep: final double frameStep,
        width: final int width,
        height: final int height,
        totalFrames: final int totalFrames,
        poster: final bool poster,
        cancelSlot: final int cancelSlot,
        cancelToken: final int cancelToken,
      ):
        renderStripJob(
          reqId: reqId,
          entryKey: entryKey,
          contentKey: contentKey,
          stripStart: stripStart,
          stripCount: stripCount,
          startFrame: startFrame,
          frameStep: frameStep,
          width: width,
          height: height,
          totalFrames: totalFrames,
          poster: poster,
          cancelSlot: cancelSlot,
          cancelToken: cancelToken,
        );
      case (opDeleteDisk, entryKey: final String entryKey):
        store.deleteDiskEntry(entryKey);
        store.evictEntryRam(entryKey);
        for (final entries in sceneEntries.values) {
          entries.remove(entryKey);
        }
        endpoint.send((
          repDeleted,
          entryKey: entryKey,
          workerRamBytes: store.ramBytes,
        ));
      case (opClearMem,):
        store.clearRam();
        store.closeOpenFiles();
        store.shrinkScratch();
        scenes.clear();
        sceneEntries.clear();
        sceneTouchCounts.clear();
        failedScenes.clear();
        ws.resetCaches();
        ws.trimScratch(aggressive: true);
        lz4.shrinkScratch();
        smallPixelStreak = 0;
        if (pixels.typedList.length > defaultPixelCap) {
          pixels.reallocate(defaultPixelCap, 0);
        }
        if (_isWasm) {
          wasmFrameBytes = Uint8List(0);
          wasmStripBytes = Uint8List(0);
          wasmSlotPixels?.dispose();
          wasmSlotPixels = null;
        }
        endpoint.send((
          repDeleted,
          entryKey: '',
          workerRamBytes: store.ramBytes,
        ));
    }
  });
}
