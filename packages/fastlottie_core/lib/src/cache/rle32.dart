import 'dart:typed_data';

const _isWeb = bool.fromEnvironment('dart.library.js_interop');
const _isWasm = bool.fromEnvironment('dart.tool.dart2wasm');
const _isJs = _isWeb && !_isWasm;

@pragma('vm:prefer-inline')
@pragma('wasm:prefer-inline')
int _mul32(int a, int b) {
  if (_isJs) {
    final lo = (a & 0xFFFF) * b;
    final hi = (((a >>> 16) * b) & 0xFFFF) << 16;
    return (lo + hi) & 0xFFFFFFFF;
  }
  return (a * b) & 0xFFFFFFFF;
}

@pragma('vm:prefer-inline')
@pragma('wasm:prefer-inline')
int _rotl32(int x, int r) {
  if (_isJs) {
    return (((x << r) & 0xFFFFFFFF) | ((x & 0xFFFFFFFF) >>> (32 - r))) &
        0xFFFFFFFF;
  }
  final u = x & 0xFFFFFFFF;
  return ((u << r) | (u >>> (32 - r))) & 0xFFFFFFFF;
}

/// FLR32: 32-bit aligned pixel Run-Length Encoding for fast L1 RAM caching.
///
/// Stream of `uint32` words encoding `cropW * cropH` BGRA8888 pixels:
/// - `op = 0` (`tag >>> 30 == 0`): `count = tag & 0x3FFFFFFF` zero pixels.
/// - `op = 1` (`tag >>> 30 == 1`): `count` copies of the following `uint32` pixel.
/// - `op = 2` (`tag >>> 30 == 2`): `count` verbatim literal `uint32` pixels.
///
/// All operations avoid `TypedData.fillRange` (which is 10x-195x slower than
/// chunked `setRange` / WasmGC `array.copy` on `dart2wasm`) and keep private
/// monomorphic scratch buffers so `dart2wasm` stays 100% monomorphic.
final class Rle32Codec {
  static const int tagZero = 0x00000000;
  static const int tagRepeat = 0x40000000;
  static const int tagLiteral = 0x80000000;
  static const int countMask = 0x3FFFFFFF;

  static const int _zeroChunkWords = 16384;
  static const int _zeroChunkBytes = 65536;
  static final Uint32List _zeroWords = Uint32List(_zeroChunkWords);
  static final Uint8List _zeroBytes = Uint8List(_zeroChunkBytes);

  // Private monomorphic U8List scratch buffer for dart2wasm direct-to-bytes
  // FLR32 decoding (direct WasmArray<WasmI8> access, zero virtual dispatch).
  static Uint8List _wasmBytesScratch = Uint8List(0);

  /// Releases oversized static dart2wasm scratch buffers above [targetBytes].
  static void shrinkWasmScratch([int targetBytes = 0]) {
    if (_wasmBytesScratch.length > targetBytes) {
      _wasmBytesScratch = Uint8List(0);
    }
  }

  static Uint8List _ensureWasmBytesScratch(int neededBytes) {
    if (_wasmBytesScratch.length >= neededBytes) return _wasmBytesScratch;
    var next = _wasmBytesScratch.isEmpty ? 262144 : _wasmBytesScratch.length;
    while (next < neededBytes) {
      next *= 2;
    }
    return _wasmBytesScratch = Uint8List(next);
  }

  /// Fast zero-fill for `Uint32List` slices using chunked `setRange`
  /// (`memmove` on VM, `array.copy` on dart2wasm, `TypedArray.set` on dart2js).
  static void zeroFillU32(Uint32List dst, int start, int count) {
    if (count <= 0) return;
    if (count <= 8) {
      final end = start + count;
      for (var i = start; i < end; i++) {
        dst[i] = 0;
      }
      return;
    }
    final zero = _zeroWords;
    final end = start + count;
    var off = start;
    while (off < end) {
      final next = off + _zeroChunkWords;
      dst.setRange(off, next < end ? next : end, zero);
      off = next;
    }
  }

