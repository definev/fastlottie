import 'dart:typed_data';

import 'rle32.dart';

/// FLQ: Cropped QOI + Previous-Row Copy + Long-Run byte-stream codec for L1 RAM.
///
/// Bit-exact with `fastlottie_flq_encode_cropped` / `fastlottie_flq_decode_strided`
/// in `native/fastlottie_cache.c`.
///
/// Opcodes (BGRA8888 `uint32` pixels):
/// - `0x00..0x3F`: 64-entry running pixel palette index.
/// - `0x40..0x7F`: small RGB diff (`-2..1` per channel, same alpha).
/// - `0x80..0xBF`: luma diff (`dg in -32..31`, `dr-dg/db-dg in -8..7`, same alpha) + 1 byte.
/// - `0xC0..0xDD`: run of `prevPx` (`1..30`); `0xDE` + u8 (`31..286`); `0xDF` + u16 (`287..65822`).
/// - `0xE0..0xED`: previous-row copy (`2..15`); `0xEE` + u8 (`16..271`); `0xEF` + u16 (`272..65807`).
/// - `0xF0..0xFB`: transparent zero run (`1..12`, sets `prevPx = 0`); `0xFC` + u8 (`13..268`); `0xFD` + u16 (`269..65804`).
/// - `0xFE` + 3B : RGB literal (`B, G, R`, same alpha as `prevPx`).
/// - `0xFF` + 4B : RGBA literal (`B, G, R, A`).
abstract final class FlqCodec {
  @pragma('vm:prefer-inline')
  @pragma('wasm:prefer-inline')
  static int _hash(int px) {
    final b = px & 0xFF;
    final g = (px >>> 8) & 0xFF;
    final r = (px >>> 16) & 0xFF;
    final a = px >>> 24;
    return (b * 3 + g * 5 + r * 7 + a * 11) & 63;
  }

