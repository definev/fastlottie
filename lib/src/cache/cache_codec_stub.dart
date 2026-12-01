import 'dart:typed_data';

bool? decodeCacheFrameNative(
  Uint8List src,
  int offset,
  int length,
  Uint8List dst,
  int outputLength,
  bool raw,
  int? crc,
  Uint32List table,
) => null;

({int length, int crc, int fpHi, int fpLo})? encodeCacheFrameNative(
  Uint8List src,
  int length,
  Uint8List dst,
  Int32List hash,
  Uint32List table,
) => null;

/// Monomorphic `Uint32List` tight non-zero bbox scanner for Web/Wasm.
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
  var minY = 0;
  while (minY < height) {
    final rowStart = pixelOffset + minY * width;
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
    final rowStart = pixelOffset + maxY * width;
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
    final rowStart = pixelOffset + y * width;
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

/// Monomorphic `Uint8List` tight non-zero bbox scanner for Web/Wasm.
({bool isEmpty, int minX, int minY, int maxX, int maxY}) findNonZeroBboxBgra(
  Uint8List bgra,
  int width,
  int height,
) {
  final rowBytes = width << 2;
  if (width <= 0 || height <= 0 || bgra.length < rowBytes * height) {
    return (isEmpty: true, minX: 0, minY: 0, maxX: 0, maxY: 0);
  }
  var minY = 0;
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
  for (var i = 0; i < count; i++) {
    if (a[aOffset + i] != b[bOffset + i]) return false;
  }
  return true;
}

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
) => null;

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
}) => null;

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
) => null;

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
}) => null;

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
}) => null;

bool bytesEqualU8(Uint8List a, Uint8List b, int len) {
  if (len <= 0) return true;
  if (a.length < len || b.length < len) return false;
  for (var i = 0; i < len; i++) {
    if (a[i] != b[i]) return false;
  }
  return true;
}