  /// Fast zero-fill for `Uint8List` slices using chunked `setRange`.
  static void zeroFillBytes(Uint8List dst, int start, int count) {
    if (count <= 0) return;
    if (count <= 16) {
      final end = start + count;
      for (var i = start; i < end; i++) {
        dst[i] = 0;
      }
      return;
    }
    final zero = _zeroBytes;
    final end = start + count;
    var off = start;
    while (off < end) {
      final next = off + _zeroChunkBytes;
      dst.setRange(off, next < end ? next : end, zero);
      off = next;
    }
  }

  @pragma('vm:prefer-inline')
  @pragma('wasm:prefer-inline')
  static void _repeatFillU32(Uint32List dst, int start, int count, int pixel) {
    if (count <= 12) {
      final end = start + count;
      for (var i = start; i < end; i++) {
        dst[i] = pixel;
      }
      return;
    }
    dst[start] = pixel;
    dst[start + 1] = pixel;
    dst[start + 2] = pixel;
    dst[start + 3] = pixel;
    dst[start + 4] = pixel;
    dst[start + 5] = pixel;
    dst[start + 6] = pixel;
    dst[start + 7] = pixel;
    var done = 8;
    while (done < count) {
      final rem = count - done;
      final n = done < rem ? done : rem;
      dst.setRange(start + done, start + done + n, dst, start);
      done += n;
    }
  }

  @pragma('vm:prefer-inline')
  @pragma('wasm:prefer-inline')
  static void _repeatFillBytes(
    Uint8List dst,
    int byteStart,
    int pxCount,
    int pixel,
  ) {
    final b0 = pixel & 0xFF;
    final b1 = (pixel >>> 8) & 0xFF;
    final b2 = (pixel >>> 16) & 0xFF;
    final b3 = (pixel >>> 24) & 0xFF;
    final totalBytes = pxCount << 2;
    if (pxCount <= 8) {
      var bp = byteStart;
      final end = byteStart + totalBytes;
      while (bp < end) {
        dst[bp] = b0;
        dst[bp + 1] = b1;
        dst[bp + 2] = b2;
        dst[bp + 3] = b3;
        bp += 4;
      }
      return;
    }
    for (var k = 0; k < 16; k += 4) {
      dst[byteStart + k] = b0;
      dst[byteStart + k + 1] = b1;
      dst[byteStart + k + 2] = b2;
      dst[byteStart + k + 3] = b3;
    }
    var done = 16;
    while (done < totalBytes) {
      final rem = totalBytes - done;
      final n = done < rem ? done : rem;
      dst.setRange(byteStart + done, byteStart + done + n, dst, byteStart);
      done += n;
    }
  }

  @pragma('vm:unsafe:no-bounds-checks')
  @pragma('vm:unsafe:no-interrupts')
  static (int, int) _fingerprintRowUnchecked(
    Uint32List src,
    int rowStart,
    int rowEnd,
    int h1,
    int h2,
  ) {
    for (var i = rowStart; i < rowEnd; i++) {
      final w = src[i];
      final t1 = (h1 + w * 0xC2B2AE3D) & 0xFFFFFFFF;
      h1 = (((t1 << 17) | (t1 >>> 15)) * 0x27D4EB2F) & 0xFFFFFFFF;
      final t2 = (h2 ^ (w * 0x165667B1)) & 0xFFFFFFFF;
      h2 = (((t2 << 13) | (t2 >>> 19)) * 0x85EBCA6B) & 0xFFFFFFFF;
    }
    return (h1, h2);
  }

  @pragma('vm:unsafe:no-bounds-checks')
  @pragma('vm:unsafe:no-interrupts')
  static int _scanZeroRunUnchecked(Uint32List src, int q, int rowEnd) {
    final end4 = rowEnd - 3;
    while (q < end4) {
      if (((src[q] | src[q + 1]) | (src[q + 2] | src[q + 3])) != 0) break;
      q += 4;
    }
    while (q < rowEnd && src[q] == 0) {
      q++;
    }
    return q;
  }

