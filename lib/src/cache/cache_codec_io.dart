import 'dart:ffi';
import 'dart:typed_data';

import '../platform/simd_io.dart' show isSimdSupported;

// Use a value outside the CRC31 range so zero still verifies a checksum.
const _skipCacheCrc = 0x80000000;

@Native<
  Int32 Function(
    Pointer<Uint8>,
    Size,
    Size,
    Pointer<Uint8>,
    Size,
    Int32,
    Uint32,
    Pointer<Uint32>,
  )
>(
  assetId: 'package:fastlottie/fastlottie_simd.dart',
  symbol: 'fastlottie_decode_cache_frame',
  isLeaf: true,
)
external int _decode(
  Pointer<Uint8> src,
  int offset,
  int length,
  Pointer<Uint8> dst,
  int outputLength,
  int raw,
  int crc,
  Pointer<Uint32> table,
);

// Covers up to 512×512 RGBA frames (1 MiB), including 96–128pt @ 3× mobile
// stickers (288×288 = 324 KiB) and 256pt @ 2× desktop heroes.
const int nativeCacheMaxBytes = 1024 * 1024;

/// Returns null to use the Dart implementation if the code asset is absent or
/// the frame exceeds [nativeCacheMaxBytes].
/// Pass a null CRC for a payload already trusted by the caller.
/// The cache owns the CRC table and keeps source and destination disjoint.
bool? decodeCacheFrameNative(
  Uint8List src,
  int offset,
  int length,
  Uint8List dst,
  int outputLength,
  bool raw,
  int? crc,
  Uint32List table,
) {
  if (!isSimdSupported ||
      outputLength > nativeCacheMaxBytes ||
      length > nativeCacheMaxBytes) {
    return null;
  }
  if (offset < 0 ||
      length <= 0 ||
      length > src.length - offset ||
      outputLength <= 0 ||
      outputLength > dst.length ||
      table.length != 256) {
    return false;
  }
  return _decode(
        src.address,
        offset,
        length,
        dst.address,
        outputLength,
        raw ? 1 : 0,
        crc ?? _skipCacheCrc,
        table.address,
      ) !=
      0;
}

@Native<
  Int32 Function(
    Pointer<Uint8>,
    Size,
    Pointer<Uint8>,
    Size,
    Pointer<Int32>,
    Pointer<Uint32>,
    Pointer<Uint32>,
  )
>(
  assetId: 'package:fastlottie/fastlottie_simd.dart',
  symbol: 'fastlottie_encode_cache_frame_v2',
  isLeaf: true,
)
external int _encodeV2(
  Pointer<Uint8> src,
  int length,
  Pointer<Uint8> dst,
  int capacity,
  Pointer<Int32> hash,
  Pointer<Uint32> table,
  Pointer<Uint32> outMeta4,
);

final Uint32List _encodeMetaScratch = Uint32List(4);

/// The cache supplies disjoint input/output and reusable hash/CRC scratch.
/// Null selects the Dart encoder on unsupported platforms or large frames.
({int length, int crc, int fpHi, int fpLo})? encodeCacheFrameNative(
  Uint8List src,
  int length,
  Uint8List dst,
  Int32List hash,
  Uint32List table,
) {
  if (!isSimdSupported || length > nativeCacheMaxBytes) return null;
  if (length <= 0 ||
      length > src.length ||
      length > dst.length ||
      hash.length != 16384 ||
      table.length != 256) {
    throw ArgumentError('Invalid native cache encode buffers');
  }
  final status = _encodeV2(
    src.address,
    length,
    dst.address,
    dst.length,
    hash.address,
    table.address,
    _encodeMetaScratch.address,
  );
  if (status < 0) return null;
  return (
    length: _encodeMetaScratch[0],
    crc: _encodeMetaScratch[1],
    fpHi: _encodeMetaScratch[2],
    fpLo: _encodeMetaScratch[3],
  );
}