  /// Encodes `src` sub-rect `[cropY..cropY+cropH) × [cropX..cropX+cropW)` into
  /// `dst[0 .. dstCapBytes)` and optionally computes the canonical 64-bit
  /// fingerprint (identical to `Rle32Codec.fingerprintCropped`).
  ///
  /// Returns `writtenBytes = -1` if FLQ is not strictly smaller than raw bytes.
  static ({int writtenBytes, int fpHi, int fpLo}) encodeCropped(
    Uint32List src,
    int srcBaseOffset,
    int srcStride,
    int fullW,
    int fullH,
    int cropX,
    int cropY,
    int cropW,
    int cropH,
    Uint8List dst,
    int dstCapBytes, {
    required bool computeFp,
  }) {
    final cropBytes = cropW * cropH * 4;
    final rawLimit = dstCapBytes < cropBytes ? dstCapBytes : cropBytes;
    final safeLimit = rawLimit - 6;

    final index = Uint32List(64);
    var prev = 0;
    var out = 0;
    var aborted = safeLimit <= 0;

    for (var y = 0; y < cropH; y++) {
      if (aborted) break;
      final rowOff = srcBaseOffset + (cropY + y) * srcStride + cropX;
      final prevRowOff = y > 0 ? rowOff - srcStride : -1;
      var x = 0;
      while (x < cropW) {
        if (out >= safeLimit) {
          aborted = true;
          break;
        }
        final px = src[rowOff + x];

        // 1. Run of prev pixel.
        if (px == prev) {
          var q = x + 1;
          while (q < cropW && src[rowOff + q] == prev) {
            q++;
          }
          var run = q - x;
          x = q;
          while (run > 0) {
            if (out >= safeLimit) {
              aborted = true;
              break;
            }
            final chunk = run > 65822 ? 65822 : run;
            if (chunk <= 30) {
              dst[out++] = 0xC0 + (chunk - 1);
            } else if (chunk <= 286) {
              dst[out++] = 0xDE;
              dst[out++] = chunk - 31;
            } else {
              final v = chunk - 287;
              dst[out++] = 0xDF;
              dst[out++] = v & 0xFF;
              dst[out++] = v >>> 8;
            }
            run -= chunk;
          }
          if (aborted) break;
          continue;
        }

        // 2. Transparent zero run when prev != 0.
        if (px == 0) {
          var q = x + 1;
          while (q < cropW && src[rowOff + q] == 0) {
            q++;
          }
          var run = q - x;
          x = q;
          prev = 0;
          while (run > 0) {
            if (out >= safeLimit) {
              aborted = true;
              break;
            }
            final chunk = run > 65804 ? 65804 : run;
            if (chunk <= 12) {
              dst[out++] = 0xF0 + (chunk - 1);
            } else if (chunk <= 268) {
              dst[out++] = 0xFC;
              dst[out++] = chunk - 13;
            } else {
              final v = chunk - 269;
              dst[out++] = 0xFD;
              dst[out++] = v & 0xFF;
              dst[out++] = v >>> 8;
            }
            run -= chunk;
          }
          if (aborted) break;
          continue;
        }

        // 3. Previous-row vertical copy (len >= 2).
        if (prevRowOff >= 0 &&
            px == src[prevRowOff + x] &&
            x + 1 < cropW &&
            src[rowOff + x + 1] == src[prevRowOff + x + 1]) {
          var q = x + 2;
          while (q < cropW && src[rowOff + q] == src[prevRowOff + q]) {
            q++;
          }
          var run = q - x;
          prev = src[rowOff + q - 1];
          x = q;
          while (run >= 2) {
            if (out >= safeLimit) {
              aborted = true;
              break;
            }
            var chunk = run > 65807 ? 65807 : run;
            if (run - chunk == 1) chunk -= 1;
            if (chunk <= 15) {
              dst[out++] = 0xE0 + (chunk - 2);
            } else if (chunk <= 271) {
              dst[out++] = 0xEE;
              dst[out++] = chunk - 16;
            } else {
              final v = chunk - 272;
              dst[out++] = 0xEF;
              dst[out++] = v & 0xFF;
              dst[out++] = v >>> 8;
            }
            run -= chunk;
          }
          if (aborted) break;
          continue;
        }

        // 4. 64-entry running pixel palette index.
        final h = _hash(px);
        if (index[h] == px) {
          dst[out++] = h;
          prev = px;
          x++;
          continue;
        }
        index[h] = px;

        // 5. Small diff, luma diff, RGB, or RGBA literal.
        if ((px >>> 24) == (prev >>> 24)) {
          final db = (px & 0xFF) - (prev & 0xFF);
          final dg = ((px >>> 8) & 0xFF) - ((prev >>> 8) & 0xFF);
          final dr = ((px >>> 16) & 0xFF) - ((prev >>> 16) & 0xFF);
          if (dr >= -2 &&
              dr <= 1 &&
              dg >= -2 &&
              dg <= 1 &&
              db >= -2 &&
              db <= 1) {
            dst[out++] = 0x40 | ((dr + 2) << 4) | ((dg + 2) << 2) | (db + 2);
          } else {
            final drG = dr - dg;
            final dbG = db - dg;
            if (dg >= -32 &&
                dg <= 31 &&
                drG >= -8 &&
                drG <= 7 &&
                dbG >= -8 &&
                dbG <= 7) {
              dst[out++] = 0x80 | (dg + 32);
              dst[out++] = ((drG + 8) << 4) | (dbG + 8);
            } else {
              dst[out++] = 0xFE;
              dst[out++] = px & 0xFF;
              dst[out++] = (px >>> 8) & 0xFF;
              dst[out++] = (px >>> 16) & 0xFF;
            }
          }
        } else {
          dst[out++] = 0xFF;
          dst[out++] = px & 0xFF;
          dst[out++] = (px >>> 8) & 0xFF;
          dst[out++] = (px >>> 16) & 0xFF;
          dst[out++] = px >>> 24;
        }
        prev = px;
        x++;
      }
    }

    final (fpHi, fpLo) = computeFp
        ? Rle32Codec.fingerprintCropped(
            src,
            srcBaseOffset,
            srcStride,
            fullW,
            fullH,
            cropX,
            cropY,
            cropW,
            cropH,
          )
        : (0, 0);
    return (
      writtenBytes: (aborted || out >= cropBytes) ? -1 : out,
      fpHi: fpHi,
      fpLo: fpLo,
    );
  }