  @pragma('vm:unsafe:no-bounds-checks')
  @pragma('vm:unsafe:no-interrupts')
  static int _scanRepeatRunUnchecked(Uint32List src, int q, int rowEnd, int v) {
    final end4 = rowEnd - 3;
    while (q < end4) {
      if (src[q] != v ||
          src[q + 1] != v ||
          src[q + 2] != v ||
          src[q + 3] != v) {
        break;
      }
      q += 4;
    }
    while (q < rowEnd && src[q] == v) {
      q++;
    }
    return q;
  }

  /// Canonical 64-bit fingerprint over `(fullW, fullH, cropRect, croppedPixels)`.
  ///
  /// Bit-exact with `fastlottie_fingerprint_cropped_u32` in `fastlottie_cache.c`.
  static (int, int) fingerprintCropped(
    Uint32List? src,
    int srcBaseOffset,
    int srcStride,
    int fullW,
    int fullH,
    int cropX,
    int cropY,
    int cropW,
    int cropH,
  ) {
    var h1 =
        (0x9E3779B1 ^ ((fullW & 0xFFFF) | ((fullH & 0xFFFF) << 16))) &
        0xFFFFFFFF;
    var h2 =
        (0x85EBCA77 ^ ((cropX & 0xFFFF) | ((cropY & 0xFFFF) << 16))) &
        0xFFFFFFFF;
    final dims = ((cropW & 0xFFFF) | ((cropH & 0xFFFF) << 16)) & 0xFFFFFFFF;
    h1 = _mul32(
      _rotl32((h1 + _mul32(dims, 0xC2B2AE3D)) & 0xFFFFFFFF, 13),
      0x27D4EB2F,
    );
    h2 = _mul32(
      _rotl32((h2 + _mul32(dims, 0x165667B1)) & 0xFFFFFFFF, 17),
      0x9E3779B1,
    );
    if (src != null && cropW > 0 && cropH > 0) {
      if (_isJs) {
        for (var y = 0; y < cropH; y++) {
          final rowStart = srcBaseOffset + (cropY + y) * srcStride + cropX;
          final rowEnd = rowStart + cropW;
          for (var i = rowStart; i < rowEnd; i++) {
            final w = src[i];
            h1 = _mul32(
              _rotl32((h1 + _mul32(w, 0xC2B2AE3D)) & 0xFFFFFFFF, 17),
              0x27D4EB2F,
            );
            h2 = _mul32(
              _rotl32((h2 ^ _mul32(w, 0x165667B1)) & 0xFFFFFFFF, 13),
              0x85EBCA6B,
            );
          }
        }
      } else {
        final firstRow = srcBaseOffset + cropY * srcStride + cropX;
        final lastEnd =
            srcBaseOffset + (cropY + cropH - 1) * srcStride + cropX + cropW;
        if (firstRow >= 0 && lastEnd <= src.length) {
          for (var y = 0; y < cropH; y++) {
            final rowStart = srcBaseOffset + (cropY + y) * srcStride + cropX;
            (h1, h2) = _fingerprintRowUnchecked(
              src,
              rowStart,
              rowStart + cropW,
              h1,
              h2,
            );
          }
        } else {
          for (var y = 0; y < cropH; y++) {
            final rowStart = srcBaseOffset + (cropY + y) * srcStride + cropX;
            final rowEnd = rowStart + cropW;
            for (var i = rowStart; i < rowEnd; i++) {
              final w = src[i];
              final t1 = (h1 + w * 0xC2B2AE3D) & 0xFFFFFFFF;
              h1 = (((t1 << 17) | (t1 >>> 15)) * 0x27D4EB2F) & 0xFFFFFFFF;
              final t2 = (h2 ^ (w * 0x165667B1)) & 0xFFFFFFFF;
              h2 = (((t2 << 13) | (t2 >>> 19)) * 0x85EBCA6B) & 0xFFFFFFFF;
            }
          }
        }
      }
    }
    return _finishFingerprint(h1, h2);
  }