@Native<Int32 Function(Pointer<Uint32>, Int32, Int32, Int32, Pointer<Int32>)>(
  assetId: 'package:fastlottie/fastlottie_simd.dart',
  symbol: 'fastlottie_find_nonzero_bbox',
  isLeaf: true,
)
external int _findNonZeroBboxNative(
  Pointer<Uint32> pixels,
  int pixelOffset,
  int width,
  int height,
  Pointer<Int32> outBounds4,
);

@Native<
  Void Function(
    Pointer<Uint32>,
    Int32,
    Int32,
    Pointer<Uint32>,
    Int32,
    Int32,
    Int32,
    Int32,
    Int32,
    Int32,
  )
>(
  assetId: 'package:fastlottie/fastlottie_simd.dart',
  symbol: 'fastlottie_copy_cropped_u32',
  isLeaf: true,
)
external void _copyCroppedU32Native(
  Pointer<Uint32> src,
  int srcBaseOffset,
  int srcStride,
  Pointer<Uint32> dst,
  int dstBaseOffset,
  int dstStride,
  int cropX,
  int cropY,
  int cropW,
  int cropH,
);

@Native<Int32 Function(Pointer<Uint32>, Int32, Pointer<Uint32>, Int32, Int32)>(
  assetId: 'package:fastlottie/fastlottie_simd.dart',
  symbol: 'fastlottie_pixels_equal_u32',
  isLeaf: true,
)
external int _pixelsEqualU32Native(
  Pointer<Uint32> a,
  int aOffset,
  Pointer<Uint32> b,
  int bOffset,
  int count,
);

final Int32List _bboxScratch = Int32List(4);

/// Finds inclusive non-zero pixel bounds `{minX, minY, maxX, maxY}` in
/// `pixels[pixelOffset .. pixelOffset + width * height)`.
({bool isEmpty, int minX, int minY, int maxX, int maxY}) findNonZeroBboxU32(
  Uint32List pixels,
  int width,
  int height, [
  int pixelOffset = 0,
]) {
  final pxCount = width * height;
  if (width <= 0 ||
      height <= 0 ||
      pixelOffset < 0 ||
      pixelOffset + pxCount > pixels.length) {
    return (isEmpty: true, minX: 0, minY: 0, maxX: 0, maxY: 0);
  }
  if (isSimdSupported && pxCount <= (nativeCacheMaxBytes >> 2)) {
    final nonEmpty = _findNonZeroBboxNative(
      pixels.address,
      pixelOffset,
      width,
      height,
      _bboxScratch.address,
    );
    if (nonEmpty == 0) {
      return (isEmpty: true, minX: 0, minY: 0, maxX: 0, maxY: 0);
    }
    return (
      isEmpty: false,
      minX: _bboxScratch[0],
      minY: _bboxScratch[1],
      maxX: _bboxScratch[2],
      maxY: _bboxScratch[3],
    );
  }
  return _findNonZeroBboxU32Dart(pixels, pixelOffset, width, height);
}

({bool isEmpty, int minX, int minY, int maxX, int maxY})
_findNonZeroBboxU32Dart(Uint32List pixels, int base, int width, int height) {
  var minY = 0;
  while (minY < height) {
    final rowStart = base + minY * width;
    final rowEnd = rowStart + width;
    var found = false;
    for (var i = rowStart; i < rowEnd; i++) {
      if (pixels[i] != 0) {
        found = true;
        break;
      }
    }
    if (found) break;
    minY++;
  }
  if (minY == height) {
    return (isEmpty: true, minX: 0, minY: 0, maxX: 0, maxY: 0);
  }
  var maxY = height - 1;
  while (maxY > minY) {
    final rowStart = base + maxY * width;
    final rowEnd = rowStart + width;
    var found = false;
    for (var i = rowStart; i < rowEnd; i++) {
      if (pixels[i] != 0) {
        found = true;
        break;
      }
    }
    if (found) break;
    maxY--;
  }
  var minX = width - 1;
  var maxX = 0;
  for (var y = minY; y <= maxY; y++) {
    final rowStart = base + y * width;
    for (var x = 0; x < minX; x++) {
      if (pixels[rowStart + x] != 0) {
        minX = x;
        break;
      }
    }
    for (var x = width - 1; x > maxX; x--) {
      if (pixels[rowStart + x] != 0) {
        maxX = x;
        break;
      }
    }
    if (minX == 0 && maxX == width - 1) break;
  }
  return (isEmpty: false, minX: minX, minY: minY, maxX: maxX, maxY: maxY);
}