  /// Decodes an FLQ stream directly into strided destination sub-rect
  /// `[dstY..dstY+cropH) × [dstX..dstX+cropW)` inside `dst + dstBaseOffset`.
  static bool decodeStrided(
    Uint8List src,
    int srcLen,
    Uint32List dst,
    int dstBaseOffset,
    int dstStride,
    int dstX,
    int dstY,
    int cropW,
    int cropH, {
    bool skipZeroRuns = false,
  }) {
    if (srcLen <= 0 ||
        srcLen > src.length ||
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

    return _decodeStridedUnchecked(
      src,
      srcLen,
      dst,
      dstBaseOffset,
      dstStride,
      dstX,
      dstY,
      cropW,
      cropH,
      skipZeroRuns,
    );
  }

  @pragma('vm:unsafe:no-bounds-checks')
  @pragma('vm:unsafe:no-interrupts')
  static bool _decodeStridedUnchecked(
    Uint8List src,
    int srcLen,
    Uint32List dst,
    int dstBaseOffset,
    int dstStride,
    int dstX,
    int dstY,
    int cropW,
    int cropH,
    bool skipZeroRuns,
  ) {
    final total = cropW * cropH;
    final index = Uint32List(64);
    var prev = 0;
    var ip = 0;
    var produced = 0;
    var col = 0;
    var dp = dstBaseOffset + dstY * dstStride + dstX;
    final rowGap = dstStride - cropW;

    while (ip < srcLen) {
      final tag = src[ip++];
      if (tag < 0x40) {
        if (produced >= total) return false;
        prev = index[tag];
        dst[dp++] = prev;
        produced++;
        if (++col == cropW) {
          col = 0;
          dp += rowGap;
        }
      } else if (tag < 0x80) {
        if (produced >= total) return false;
        final dr = ((tag >>> 4) & 3) - 2;
        final dg = ((tag >>> 2) & 3) - 2;
        final db = (tag & 3) - 2;
        final b = ((prev & 0xFF) + db) & 0xFF;
        final g = (((prev >>> 8) & 0xFF) + dg) & 0xFF;
        final r = (((prev >>> 16) & 0xFF) + dr) & 0xFF;
        prev = (prev & 0xFF000000) | (r << 16) | (g << 8) | b;
        index[_hash(prev)] = prev;
        dst[dp++] = prev;
        produced++;
        if (++col == cropW) {
          col = 0;
          dp += rowGap;
        }
      } else if (tag < 0xC0) {
        if (ip >= srcLen || produced >= total) return false;
        final b2 = src[ip++];
        final dg = (tag & 0x3F) - 32;
        final dr = dg + (b2 >>> 4) - 8;
        final db = dg + (b2 & 0x0F) - 8;
        final b = ((prev & 0xFF) + db) & 0xFF;
        final g = (((prev >>> 8) & 0xFF) + dg) & 0xFF;
        final r = (((prev >>> 16) & 0xFF) + dr) & 0xFF;
        prev = (prev & 0xFF000000) | (r << 16) | (g << 8) | b;
        index[_hash(prev)] = prev;
        dst[dp++] = prev;
        produced++;
        if (++col == cropW) {
          col = 0;
          dp += rowGap;
        }
      } else if (tag < 0xE0) {
        int run;
        if (tag < 0xDE) {
          run = (tag - 0xC0) + 1;
        } else if (tag == 0xDE) {
          if (ip >= srcLen) return false;
          run = src[ip++] + 31;
        } else {
          if (ip + 2 > srcLen) return false;
          run = (src[ip] | (src[ip + 1] << 8)) + 287;
          ip += 2;
        }
        if (run <= 0 || run > total - produced) return false;
        produced += run;
        if (prev == 0 && skipZeroRuns) {
          final nextCol = col + run;
          if (nextCol < cropW) {
            col = nextCol;
            dp += run;
          } else {
            final rows = nextCol ~/ cropW;
            col = nextCol - rows * cropW;
            dp += run + rows * rowGap;
          }
        } else {
          while (run > 0) {
            final rowRem = cropW - col;
            final n = run < rowRem ? run : rowRem;
            if (prev == 0) {
              Rle32Codec.zeroFillU32(dst, dp, n);
            } else {
              var k = 0;
              final n4 = n - 3;
              while (k < n4) {
                dst[dp + k] = prev;
                dst[dp + k + 1] = prev;
                dst[dp + k + 2] = prev;
                dst[dp + k + 3] = prev;
                k += 4;
              }
              while (k < n) {
                dst[dp + k] = prev;
                k++;
              }
            }
            dp += n;
            col += n;
            run -= n;
            if (col == cropW) {
              col = 0;
              dp += rowGap;
            }
          }
        }
      } else if (tag < 0xF0) {
        int run;
        if (tag < 0xEE) {
          run = (tag - 0xE0) + 2;
        } else if (tag == 0xEE) {
          if (ip >= srcLen) return false;
          run = src[ip++] + 16;
        } else {
          if (ip + 2 > srcLen) return false;
          run = (src[ip] | (src[ip + 1] << 8)) + 272;
          ip += 2;
        }
        if (produced < cropW || run <= 0 || run > total - produced) {
          return false;
        }
        produced += run;
        while (run > 0) {
          final rowRem = cropW - col;
          final n = run < rowRem ? run : rowRem;
          dst.setRange(dp, dp + n, dst, dp - dstStride);
          prev = dst[dp + n - 1];
          dp += n;
          col += n;
          run -= n;
          if (col == cropW) {
            col = 0;
            dp += rowGap;
          }
        }
      } else if (tag < 0xFE) {
        int run;
        if (tag < 0xFC) {
          run = (tag - 0xF0) + 1;
        } else if (tag == 0xFC) {
          if (ip >= srcLen) return false;
          run = src[ip++] + 13;
        } else {
          if (ip + 2 > srcLen) return false;
          run = (src[ip] | (src[ip + 1] << 8)) + 269;
          ip += 2;
        }
        prev = 0;
        if (run <= 0 || run > total - produced) return false;
        produced += run;
        if (skipZeroRuns) {
          final nextCol = col + run;
          if (nextCol < cropW) {
            col = nextCol;
            dp += run;
          } else {
            final rows = nextCol ~/ cropW;
            col = nextCol - rows * cropW;
            dp += run + rows * rowGap;
          }
        } else {
          while (run > 0) {
            final rowRem = cropW - col;
            final n = run < rowRem ? run : rowRem;
            Rle32Codec.zeroFillU32(dst, dp, n);
            dp += n;
            col += n;
            run -= n;
            if (col == cropW) {
              col = 0;
              dp += rowGap;
            }
          }
        }
      } else if (tag == 0xFE) {
        if (ip + 3 > srcLen || produced >= total) return false;
        prev =
            (prev & 0xFF000000) |
            src[ip] |
            (src[ip + 1] << 8) |
            (src[ip + 2] << 16);
        ip += 3;
        index[_hash(prev)] = prev;
        dst[dp++] = prev;
        produced++;
        if (++col == cropW) {
          col = 0;
          dp += rowGap;
        }
      } else {
        if (ip + 4 > srcLen || produced >= total) return false;
        prev =
            src[ip] |
            (src[ip + 1] << 8) |
            (src[ip + 2] << 16) |
            (src[ip + 3] << 24);
        ip += 4;
        index[_hash(prev)] = prev;
        dst[dp++] = prev;
        produced++;
        if (++col == cropW) {
          col = 0;
          dp += rowGap;
        }
      }
    }
    return produced == total;
  }
}