  static (int, int) _finishFingerprint(int h1, int h2) {
    h1 ^= h1 >>> 15;
    h1 = _mul32(h1, 0x85EBCA77);
    h1 ^= h1 >>> 13;
    h1 = _mul32(h1, 0xC2B2AE3D);
    h1 ^= h1 >>> 16;

    h2 ^= h2 >>> 16;
    h2 = _mul32(h2, 0xC2B2AE3D);
    h2 ^= h2 >>> 13;
    h2 = _mul32(h2, 0x27D4EB2F);
    h2 ^= h2 >>> 15;

    if (h1 == 0 && h2 == 0) h2 = 1;
    return (h1 & 0xFFFFFFFF, h2 & 0xFFFFFFFF);
  }

  /// Encodes `src` sub-rect `[cropY..cropY+cropH) × [cropX..cropX+cropW)` into
  /// `dst[0 .. dstCapWords)`, optionally computing the canonical 64-bit
  /// fingerprint in the same row pass.
  ///
  /// Returns `writtenWords = -1` if the encoded stream would not be strictly
  /// smaller than `cropW * cropH` words (caller stores raw cropped `Uint32List`).
  static ({int writtenWords, int fpHi, int fpLo}) encodeCropped(
    Uint32List src,
    int srcBaseOffset,
    int srcStride,
    int fullW,
    int fullH,
    int cropX,
    int cropY,
    int cropW,
    int cropH,
    Uint32List dst,
    int dstCapWords, {
    required bool computeFp,
  }) {
    final cropPixels = cropW * cropH;
    final limit = dstCapWords < cropPixels ? dstCapWords : cropPixels;

    var h1 = 0;
    var h2 = 0;
    if (computeFp) {
      h1 =
          (0x9E3779B1 ^ ((fullW & 0xFFFF) | ((fullH & 0xFFFF) << 16))) &
          0xFFFFFFFF;
      h2 =
          (0x85EBCA77 ^ ((cropX & 0xFFFF) | ((cropY & 0xFFFF) << 16))) &
          0xFFFFFFFF;
      final dims = ((cropW & 0xFFFF) | ((cropH & 0xFFFF) << 16)) & 0xFFFFFFFF;
      h1 = _mul32(
        _rotl32((h1 + _mul32(dims, 0xC2B2AE3D)) & 0xFFFFFFFF, 13),
        0x27D4EB2F,
      );
      h2 = _mul32(
        _rotl32((h2 + _mul32(dims, 0x165667B1)) & 0xFFFFFFFF, 17),
        0x9E3779B1,
      );
    }

    var out = 0;
    var lastOp = -1;
    var lastTagPos = -1;
    var lastRepPixel = 0;
    var aborted = false;

    for (var y = 0; y < cropH; y++) {
      final rowStart = srcBaseOffset + (cropY + y) * srcStride + cropX;
      final rowEnd = rowStart + cropW;
      if (computeFp) {
        if (_isJs) {
          for (var i = rowStart; i < rowEnd; i++) {
            final w = src[i];
            h1 = _mul32(
              _rotl32((h1 + _mul32(w, 0xC2B2AE3D)) & 0xFFFFFFFF, 17),
              0x27D4EB2F,
            );
            h2 = _mul32(
              _rotl32((h2 ^ _mul32(w, 0x165667B1)) & 0xFFFFFFFF, 13),
              0x85EBCA6B,
            );
          }
        } else if (rowStart >= 0 && rowEnd <= src.length) {
          (h1, h2) = _fingerprintRowUnchecked(src, rowStart, rowEnd, h1, h2);
        } else {
          for (var i = rowStart; i < rowEnd; i++) {
            final w = src[i];
            final t1 = (h1 + w * 0xC2B2AE3D) & 0xFFFFFFFF;
            h1 = (((t1 << 17) | (t1 >>> 15)) * 0x27D4EB2F) & 0xFFFFFFFF;
            final t2 = (h2 ^ (w * 0x165667B1)) & 0xFFFFFFFF;
            h2 = (((t2 << 13) | (t2 >>> 19)) * 0x85EBCA6B) & 0xFFFFFFFF;
          }
        }
      }
      if (!aborted) {
        final rowSafe = rowStart >= 0 && rowEnd <= src.length;
        var p = rowStart;
        while (p < rowEnd) {
          final v = src[p];
          if (v == 0) {
            final q = rowSafe
                ? _scanZeroRunUnchecked(src, p + 1, rowEnd)
                : () {
                    var idx = p + 1;
                    while (idx < rowEnd && src[idx] == 0) {
                      idx++;
                    }
                    return idx;
                  }();
            final run = q - p;
            if (run >= 2 || (lastOp != 2 && run >= 1)) {
              if (lastOp == 0) {
                dst[lastTagPos] = dst[lastTagPos] + run;
              } else {
                if (out + 1 >= limit) {
                  aborted = true;
                  break;
                }
                lastTagPos = out;
                dst[out++] = run;
                lastOp = 0;
              }
              p = q;
              continue;
            }
          } else if (p + 2 < rowEnd && src[p + 1] == v && src[p + 2] == v) {
            final q = rowSafe
                ? _scanRepeatRunUnchecked(src, p + 3, rowEnd, v)
                : () {
                    var idx = p + 3;
                    while (idx < rowEnd && src[idx] == v) {
                      idx++;
                    }
                    return idx;
                  }();
            final run = q - p;
            if (lastOp == 1 && lastRepPixel == v) {
              dst[lastTagPos] = dst[lastTagPos] + run;
            } else {
              if (out + 2 >= limit) {
                aborted = true;
                break;
              }
              lastTagPos = out;
              dst[out++] = tagRepeat | run;
              dst[out++] = v;
              lastOp = 1;
              lastRepPixel = v;
            }
            p = q;
            continue;
          }

          final litStart = p;
          p++;
          while (p < rowEnd) {
            final cur = src[p];
            if (cur == 0) {
              if (p + 1 < rowEnd && src[p + 1] == 0) break;
            } else if (p + 2 < rowEnd &&
                src[p + 1] == cur &&
                src[p + 2] == cur) {
              break;
            }
            p++;
          }
          final litLen = p - litStart;
          if (lastOp == 2) {
            if (out + litLen >= limit) {
              aborted = true;
              break;
            }
            dst[lastTagPos] = dst[lastTagPos] + litLen;
            if (litLen <= 8) {
              for (var k = 0; k < litLen; k++) {
                dst[out + k] = src[litStart + k];
              }
            } else {
              dst.setRange(out, out + litLen, src, litStart);
            }
            out += litLen;
          } else {
            if (out + 1 + litLen >= limit) {
              aborted = true;
              break;
            }
            lastTagPos = out;
            dst[out++] = tagLiteral | litLen;
            if (litLen <= 8) {
              for (var k = 0; k < litLen; k++) {
                dst[out + k] = src[litStart + k];
              }
            } else {
              dst.setRange(out, out + litLen, src, litStart);
            }
            out += litLen;
            lastOp = 2;
          }
        }
      }
    }

    final (fpHi, fpLo) = computeFp ? _finishFingerprint(h1, h2) : (0, 0);
    final written = (aborted || out >= cropPixels) ? -1 : out;
    return (writtenWords: written, fpHi: fpHi, fpLo: fpLo);
  }