/// Finds inclusive non-zero pixel bounds from a BGRA8888 `Uint8List`.
({bool isEmpty, int minX, int minY, int maxX, int maxY}) findNonZeroBboxBgra(
  Uint8List bgra,
  int width,
  int height,
) {
  final pxCount = width * height;
  final byteCount = pxCount << 2;
  if (width <= 0 || height <= 0 || bgra.length < byteCount) {
    return (isEmpty: true, minX: 0, minY: 0, maxX: 0, maxY: 0);
  }
  if ((bgra.offsetInBytes & 3) == 0) {
    final u32 = bgra.buffer.asUint32List(bgra.offsetInBytes, pxCount);
    return findNonZeroBboxU32(u32, width, height);
  }
  var minY = 0;
  final rowBytes = width << 2;
  while (minY < height) {
    final start = minY * rowBytes;
    final end = start + rowBytes;
    var found = false;
    for (var i = start; i < end; i++) {
      if (bgra[i] != 0) {
        found = true;
        break;
      }
    }
    if (found) break;
    minY++;
  }
  if (minY == height) {
    return (isEmpty: true, minX: 0, minY: 0, maxX: 0, maxY: 0);
  }
  var maxY = height - 1;
  while (maxY > minY) {
    final start = maxY * rowBytes;
    final end = start + rowBytes;
    var found = false;
    for (var i = start; i < end; i++) {
      if (bgra[i] != 0) {
        found = true;
        break;
      }
    }
    if (found) break;
    maxY--;
  }
  var minX = width - 1;
  var maxX = 0;
  for (var y = minY; y <= maxY; y++) {
    final rowStart = y * rowBytes;
    for (var x = 0; x < minX; x++) {
      final p = rowStart + (x << 2);
      if ((bgra[p] | bgra[p + 1] | bgra[p + 2] | bgra[p + 3]) != 0) {
        minX = x;
        break;
      }
    }
    for (var x = width - 1; x > maxX; x--) {
      final p = rowStart + (x << 2);
      if ((bgra[p] | bgra[p + 1] | bgra[p + 2] | bgra[p + 3]) != 0) {
        maxX = x;
        break;
      }
    }
    if (minX == 0 && maxX == width - 1) break;
  }
  return (isEmpty: false, minX: minX, minY: minY, maxX: maxX, maxY: maxY);
}

void copyCroppedU32(
  Uint32List src,
  int srcBaseOffset,
  int srcStride,
  Uint32List dst,
  int dstBaseOffset,
  int dstStride,
  int cropX,
  int cropY,
  int cropW,
  int cropH,
) {
  if (cropW <= 0 || cropH <= 0) return;
  if (isSimdSupported &&
      cropW * cropH <= (nativeCacheMaxBytes >> 2) &&
      srcBaseOffset >= 0 &&
      dstBaseOffset >= 0 &&
      cropX >= 0 &&
      cropY >= 0 &&
      srcStride >= cropX + cropW &&
      dstStride >= cropW &&
      srcBaseOffset + (cropY + cropH - 1) * srcStride + cropX + cropW <=
          src.length &&
      dstBaseOffset + (cropH - 1) * dstStride + cropW <= dst.length) {
    _copyCroppedU32Native(
      src.address,
      srcBaseOffset,
      srcStride,
      dst.address,
      dstBaseOffset,
      dstStride,
      cropX,
      cropY,
      cropW,
      cropH,
    );
    return;
  }
  for (var y = 0; y < cropH; y++) {
    final s = srcBaseOffset + (cropY + y) * srcStride + cropX;
    final d = dstBaseOffset + y * dstStride;
    dst.setRange(d, d + cropW, src, s);
  }
}