  /// Decodes an FLR32 stream directly into `[dstY..dstY+cropH) × [dstX..dstX+cropW)`
  /// inside `dst` starting at `dstBaseOffset` with row stride `dstStride`.
  ///
  /// When [skipZeroRuns] is true, caller guarantees the target sub-rect is
  /// already zero-initialized so `op == 0` advances without writing memory.
  static bool decodeStrided(
    Uint32List src,
    int srcWords,
    Uint32List dst,
    int dstBaseOffset,
    int dstStride,
    int dstX,
    int dstY,
    int cropW,
    int cropH, {
    bool skipZeroRuns = false,
  }) {
    if (srcWords <= 0 ||
        srcWords > src.length ||
        dstBaseOffset < 0 ||
        dstX < 0 ||
        dstY < 0 ||
        cropW <= 0 ||
        cropH <= 0 ||
        dstStride < dstX + cropW ||
        dstBaseOffset + (dstY + cropH - 1) * dstStride + dstX + cropW >
            dst.length) {
      return false;
    }
    final totalPixels = cropW * cropH;
    final startOff = dstBaseOffset + dstY * dstStride + dstX;

    // Contiguous fast path (zero row-splitting).
    if (dstX == 0 && dstStride == cropW) {
      var ip = 0;
      var out = 0;
      while (ip < srcWords) {
        final tag = src[ip++];
        final op = tag >>> 30;
        final count = tag & countMask;
        if (count <= 0 || count > totalPixels - out) return false;
        final dp = startOff + out;
        if (op == 0) {
          if (!skipZeroRuns) zeroFillU32(dst, dp, count);
        } else if (op == 1) {
          if (ip >= srcWords) return false;
          _repeatFillU32(dst, dp, count, src[ip++]);
        } else if (op == 2) {
          if (count > srcWords - ip) return false;
          if (count <= 8) {
            for (var k = 0; k < count; k++) {
              dst[dp + k] = src[ip + k];
            }
          } else {
            dst.setRange(dp, dp + count, src, ip);
          }
          ip += count;
        } else {
          return false;
        }
        out += count;
      }
      return out == totalPixels;
    }

    // Strided path directly into union strip slot.
    final rowGap = dstStride - cropW;
    var ip = 0;
    var produced = 0;
    var col = 0;
    var dp = startOff;
    while (ip < srcWords) {
      final tag = src[ip++];
      final op = tag >>> 30;
      var rem = tag & countMask;
      if (rem <= 0 || rem > totalPixels - produced) return false;
      if (op == 0) {
        produced += rem;
        if (skipZeroRuns) {
          final nextCol = col + rem;
          if (nextCol < cropW) {
            col = nextCol;
            dp += rem;
          } else {
            final rows = nextCol ~/ cropW;
            final newCol = nextCol - rows * cropW;
            dp += rem + rows * rowGap;
            col = newCol;
          }
        } else {
          while (rem > 0) {
            final rowRem = cropW - col;
            final n = rem < rowRem ? rem : rowRem;
            zeroFillU32(dst, dp, n);
            dp += n;
            col += n;
            rem -= n;
            if (col == cropW) {
              col = 0;
              dp += rowGap;
            }
          }
        }
      } else if (op == 1) {
        if (ip >= srcWords) return false;
        final pixel = src[ip++];
        produced += rem;
        while (rem > 0) {
          final rowRem = cropW - col;
          final n = rem < rowRem ? rem : rowRem;
          _repeatFillU32(dst, dp, n, pixel);
          dp += n;
          col += n;
          rem -= n;
          if (col == cropW) {
            col = 0;
            dp += rowGap;
          }
        }
      } else if (op == 2) {
        if (rem > srcWords - ip) return false;
        produced += rem;
        while (rem > 0) {
          final rowRem = cropW - col;
          final n = rem < rowRem ? rem : rowRem;
          if (n <= 8) {
            for (var k = 0; k < n; k++) {
              dst[dp + k] = src[ip + k];
            }
          } else {
            dst.setRange(dp, dp + n, src, ip);
          }
          ip += n;
          dp += n;
          col += n;
          rem -= n;
          if (col == cropW) {
            col = 0;
            dp += rowGap;
          }
        }
      } else {
        return false;
      }
    }
    return produced == totalPixels;
  }