bool pixelsEqualU32(
  Uint32List a,
  int aOffset,
  Uint32List b,
  int bOffset,
  int count,
) {
  if (count <= 0) return true;
  if (aOffset < 0 ||
      bOffset < 0 ||
      aOffset + count > a.length ||
      bOffset + count > b.length) {
    return false;
  }
  if (isSimdSupported && count <= (nativeCacheMaxBytes >> 2)) {
    return _pixelsEqualU32Native(
          a.address,
          aOffset,
          b.address,
          bOffset,
          count,
        ) !=
        0;
  }
  for (var i = 0; i < count; i++) {
    if (a[aOffset + i] != b[bOffset + i]) return false;
  }
  return true;
}

@Native<
  Void Function(
    Pointer<Uint32>,
    Int32,
    Int32,
    Int32,
    Int32,
    Int32,
    Int32,
    Int32,
    Int32,
    Pointer<Uint32>,
  )
>(
  assetId: 'package:fastlottie/fastlottie_simd.dart',
  symbol: 'fastlottie_fingerprint_cropped_u32',
  isLeaf: true,
)
external void _fingerprintCroppedU32Native(
  Pointer<Uint32> src,
  int srcBaseOffset,
  int srcStride,
  int fullW,
  int fullH,
  int cropX,
  int cropY,
  int cropW,
  int cropH,
  Pointer<Uint32> outFp2,
);

@Native<
  Int32 Function(
    Pointer<Uint32>,
    Int32,
    Int32,
    Int32,
    Int32,
    Int32,
    Int32,
    Int32,
    Int32,
    Pointer<Uint32>,
    Int32,
    Int32,
    Pointer<Uint32>,
  )
>(
  assetId: 'package:fastlottie/fastlottie_simd.dart',
  symbol: 'fastlottie_rle32_encode_cropped',
  isLeaf: true,
)
external int _rle32EncodeCroppedNative(
  Pointer<Uint32> src,
  int srcBaseOffset,
  int srcStride,
  int fullW,
  int fullH,
  int cropX,
  int cropY,
  int cropW,
  int cropH,
  Pointer<Uint32> dst,
  int dstCapWords,
  int computeFp,
  Pointer<Uint32> outMeta3,
);

@Native<
  Int32 Function(
    Pointer<Uint32>,
    Int32,
    Pointer<Uint32>,
    Int32,
    Int32,
    Int32,
    Int32,
    Int32,
    Int32,
  )
>(
  assetId: 'package:fastlottie/fastlottie_simd.dart',
  symbol: 'fastlottie_rle32_decode_strided',
  isLeaf: true,
)
external int _rle32DecodeStridedNative(
  Pointer<Uint32> src,
  int srcWords,
  Pointer<Uint32> dst,
  int dstBaseOffset,
  int dstStride,
  int dstX,
  int dstY,
  int cropW,
  int cropH,
);

final Uint32List _rle32MetaScratch = Uint32List(3);

/// Computes canonical 64-bit fingerprint in C leaf call when within leaf limit,
/// or returns null to fall back to `Rle32Codec.fingerprintCropped`.
(int, int)? fingerprintCroppedU32Native(
  Uint32List src,
  int srcBaseOffset,
  int srcStride,
  int fullW,
  int fullH,
  int cropX,
  int cropY,
  int cropW,
  int cropH,
) {
  if (!isSimdSupported ||
      fullW <= 0 ||
      fullH <= 0 ||
      fullW * fullH > (nativeCacheMaxBytes >> 2) ||
      cropW <= 0 ||
      cropH <= 0 ||
      srcBaseOffset < 0 ||
      cropX < 0 ||
      cropY < 0 ||
      srcStride < cropX + cropW ||
      srcBaseOffset + (cropY + cropH - 1) * srcStride + cropX + cropW >
          src.length) {
    return null;
  }
  _fingerprintCroppedU32Native(
    src.address,
    srcBaseOffset,
    srcStride,
    fullW,
    fullH,
    cropX,
    cropY,
    cropW,
    cropH,
    _rle32MetaScratch.address,
  );
  return (_rle32MetaScratch[0], _rle32MetaScratch[1]);
}