  /// Decodes an FLR32 stream directly into a BGRA8888 `Uint8List` sub-rectangle
  /// `[dstY..dstY+cropH) × [dstX..dstX+cropW)` (pixel coordinates) without
  /// touching an intermediate `Uint32List` or running a full-frame unpack pass.
  ///
  /// On `dart2wasm`, decodes into a private monomorphic `Uint8List` scratch
  /// buffer and copies once into [dstBytes] via WasmGC `array.copy`.
  static bool decodeStridedToBytes(
    Uint32List src,
    int srcWords,
    Uint8List dstBytes,
    int dstBasePx,
    int dstStridePx,
    int dstX,
    int dstY,
    int cropW,
    int cropH, {
    int totalDstBytes = 0,
    bool preZeroTotal = false,
    bool skipZeroRuns = false,
  }) {
    if (srcWords <= 0 ||
        srcWords > src.length ||
        dstBasePx < 0 ||
        dstX < 0 ||
        dstY < 0 ||
        cropW <= 0 ||
        cropH <= 0 ||
        dstStridePx < dstX + cropW) {
      return false;
    }
    final lastByte =
        (dstBasePx + (dstY + cropH - 1) * dstStridePx + dstX + cropW) << 2;
    if (lastByte > dstBytes.length) return false;

    if (_isWasm && totalDstBytes > 0 && dstBasePx == 0) {
      final mono = _ensureWasmBytesScratch(totalDstBytes);
      if (preZeroTotal) {
        zeroFillBytes(mono, 0, totalDstBytes);
      }
      final ok = _decodeStridedToBytesCore(
        src,
        srcWords,
        mono,
        0,
        dstStridePx,
        dstX,
        dstY,
        cropW,
        cropH,
        skipZeroRuns: preZeroTotal || skipZeroRuns,
      );
      if (ok) {
        dstBytes.setRange(0, totalDstBytes, mono);
      }
      return ok;
    }

    if (preZeroTotal && totalDstBytes > 0) {
      zeroFillBytes(dstBytes, dstBasePx << 2, totalDstBytes);
    }
    return _decodeStridedToBytesCore(
      src,
      srcWords,
      dstBytes,
      dstBasePx,
      dstStridePx,
      dstX,
      dstY,
      cropW,
      cropH,
      skipZeroRuns: preZeroTotal || skipZeroRuns,
    );
  }