/// Encodes cropped `Uint32List` pixels to FLR32 via SIMD C leaf call,
/// returning null to fall back to Dart `Rle32Codec.encodeCropped`.
({int writtenWords, int fpHi, int fpLo})? encodeRle32CroppedNative(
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
  if (!isSimdSupported ||
      fullW <= 0 ||
      fullH <= 0 ||
      fullW * fullH > (nativeCacheMaxBytes >> 2) ||
      cropW <= 0 ||
      cropH <= 0 ||
      srcBaseOffset < 0 ||
      cropX < 0 ||
      cropY < 0 ||
      srcStride < cropX + cropW ||
      dstCapWords <= 0 ||
      dstCapWords > dst.length ||
      srcBaseOffset + (cropY + cropH - 1) * srcStride + cropX + cropW >
          src.length) {
    return null;
  }
  final status = _rle32EncodeCroppedNative(
    src.address,
    srcBaseOffset,
    srcStride,
    fullW,
    fullH,
    cropX,
    cropY,
    cropW,
    cropH,
    dst.address,
    dstCapWords,
    computeFp ? 1 : 0,
    _rle32MetaScratch.address,
  );
  if (status < 0) return null;
  final rawWords = _rle32MetaScratch[0];
  return (
    writtenWords: rawWords == 0xFFFFFFFF ? -1 : rawWords,
    fpHi: _rle32MetaScratch[1],
    fpLo: _rle32MetaScratch[2],
  );
}

/// Decodes FLR32 stream into strided `Uint32List` sub-rectangle via SIMD C leaf call,
/// returning null to fall back to Dart `Rle32Codec.decodeStrided`.
bool? decodeRle32StridedNative(
  Uint32List src,
  int srcWords,
  Uint32List dst,
  int dstBaseOffset,
  int dstStride,
  int dstX,
  int dstY,
  int cropW,
  int cropH,
) {
  if (!isSimdSupported ||
      cropW <= 0 ||
      cropH <= 0 ||
      cropW * cropH > (nativeCacheMaxBytes >> 2) ||
      srcWords <= 0 ||
      srcWords > src.length ||
      dstBaseOffset < 0 ||
      dstX < 0 ||
      dstY < 0 ||
      dstStride < dstX + cropW ||
      dstBaseOffset + (dstY + cropH - 1) * dstStride + dstX + cropW >
          dst.length) {
    return null;
  }
  return _rle32DecodeStridedNative(
        src.address,
        srcWords,
        dst.address,
        dstBaseOffset,
        dstStride,
        dstX,
        dstY,
        cropW,
        cropH,
      ) !=
      0;
}

@Native<
  Int32 Function(
    Pointer<Uint32>,
    Int32,
    Int32,
    Int32,
    Int32,
    Int32,
    Int32,
    Int32,
    Int32,
    Pointer<Uint8>,
    Int32,
    Int32,
    Pointer<Uint32>,
  )
>(
  assetId: 'package:fastlottie/fastlottie_simd.dart',
  symbol: 'fastlottie_flq_encode_cropped',
  isLeaf: true,
)
external int _flqEncodeCroppedNative(
  Pointer<Uint32> src,
  int srcBaseOffset,
  int srcStride,
  int fullW,
  int fullH,
  int cropX,
  int cropY,
  int cropW,
  int cropH,
  Pointer<Uint8> dst,
  int dstCapBytes,
  int computeFp,
  Pointer<Uint32> outMeta3,
);