  /// Copies a raw cropped `Uint32List` (`cropW × cropH`) directly into a
  /// strided `Uint8List` sub-rectangle on `dart2wasm` using the monomorphic
  /// scratch buffer.
  static void unpackRawCroppedToBytes(
    Uint32List src,
    Uint8List dstBytes,
    int dstBasePx,
    int dstStridePx,
    int dstX,
    int dstY,
    int cropW,
    int cropH, {
    int totalDstBytes = 0,
    bool preZeroTotal = false,
  }) {
    final Uint8List target;
    final bool copyBack;
    if (_isWasm && totalDstBytes > 0 && dstBasePx == 0) {
      target = _ensureWasmBytesScratch(totalDstBytes);
      copyBack = true;
    } else {
      target = dstBytes;
      copyBack = false;
    }
    if (preZeroTotal && totalDstBytes > 0) {
      zeroFillBytes(target, copyBack ? 0 : (dstBasePx << 2), totalDstBytes);
    }
    final basePx = copyBack ? 0 : dstBasePx;
    var sp = 0;
    for (var y = 0; y < cropH; y++) {
      var bp = (basePx + (dstY + y) * dstStridePx + dstX) << 2;
      for (var x = 0; x < cropW; x++) {
        final v = src[sp++];
        target[bp] = v;
        target[bp + 1] = v >>> 8;
        target[bp + 2] = v >>> 16;
        target[bp + 3] = v >>> 24;
        bp += 4;
      }
    }
    if (copyBack) {
      dstBytes.setRange(0, totalDstBytes, target);
    }
  }