@Native<
  Int32 Function(
    Pointer<Uint8>,
    Int32,
    Pointer<Uint32>,
    Int32,
    Int32,
    Int32,
    Int32,
    Int32,
    Int32,
    Int32,
  )
>(
  assetId: 'package:fastlottie/fastlottie_simd.dart',
  symbol: 'fastlottie_flq_decode_strided',
  isLeaf: true,
)
external int _flqDecodeStridedNative(
  Pointer<Uint8> src,
  int srcLen,
  Pointer<Uint32> dst,
  int dstBaseOffset,
  int dstStride,
  int dstX,
  int dstY,
  int cropW,
  int cropH,
  int skipZeroRuns,
);

@Native<Int32 Function(Pointer<Uint8>, Pointer<Uint8>, Int32)>(
  assetId: 'package:fastlottie/fastlottie_simd.dart',
  symbol: 'fastlottie_bytes_equal',
  isLeaf: true,
)
external int _bytesEqualNative(Pointer<Uint8> a, Pointer<Uint8> b, int len);

/// Encodes cropped `Uint32List` pixels to FLQ (Cropped QOI + PrevRow + LongRun)
/// via SIMD C leaf call, returning null to fall back to Dart.
({int writtenBytes, int fpHi, int fpLo})? encodeFlqCroppedNative(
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
  if (!isSimdSupported ||
      fullW <= 0 ||
      fullH <= 0 ||
      fullW * fullH > (nativeCacheMaxBytes >> 2) ||
      cropW <= 0 ||
      cropH <= 0 ||
      srcBaseOffset < 0 ||
      cropX < 0 ||
      cropY < 0 ||
      srcStride < cropX + cropW ||
      dstCapBytes <= 0 ||
      dstCapBytes > dst.length ||
      srcBaseOffset + (cropY + cropH - 1) * srcStride + cropX + cropW >
          src.length) {
    return null;
  }
  final status = _flqEncodeCroppedNative(
    src.address,
    srcBaseOffset,
    srcStride,
    fullW,
    fullH,
    cropX,
    cropY,
    cropW,
    cropH,
    dst.address,
    dstCapBytes,
    computeFp ? 1 : 0,
    _rle32MetaScratch.address,
  );
  if (status < 0) return null;
  final rawBytes = _rle32MetaScratch[0];
  return (
    writtenBytes: rawBytes == 0xFFFFFFFF ? -1 : rawBytes,
    fpHi: _rle32MetaScratch[1],
    fpLo: _rle32MetaScratch[2],
  );
}

/// Decodes FLQ stream into strided `Uint32List` sub-rectangle via C leaf call,
/// returning null to fall back to Dart `FlqCodec.decodeStrided`.
bool? decodeFlqStridedNative(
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
  if (!isSimdSupported ||
      cropW <= 0 ||
      cropH <= 0 ||
      cropW * cropH > (nativeCacheMaxBytes >> 2) ||
      srcLen <= 0 ||
      srcLen > src.length ||
      dstBaseOffset < 0 ||
      dstX < 0 ||
      dstY < 0 ||
      dstStride < dstX + cropW ||
      dstBaseOffset + (dstY + cropH - 1) * dstStride + dstX + cropW >
          dst.length) {
    return null;
  }
  return _flqDecodeStridedNative(
        src.address,
        srcLen,
        dst.address,
        dstBaseOffset,
        dstStride,
        dstX,
        dstY,
        cropW,
        cropH,
        skipZeroRuns ? 1 : 0,
      ) !=
      0;
}

bool bytesEqualU8(Uint8List a, Uint8List b, int len) {
  if (len <= 0) return true;
  if (a.length < len || b.length < len) return false;
  if (isSimdSupported && len <= nativeCacheMaxBytes) {
    return _bytesEqualNative(a.address, b.address, len) != 0;
  }
  for (var i = 0; i < len; i++) {
    if (a[i] != b[i]) return false;
  }
  return true;
}