  static bool _decodeStridedToBytesCore(
    Uint32List src,
    int srcWords,
    Uint8List dst,
    int dstBasePx,
    int dstStridePx,
    int dstX,
    int dstY,
    int cropW,
    int cropH, {
    required bool skipZeroRuns,
  }) {
    final totalPixels = cropW * cropH;
    final startPx = dstBasePx + dstY * dstStridePx + dstX;

    if (dstX == 0 && dstStridePx == cropW) {
      var ip = 0;
      var out = 0;
      while (ip < srcWords) {
        final tag = src[ip++];
        final op = tag >>> 30;
        final count = tag & countMask;
        if (count <= 0 || count > totalPixels - out) return false;
        final bp = (startPx + out) << 2;
        if (op == 0) {
          if (!skipZeroRuns) zeroFillBytes(dst, bp, count << 2);
        } else if (op == 1) {
          if (ip >= srcWords) return false;
          _repeatFillBytes(dst, bp, count, src[ip++]);
        } else if (op == 2) {
          if (count > srcWords - ip) return false;
          var p = bp;
          final endIp = ip + count;
          while (ip < endIp) {
            final v = src[ip++];
            dst[p] = v;
            dst[p + 1] = v >>> 8;
            dst[p + 2] = v >>> 16;
            dst[p + 3] = v >>> 24;
            p += 4;
          }
        } else {
          return false;
        }
        out += count;
      }
      return out == totalPixels;
    }

    final rowGapBytes = (dstStridePx - cropW) << 2;
    var ip = 0;
    var produced = 0;
    var col = 0;
    var bp = startPx << 2;
    while (ip < srcWords) {
      final tag = src[ip++];
      final op = tag >>> 30;
      var rem = tag & countMask;
      if (rem <= 0 || rem > totalPixels - produced) return false;
      if (op == 0) {
        produced += rem;
        if (skipZeroRuns) {
          final nextCol = col + rem;
          if (nextCol < cropW) {
            col = nextCol;
            bp += rem << 2;
          } else {
            final rows = nextCol ~/ cropW;
            final newCol = nextCol - rows * cropW;
            bp += (rem << 2) + rows * rowGapBytes;
            col = newCol;
          }
        } else {
          while (rem > 0) {
            final rowRem = cropW - col;
            final n = rem < rowRem ? rem : rowRem;
            zeroFillBytes(dst, bp, n << 2);
            bp += n << 2;
            col += n;
            rem -= n;
            if (col == cropW) {
              col = 0;
              bp += rowGapBytes;
            }
          }
        }
      } else if (op == 1) {
        if (ip >= srcWords) return false;
        final pixel = src[ip++];
        produced += rem;
        while (rem > 0) {
          final rowRem = cropW - col;
          final n = rem < rowRem ? rem : rowRem;
          _repeatFillBytes(dst, bp, n, pixel);
          bp += n << 2;
          col += n;
          rem -= n;
          if (col == cropW) {
            col = 0;
            bp += rowGapBytes;
          }
        }
      } else if (op == 2) {
        if (rem > srcWords - ip) return false;
        produced += rem;
        while (rem > 0) {
          final rowRem = cropW - col;
          final n = rem < rowRem ? rem : rowRem;
          final endIp = ip + n;
          while (ip < endIp) {
            final v = src[ip++];
            dst[bp] = v;
            dst[bp + 1] = v >>> 8;
            dst[bp + 2] = v >>> 16;
            dst[bp + 3] = v >>> 24;
            bp += 4;
          }
          col += n;
          rem -= n;
          if (col == cropW) {
            col = 0;
            bp += rowGapBytes;
          }
        }
      } else {
        return false;
      }
    }
    return produced == totalPixels;
  }
}
