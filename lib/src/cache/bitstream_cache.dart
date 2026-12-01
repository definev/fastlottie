import 'dart:math' as math;
import 'dart:typed_data';

import '../platform/platform_stub.dart'
    if (dart.library.io) '../platform/platform_io.dart';
import 'cache_codec_stub.dart' if (dart.library.ffi) 'cache_codec_io.dart';
import 'lz4.dart';

const _isWeb = bool.fromEnvironment('dart.library.js_interop');
const _isWasm = bool.fromEnvironment('dart.tool.dart2wasm');
const _isJs = _isWeb && !_isWasm;

/// Deterministic filename-safe cache key for `(contentKey, pixelSize, sourceFrameCount)`.
///
/// Keyed by the composition's source frame count (`1` when static, else
/// `composition.frameCount`) rather than the consumer's `maximumFrameRate` step
/// or `poster` mode, so poster (`frame 0`), 24 FPS, 30 FPS, and 60 FPS players
/// at the same pixel resolution share one `.flcache` file and RAM LRU slots.
String formatBitstreamEntryKey(
  String contentKey,
  int width,
  int height,
  int sourceFrameCount, [
  bool poster = false,
]) => '${contentKey}_${width}x${height}_f$sourceFrameCount';

/// Optional worker-local cache counters for experiments. A file open may come
/// from a read or a write.
final class BitstreamReadStats {
  int ramHits = 0, diskHits = 0, fileOpens = 0, fileEvictions = 0;
  int nativeDecodes = 0, dartDecodes = 0;
  int nativeEncodes = 0, dartEncodes = 0;
}

final class _RamPayloadBox {
  _RamPayloadBox(
    this.bytes, {
    this.hasBbox = false,
    this.isEmpty = false,
    this.minX = 0,
    this.minY = 0,
    this.maxX = 0,
    this.maxY = 0,
  });
  final Uint8List bytes;
  bool hasBbox;
  bool isEmpty;
  int minX;
  int minY;
  int maxX;
  int maxY;
  int refs = 0;
}

final class _RamFrame {
  _RamFrame({
    required this.entryKey,
    required this.frameIndex,
    required this.box,
    required this.isRaw,
    required this.crc31,
    this.fpHi = 0,
    this.fpLo = 0,
    this.lastUsed = 0,
  });

  final String entryKey;
  final int frameIndex;
  final _RamPayloadBox box;
  final bool isRaw;
  final int crc31;
  int fpHi;
  int fpLo;
  int lastUsed;
  _RamFrame? lruPrev;
  _RamFrame? lruNext;
}

final class _RamEntry {
  _RamEntry(this.entryKey, int initialTotalFrames)
    : totalFrames = initialTotalFrames,
      dense = (initialTotalFrames > 0 && initialTotalFrames <= 1024)
          ? List<_RamFrame?>.filled(initialTotalFrames, null)
          : null,
      sparse = (initialTotalFrames <= 0 || initialTotalFrames > 1024)
          ? <int, _RamFrame>{}
          : null;

  final String entryKey;
  int totalFrames;
  List<_RamFrame?>? dense;
  Map<int, _RamFrame>? sparse;
  int cachedCount = 0;
  int ramBytes = 0;
  bool oversized = false;
  int _denseFirstHint = 0;

  _RamFrame? getFrame(int index) {
    final d = dense;
    if (d != null) return index >= 0 && index < d.length ? d[index] : null;
    return sparse![index];
  }

  void setFrame(int index, _RamFrame frame) {
    final d = dense;
    if (d != null) {
      if (index >= 0 && index < d.length) {
        d[index] = frame;
        if (index < _denseFirstHint) _denseFirstHint = index;
        return;
      }
      final m = <int, _RamFrame>{};
      for (var i = 0; i < d.length; i++) {
        final f = d[i];
        if (f != null) m[i] = f;
      }
      m[index] = frame;
      dense = null;
      sparse = m;
      return;
    }
    sparse![index] = frame;
  }

  void clearSlot(int index) {
    final d = dense;
    if (d != null) {
      if (index >= 0 && index < d.length) {
        d[index] = null;
      }
    } else {
      sparse!.remove(index);
    }
  }

  _RamFrame? takeFirstFrame() {
    final d = dense;
    if (d != null) {
      for (var i = _denseFirstHint; i < d.length; i++) {
        final f = d[i];
        if (f != null) {
          _denseFirstHint = i;
          return f;
        }
      }
      _denseFirstHint = d.length;
      return null;
    }
    final s = sparse!;
    return s.isEmpty ? null : s.values.first;
  }
}

final class _OpenFlCacheFile {
  _OpenFlCacheFile({
    required this.entryKey,
    required this.path,
    required this.handle,
    required this.width,
    required this.height,
    required this.frameCount,
    required this.uncompressedFrameBytes,
    required this.poster,
    required this.completed,
    required this.writtenCount,
    required this.fileBytes,
    required this.offsets,
    required this.lengths,
    required this.metas,
  });

  final String entryKey;
  final String path;
  PlatformFileHandle handle;
  final int width;
  final int height;
  final int frameCount;
  final int uncompressedFrameBytes;
  final bool poster;
  bool completed;
  int writtenCount;
  int fileBytes;
  final Uint64List offsets;
  final Uint32List lengths;
  final Uint32List metas;
  int dirtySlotMin = -1;
  int dirtySlotMax = -1;
  bool dirtyHeader = false;
  bool syncedInBatch = false;

  int get payloadStart =>
      BitstreamStore.headerSize + frameCount * BitstreamStore.slotSize;
}

/// Worker-local compressed frame store combining an O(1) bounded compressed-RAM
/// LRU and append-only `*.flcache` disk files (`FLC1`) with CRC31 verification.
///
/// Each `.flcache` file has:
/// - 36-byte `FLC1` header (`magic`, `version`, `width`, `height`, `frameCount`,
///   `flags`, `writtenCount`, `uncompressedFrameBytes`, `rasterVersion`)
/// - `frameCount * 16`-byte frame index (`uint64 offset`, `uint32 storedLen`,
///   `uint32 (isRaw << 31) | crc31`)
/// - Append-only LZ4 (or raw when incompressible) premultiplied BGRA8888 frames.
class BitstreamStore {
  BitstreamStore({
    String? diskCacheDirectory,
    this._maximumRamBytes = 4 * 1024 * 1024,
    this.maximumDiskBytes = 128 * 1024 * 1024,
    this.maximumOpenFiles = 16,
    this.rasterVersion = 1,
    this.useNativeDecoder = true,
    this.useNativeEncoder = true,
    this.computeFingerprints = true,
    this.readStats,
  }) : _diskDir = (diskCacheDirectory == null || diskCacheDirectory.isEmpty)
           ? null
           : diskCacheDirectory {
    if (_diskDir != null && isDiskCacheSupported) {
      PlatformDiskFs.ensureDirectory(_diskDir!);
    }
  }

  static const int magic = 0x464C4331; // 'FLC1'
  // Storage container format version (independent of [rasterVersion]):
  // - v2: 32-byte header without rasterVersion.
  // - v3: 36-byte header adding explicit 4-byte rasterVersion at offset 32.
  static const int version = 3;
  static const int headerSize = 36;
  static const int slotSize = 16;
  // Each open file keeps a dense index in RAM as well as on disk.
  static const int _maximumIndexBytes = 256 * 1024;
  static const int flagCompleted = 1 << 0;
  static const int flagPoster = 1 << 1;

  static final Uint32List _crcTable = _buildCrc32Table();
  static final Uint32List _crcSlice8 = _buildCrc32Slice8(_crcTable);
  // Private monomorphic U8List scratch for dart2wasm so CRC31 / secondary hash
  // never dispatch through polymorphic Uint8List (which boxes every byte read
  // into a heap _BoxedInt when Uint8List views exist elsewhere in the app).
  static Uint8List _wasmReadScratch = Uint8List(0);

  static Uint32List _buildCrc32Table() {
    final table = Uint32List(256);
    for (var i = 0; i < 256; i++) {
      var c = i;
      for (var k = 0; k < 8; k++) {
        c = (c & 1) != 0 ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      }
      table[i] = c;
    }
    return table;
  }

  static Uint32List _buildCrc32Slice8(Uint32List t0) {
    final flat = Uint32List(2048);
    flat.setRange(0, 256, t0);
    for (var i = 0; i < 256; i++) {
      var c = t0[i];
      for (var s = 1; s < 8; s++) {
        c = t0[c & 0xFF] ^ (c >>> 8);
        flat[(s << 8) | i] = c;
      }
    }
    return flat;
  }

  static int crc31(Uint8List data, int offset, int length) {
    var crc = 0xFFFFFFFF;
    final t = _crcSlice8;
    var i = offset;
    final end = offset + length;
    if (length >= 16) {
      if (_isWasm) {
        var buf = _wasmReadScratch;
        if (buf.length < length) {
          buf = _wasmReadScratch = Uint8List(length);
        }
        buf.setRange(0, length, data, offset);
        var p = 0;
        final end8 = length & ~7;
        while (p < end8) {
          final lo =
              (buf[p] |
                  (buf[p + 1] << 8) |
                  (buf[p + 2] << 16) |
                  (buf[p + 3] << 24)) ^
              crc;
          final hi =
              buf[p + 4] |
              (buf[p + 5] << 8) |
              (buf[p + 6] << 16) |
              (buf[p + 7] << 24);
          crc =
              t[1792 + (lo & 0xFF)] ^
              t[1536 + ((lo >>> 8) & 0xFF)] ^
              t[1280 + ((lo >>> 16) & 0xFF)] ^
              t[1024 + ((lo >>> 24) & 0xFF)] ^
              t[768 + (hi & 0xFF)] ^
              t[512 + ((hi >>> 8) & 0xFF)] ^
              t[256 + ((hi >>> 16) & 0xFF)] ^
              t[(hi >>> 24) & 0xFF];
          p += 8;
        }
        while (p < length) {
          crc = t[(crc ^ buf[p++]) & 0xFF] ^ (crc >>> 8);
        }
        return (crc ^ 0xFFFFFFFF) & 0x7FFFFFFF;
      } else {
        final bd = ByteData.sublistView(data, offset, end);
        var p = 0;
        final end8 = length & ~7;
        while (p < end8) {
          final lo = bd.getUint32(p, Endian.little) ^ crc;
          final hi = bd.getUint32(p + 4, Endian.little);
          crc =
              t[1792 + (lo & 0xFF)] ^
              t[1536 + ((lo >>> 8) & 0xFF)] ^
              t[1280 + ((lo >>> 16) & 0xFF)] ^
              t[1024 + ((lo >>> 24) & 0xFF)] ^
              t[768 + (hi & 0xFF)] ^
              t[512 + ((hi >>> 8) & 0xFF)] ^
              t[256 + ((hi >>> 16) & 0xFF)] ^
              t[(hi >>> 24) & 0xFF];
          p += 8;
        }
        i = offset + p;
      }
    }
    while (i < end) {
      crc = t[(crc ^ data[i++]) & 0xFF] ^ (crc >>> 8);
    }
    return (crc ^ 0xFFFFFFFF) & 0x7FFFFFFF;
  }

  static int _mul32(int a, int b) {
    if (!_isJs) return (a * b) & 0xFFFFFFFF;
    final lo = (a & 0xFFFF) * b;
    final hi = ((a >>> 16) * b) & 0xFFFF;
    return (lo + (hi << 16)) & 0xFFFFFFFF;
  }

  static int _rotl32(int x, int r) =>
      ((x << r) | (x >>> (32 - r))) & 0xFFFFFFFF;

  static int _secondaryHash32(
    Uint8List data,
    int offset,
    int length,
    bool isRaw,
  ) {
    var h = (0x9E3779B1 ^ length ^ (isRaw ? 0x517CC1B7 : 0)) & 0xFFFFFFFF;
    var i = offset;
    final end = offset + length;
    if (_isWasm && length >= 16) {
      var buf = _wasmReadScratch;
      if (buf.length < length) {
        buf = _wasmReadScratch = Uint8List(length);
      }
      buf.setRange(0, length, data, offset);
      final end4 = length & ~3;
      var p = 0;
      while (p < end4) {
        final word =
            buf[p] |
            (buf[p + 1] << 8) |
            (buf[p + 2] << 16) |
            (buf[p + 3] << 24);
        h = _mul32(
          _rotl32((h + _mul32(word, 0xC2B2AE3D)) & 0xFFFFFFFF, 17),
          0x27D4EB2F,
        );
        p += 4;
      }
      while (p < length) {
        h = _mul32(
          _rotl32((h + _mul32(buf[p], 0x165667B1)) & 0xFFFFFFFF, 11),
          0x9E3779B1,
        );
        p++;
      }
      h ^= h >>> 15;
      h = _mul32(h, 0x85EBCA77);
      h ^= h >>> 13;
      h = _mul32(h, 0xC2B2AE3D);
      h ^= h >>> 16;
      return h;
    }
    if (!_isWasm && length >= 16) {
      final bd = ByteData.sublistView(data, offset, end);
      final end4 = length & ~3;
      var p = 0;
      while (p < end4) {
        final word = bd.getUint32(p, Endian.little);
        h = _mul32(
          _rotl32((h + _mul32(word, 0xC2B2AE3D)) & 0xFFFFFFFF, 17),
          0x27D4EB2F,
        );
        p += 4;
      }
      i = offset + p;
    } else {
      final end4 = offset + (length & ~3);
      while (i < end4) {
        final word =
            data[i] |
            (data[i + 1] << 8) |
            (data[i + 2] << 16) |
            (data[i + 3] << 24);
        h = _mul32(
          _rotl32((h + _mul32(word, 0xC2B2AE3D)) & 0xFFFFFFFF, 17),
          0x27D4EB2F,
        );
        i += 4;
      }
    }
    while (i < end) {
      h = _mul32(
        _rotl32((h + _mul32(data[i], 0x165667B1)) & 0xFFFFFFFF, 11),
        0x9E3779B1,
      );
      i++;
    }
    h ^= h >>> 15;
    h = _mul32(h, 0x85EBCA77);
    h ^= h >>> 13;
    h = _mul32(h, 0xC2B2AE3D);
    h ^= h >>> 16;
    return h;
  }

  /// Fused single-pass CRC31 + 64-bit frame fingerprint over `data[0..length)`.
  /// Bit-for-bit identical to calling [crc31] followed by [frameFingerprint],
  /// avoiding duplicate copies/passes on hot cache writes.
  static (int crc, int fpHi, int fpLo) _crcAndFingerprint(
    Uint8List data,
    int length,
    bool isRaw,
  ) {
    var crc = 0xFFFFFFFF;
    var h = (0x9E3779B1 ^ length ^ (isRaw ? 0x517CC1B7 : 0)) & 0xFFFFFFFF;
    final t = _crcSlice8;
    var p = 0;
    final end8 = length & ~7;
    if (_isWasm) {
      while (p < end8) {
        final w0 =
            data[p] |
            (data[p + 1] << 8) |
            (data[p + 2] << 16) |
            (data[p + 3] << 24);
        final w1 =
            data[p + 4] |
            (data[p + 5] << 8) |
            (data[p + 6] << 16) |
            (data[p + 7] << 24);
        final lo = w0 ^ crc;
        crc =
            t[1792 + (lo & 0xFF)] ^
            t[1536 + ((lo >>> 8) & 0xFF)] ^
            t[1280 + ((lo >>> 16) & 0xFF)] ^
            t[1024 + ((lo >>> 24) & 0xFF)] ^
            t[768 + (w1 & 0xFF)] ^
            t[512 + ((w1 >>> 8) & 0xFF)] ^
            t[256 + ((w1 >>> 16) & 0xFF)] ^
            t[(w1 >>> 24) & 0xFF];
        h = _mul32(
          _rotl32((h + _mul32(w0, 0xC2B2AE3D)) & 0xFFFFFFFF, 17),
          0x27D4EB2F,
        );
        h = _mul32(
          _rotl32((h + _mul32(w1, 0xC2B2AE3D)) & 0xFFFFFFFF, 17),
          0x27D4EB2F,
        );
        p += 8;
      }
      if (p + 4 <= length) {
        final b0 = data[p];
        final b1 = data[p + 1];
        final b2 = data[p + 2];
        final b3 = data[p + 3];
        final w = b0 | (b1 << 8) | (b2 << 16) | (b3 << 24);
        crc = t[(crc ^ b0) & 0xFF] ^ (crc >>> 8);
        crc = t[(crc ^ b1) & 0xFF] ^ (crc >>> 8);
        crc = t[(crc ^ b2) & 0xFF] ^ (crc >>> 8);
        crc = t[(crc ^ b3) & 0xFF] ^ (crc >>> 8);
        h = _mul32(
          _rotl32((h + _mul32(w, 0xC2B2AE3D)) & 0xFFFFFFFF, 17),
          0x27D4EB2F,
        );
        p += 4;
      }
      while (p < length) {
        final b = data[p++];
        crc = t[(crc ^ b) & 0xFF] ^ (crc >>> 8);
        h = _mul32(
          _rotl32((h + _mul32(b, 0x165667B1)) & 0xFFFFFFFF, 11),
          0x9E3779B1,
        );
      }
    } else if (length >= 16) {
      final bd = ByteData.sublistView(data, 0, length);
      while (p < end8) {
        final w0 = bd.getUint32(p, Endian.little);
        final w1 = bd.getUint32(p + 4, Endian.little);
        final lo = w0 ^ crc;
        crc =
            t[1792 + (lo & 0xFF)] ^
            t[1536 + ((lo >>> 8) & 0xFF)] ^
            t[1280 + ((lo >>> 16) & 0xFF)] ^
            t[1024 + ((lo >>> 24) & 0xFF)] ^
            t[768 + (w1 & 0xFF)] ^
            t[512 + ((w1 >>> 8) & 0xFF)] ^
            t[256 + ((w1 >>> 16) & 0xFF)] ^
            t[(w1 >>> 24) & 0xFF];
        h = _mul32(
          _rotl32((h + _mul32(w0, 0xC2B2AE3D)) & 0xFFFFFFFF, 17),
          0x27D4EB2F,
        );
        h = _mul32(
          _rotl32((h + _mul32(w1, 0xC2B2AE3D)) & 0xFFFFFFFF, 17),
          0x27D4EB2F,
        );
        p += 8;
      }
      if (p + 4 <= length) {
        final w = bd.getUint32(p, Endian.little);
        crc = t[(crc ^ (w & 0xFF)) & 0xFF] ^ (crc >>> 8);
        crc = t[(crc ^ ((w >>> 8) & 0xFF)) & 0xFF] ^ (crc >>> 8);
        crc = t[(crc ^ ((w >>> 16) & 0xFF)) & 0xFF] ^ (crc >>> 8);
        crc = t[(crc ^ ((w >>> 24) & 0xFF)) & 0xFF] ^ (crc >>> 8);
        h = _mul32(
          _rotl32((h + _mul32(w, 0xC2B2AE3D)) & 0xFFFFFFFF, 17),
          0x27D4EB2F,
        );
        p += 4;
      }
      while (p < length) {
        final b = data[p++];
        crc = t[(crc ^ b) & 0xFF] ^ (crc >>> 8);
        h = _mul32(
          _rotl32((h + _mul32(b, 0x165667B1)) & 0xFFFFFFFF, 11),
          0x9E3779B1,
        );
      }
    } else {
      final end4 = length & ~3;
      while (p < end4) {
        final b0 = data[p];
        final b1 = data[p + 1];
        final b2 = data[p + 2];
        final b3 = data[p + 3];
        final w = b0 | (b1 << 8) | (b2 << 16) | (b3 << 24);
        crc = t[(crc ^ b0) & 0xFF] ^ (crc >>> 8);
        crc = t[(crc ^ b1) & 0xFF] ^ (crc >>> 8);
        crc = t[(crc ^ b2) & 0xFF] ^ (crc >>> 8);
        crc = t[(crc ^ b3) & 0xFF] ^ (crc >>> 8);
        h = _mul32(
          _rotl32((h + _mul32(w, 0xC2B2AE3D)) & 0xFFFFFFFF, 17),
          0x27D4EB2F,
        );
        p += 4;
      }
      while (p < length) {
        final b = data[p++];
        crc = t[(crc ^ b) & 0xFF] ^ (crc >>> 8);
        h = _mul32(
          _rotl32((h + _mul32(b, 0x165667B1)) & 0xFFFFFFFF, 11),
          0x9E3779B1,
        );
      }
    }
    final check = (crc ^ 0xFFFFFFFF) & 0x7FFFFFFF;
    h ^= h >>> 15;
    h = _mul32(h, 0x85EBCA77);
    h ^= h >>> 13;
    h = _mul32(h, 0xC2B2AE3D);
    h ^= h >>> 16;
    final fpHi = (check & 0x7FFFFFFF) | (isRaw ? 0x80000000 : 0);
    final fpLo = (fpHi == 0 && h == 0) ? 1 : h;
    return (check, fpHi, fpLo);
  }

  /// Combines a frame's CRC31 and an independent 32-bit multiplicative hash of
  /// its stored payload into a JS-safe 64-bit `(fpHi, fpLo)` fingerprint.
  /// Never returns `(0, 0)`, which is reserved for absent/disabled fingerprints.
  static (int, int) frameFingerprint(
    int crc31,
    Uint8List data,
    int offset,
    int length,
    bool isRaw,
  ) {
    final fpHi = (crc31 & 0x7FFFFFFF) | (isRaw ? 0x80000000 : 0);
    var fpLo = _secondaryHash32(data, offset, length, isRaw);
    if (fpHi == 0 && fpLo == 0) fpLo = 1;
    return (fpHi, fpLo);
  }

  /// Folds one slot's 64-bit fingerprint into a running strip fingerprint.
  static (int, int) mixStripFingerprint(
    int hi,
    int lo,
    int slotHi,
    int slotLo,
  ) {
    var nextHi = _rotl32(_mul32((hi ^ slotHi) & 0xFFFFFFFF, 0x85EBCA77), 13);
    var nextLo = _rotl32(_mul32((lo ^ slotLo) & 0xFFFFFFFF, 0xC2B2AE3D), 17);
    nextHi = _mul32((nextHi + nextLo) & 0xFFFFFFFF, 0x27D4EB2F);
    nextLo = _mul32((nextLo ^ (nextHi >>> 16)) & 0xFFFFFFFF, 0x165667B1);
    return (nextHi, nextLo);
  }

  /// Finalizes a multi-slot strip fingerprint, avoiding the `(0, 0)` sentinel.
  static (int, int) finalizeStripFingerprint(int hi, int lo, int count) {
    var nextHi = (hi ^ count) & 0xFFFFFFFF;
    var nextLo = (lo + _mul32(count, 0x9E3779B1)) & 0xFFFFFFFF;
    nextHi ^= nextHi >>> 15;
    nextHi = _mul32(nextHi, 0x85EBCA77);
    nextHi ^= nextHi >>> 13;
    nextLo ^= nextLo >>> 16;
    nextLo = _mul32(nextLo, 0xC2B2AE3D);
    nextLo ^= nextLo >>> 15;
    if (nextHi == 0 && nextLo == 0) nextLo = 1;
    return (nextHi, nextLo);
  }

  String? _diskDir;
  int _maximumRamBytes;
  int get maximumRamBytes => _maximumRamBytes;
  set maximumRamBytes(int value) {
    _maximumRamBytes = value;
    _makeRamRoom(0);
  }

  final int maximumOpenFiles;
  int maximumDiskBytes;

  /// Raster semantics version persisted in the `.flcache` header, independent
  /// of the storage container format [version]. Files written with a different
  /// [rasterVersion] are cleanly invalidated and rebuilt on open.
  final int rasterVersion;

  /// Experimental FLC1 decode into caller-owned bytes. Unsupported targets
  /// and frames above the native leaf-call limit keep the Dart path.
  final bool useNativeDecoder;

  /// Experimental byte-compatible LZ4/CRC encoder for short VM leaf calls.
  /// Unsupported targets and frames above 256 KiB use the Dart encoder.
  final bool useNativeEncoder;

  /// Whether to compute 64-bit upload deduplication fingerprints on cache hits/writes.
  bool computeFingerprints;

  final BitstreamReadStats? readStats;

  final _ramEntries = <String, _RamEntry>{};
  final _oversizedEntries = <String>{};
  _RamFrame? _lruHead;
  _RamFrame? _lruTail;
  int _ramBytes = 0;
  int _ramClock = 0;
  int _diskBatchDepth = 0;
  int lastFrameFpHi = 0;
  int lastFrameFpLo = 0;
  bool lastFrameHasBbox = false;
  bool lastFrameIsEmpty = false;
  int lastFrameMinX = 0;
  int lastFrameMinY = 0;
  int lastFrameMaxX = 0;
  int lastFrameMaxY = 0;
  static const int _defaultIoScratchBytes = 64 * 1024;
  static const int _softIoScratchLimit = 512 * 1024;

  final _openFiles = <String, _OpenFlCacheFile>{};
  final _headerScratch = Uint8List(headerSize);
  final _slotScratch = Uint8List(slotSize);
  Uint8List _ioScratch = Uint8List(_defaultIoScratchBytes);
  int _smallIoCount = 0;

  int recoveredCorruptions = 0;
  int get ramBytes => _ramBytes;

  void beginDiskBatch() {
    _diskBatchDepth++;
  }

  void endDiskBatch() {
    if (_diskBatchDepth <= 0) return;
    _diskBatchDepth--;
    if (_diskBatchDepth > 0) return;
    for (final file in _openFiles.values) {
      _flushOpenFileBatch(file);
    }
  }

  /// True when every frame of [entryKey] can be read back without the
  /// compiled scene, either from compressed RAM or a completed disk file.
  bool hasAllFrames(String entryKey, int totalFrames) {
    if (totalFrames <= 0) return false;
    final cached = _ramEntries[entryKey];
    if (cached != null && cached.cachedCount >= totalFrames) return true;
    final file = _openFiles[entryKey];
    return file != null &&
        ((file.poster && totalFrames == 1 && file.writtenCount >= 1) ||
            (file.completed &&
                file.frameCount == totalFrames &&
                file.writtenCount >= totalFrames));
  }

  String? get diskCacheDirectory => _diskDir;

  void setDiskDirectory(String? dir) {
    final next = (dir == null || dir.isEmpty) ? null : dir;
    if (next == _diskDir) return;
    closeOpenFiles();
    _diskDir = next;
    if (next != null && isDiskCacheSupported) {
      PlatformDiskFs.ensureDirectory(next);
    }
  }

  Uint8List _ensureIoScratch(int needed) {
    if (_ioScratch.length >= needed) return _ioScratch;
    var next = _ioScratch.length;
    while (next < needed) {
      next *= 2;
    }
    _smallIoCount = 0;
    return _ioScratch = Uint8List(next);
  }

  void _recordIoUse(int usedBytes) {
    final wasmOversized =
        _isWasm && _wasmReadScratch.length > _softIoScratchLimit;
    if (_ioScratch.length <= _softIoScratchLimit && !wasmOversized) {
      _smallIoCount = 0;
      return;
    }
    if (usedBytes <= _defaultIoScratchBytes) {
      if (++_smallIoCount >= 16) {
        if (_ioScratch.length > _defaultIoScratchBytes) {
          _ioScratch = Uint8List(_defaultIoScratchBytes);
        }
        if (wasmOversized) {
          _wasmReadScratch = Uint8List(0);
        }
        _smallIoCount = 0;
      }
    } else {
      _smallIoCount = 0;
    }
  }

  void shrinkScratch([int targetCapacity = _defaultIoScratchBytes]) {
    _smallIoCount = 0;
    if (_ioScratch.length > targetCapacity) {
      _ioScratch = Uint8List(targetCapacity);
    }
    if (_isWasm) {
      if (_wasmReadScratch.length > targetCapacity) {
        _wasmReadScratch = Uint8List(0);
      }
      Lz4Codec.shrinkWasmScratch(targetCapacity);
    }
  }

  _OpenFlCacheFile? _lookupOpenFile(
    String entryKey,
    int width,
    int height,
    int frameCount,
    bool poster,
  ) {
    final existing = _openFiles.remove(entryKey);
    if (existing == null) return null;
    if (existing.width == width &&
        existing.height == height &&
        existing.frameCount == frameCount) {
      _openFiles[entryKey] = existing;
      return existing;
    }
    try {
      existing.handle.close();
    } catch (_) {}
    return null;
  }

  /// Tries to read and decode `[frameIndex]` from compressed RAM or disk `.flcache`
  /// into `dstBgra[0 .. width * height * 4)`. Returns `true` on valid cache hit.
  bool tryReadFrame({
    required String entryKey,
    required int width,
    required int height,
    required int totalFrames,
    required bool poster,
    required int frameIndex,
    required Uint8List dstBgra,
  }) {
    lastFrameFpHi = 0;
    lastFrameFpLo = 0;
    lastFrameHasBbox = false;
    lastFrameIsEmpty = false;
    lastFrameMinX = 0;
    lastFrameMinY = 0;
    lastFrameMaxX = 0;
    lastFrameMaxY = 0;
    final expectedBytes = width * height * 4;
    if (frameIndex < 0 ||
        frameIndex >= totalFrames ||
        dstBgra.length < expectedBytes) {
      return false;
    }

    // 1. Hot compressed-RAM LRU check.
    final entry = _ramEntries[entryKey];
    final ram = entry?.getFrame(frameIndex);
    if (ram != null) {
      _lruTouch(ram);
      final payload = ram.box.bytes;
      if (_decodePayload(
        payload,
        0,
        payload.length,
        ram.isRaw,
        dstBgra,
        expectedBytes,
      )) {
        readStats?.ramHits++;
        if (computeFingerprints) {
          if (ram.fpHi == 0 && ram.fpLo == 0) {
            final (fpHi, fpLo) = frameFingerprint(
              ram.crc31,
              payload,
              0,
              payload.length,
              ram.isRaw,
            );
            ram.fpHi = fpHi;
            ram.fpLo = fpLo;
          }
          lastFrameFpHi = ram.fpHi;
          lastFrameFpLo = ram.fpLo;
        }
        final box = ram.box;
        if (!box.hasBbox) {
          final b = findNonZeroBboxBgra(dstBgra, width, height);
          box
            ..hasBbox = true
            ..isEmpty = b.isEmpty
            ..minX = b.minX
            ..minY = b.minY
            ..maxX = b.maxX
            ..maxY = b.maxY;
        }
        lastFrameHasBbox = true;
        lastFrameIsEmpty = box.isEmpty;
        lastFrameMinX = box.minX;
        lastFrameMinY = box.minY;
        lastFrameMaxX = box.maxX;
        lastFrameMaxY = box.maxY;
        return true;
      }
      _removeRamFrame(ram);
    }

    // 2. Disk `.flcache` check.
    final dir = _diskDir;
    if (dir == null || !isDiskCacheSupported) return false;
    final file = _openOrCreateFile(
      entryKey: entryKey,
      width: width,
      height: height,
      frameCount: totalFrames,
      poster: poster,
      createIfMissing: false,
    );
    if (file == null) return false;

    final offset = file.offsets[frameIndex];
    if (offset == 0) return false;
    final storedLen = file.lengths[frameIndex];
    final meta = file.metas[frameIndex];
    final isRaw = (meta >>> 31) != 0;
    final expectedCrc = meta & 0x7FFFFFFF;
    if (offset < file.payloadStart ||
        storedLen <= 0 ||
        storedLen > expectedBytes) {
      _resetCorruptFile(file);
      return false;
    }

    final buf = _ensureIoScratch(storedLen);
    try {
      if (offset > file.handle.length - storedLen ||
          !file.handle.readExactAt(offset, buf, storedLen)) {
        _resetCorruptFile(file);
        return false;
      }
    } catch (_) {
      _resetCorruptFile(file);
      return false;
    }

    if (!_decodePayload(
      buf,
      0,
      storedLen,
      isRaw,
      dstBgra,
      expectedBytes,
      expectedCrc: expectedCrc,
    )) {
      _resetCorruptFile(file);
      return false;
    }

    // Warm compressed RAM LRU on disk hit for repeated loops.
    var fpHi = 0;
    var fpLo = 0;
    if (computeFingerprints) {
      (fpHi, fpLo) = frameFingerprint(expectedCrc, buf, 0, storedLen, isRaw);
    }
    final diskBbox = findNonZeroBboxBgra(dstBgra, width, height);
    _putRam(
      entryKey: entryKey,
      frameIndex: frameIndex,
      totalFrames: totalFrames,
      bytes: buf,
      start: 0,
      length: storedLen,
      isRaw: isRaw,
      crc31: expectedCrc,
      fpHi: fpHi,
      fpLo: fpLo,
      bbox: diskBbox,
    );
    _recordIoUse(storedLen);
    lastFrameFpHi = fpHi;
    lastFrameFpLo = fpLo;
    lastFrameHasBbox = true;
    lastFrameIsEmpty = diskBbox.isEmpty;
    lastFrameMinX = diskBbox.minX;
    lastFrameMinY = diskBbox.minY;
    lastFrameMaxX = diskBbox.maxX;
    lastFrameMaxY = diskBbox.maxY;
    readStats?.diskHits++;
    return true;
  }

  /// Compresses `srcBgra[0 .. width * height * 4)` via LZ4 and saves into RAM LRU
  /// and (when enabled) append-only `<entryKey>.flcache`.
  ({int compressedBytes, int entryDiskBytes, int crc31, int fpHi, int fpLo})
  storeFrame({
    required String entryKey,
    required int width,
    required int height,
    required int totalFrames,
    required bool poster,
    required int frameIndex,
    required Uint8List srcBgra,
    required Lz4Scratch scratch,
    ({bool isEmpty, int minX, int minY, int maxX, int maxY})? bbox,
  }) {
    final expectedBytes = width * height * 4;
    if (frameIndex < 0 ||
        frameIndex >= totalFrames ||
        srcBgra.length < expectedBytes) {
      return (
        compressedBytes: 0,
        entryDiskBytes: 0,
        crc31: 0,
        fpHi: 0,
        fpLo: 0,
      );
    }

    final maxOut = Lz4Codec.maxCompressedLength(expectedBytes);
    final dst = scratch.ensureOutputCapacity(maxOut);
    final native = useNativeEncoder && expectedBytes > 0
        ? encodeCacheFrameNative(
            srcBgra,
            expectedBytes,
            dst,
            scratch.hashTable,
            _crcTable,
          )
        : null;
    final int written;
    if (native != null) {
      written = native.length;
      readStats?.nativeEncodes++;
    } else if (_isWasm) {
      written = Lz4Codec.compressIntoWasmMonoDst(
        srcBgra,
        expectedBytes,
        dst,
        scratch.hashTable,
        abortAtLength: expectedBytes,
      );
      readStats?.dartEncodes++;
    } else {
      written = Lz4Codec.compressInto(
        srcBgra,
        expectedBytes,
        dst,
        scratch.hashTable,
        abortAtLength: expectedBytes,
      );
      readStats?.dartEncodes++;
    }
    final bool isRaw;
    final Uint8List srcPayload;
    final int payloadLen;
    if (written < 0 || written >= expectedBytes) {
      isRaw = true;
      srcPayload = srcBgra;
      payloadLen = expectedBytes;
    } else {
      isRaw = false;
      srcPayload = dst;
      payloadLen = written;
    }
    final int check;
    var fpHi = 0;
    var fpLo = 0;
    if (native != null) {
      check = native.crc;
      if (computeFingerprints) {
        fpHi = native.fpHi;
        fpLo = native.fpLo;
      }
    } else if (_isWasm) {
      // Keep the WasmGC hot loops 100% monomorphic: `dst` (from Lz4Scratch) is
      // always a concrete U8List; only rare raw fallback frames copy `srcBgra`
      // once into `_wasmReadScratch`.
      final Uint8List monoPayload;
      if (!isRaw) {
        monoPayload = dst;
      } else {
        var rBuf = _wasmReadScratch;
        if (rBuf.length < expectedBytes) {
          rBuf = _wasmReadScratch = Uint8List(expectedBytes);
        }
        rBuf.setRange(0, expectedBytes, srcBgra, 0);
        monoPayload = rBuf;
      }
      if (computeFingerprints) {
        (check, fpHi, fpLo) = _crcAndFingerprint(
          monoPayload,
          payloadLen,
          isRaw,
        );
      } else {
        check = crc31(monoPayload, 0, payloadLen);
      }
    } else if (computeFingerprints) {
      (check, fpHi, fpLo) = _crcAndFingerprint(srcPayload, payloadLen, isRaw);
    } else {
      check = crc31(srcPayload, 0, payloadLen);
    }
    lastFrameFpHi = fpHi;
    lastFrameFpLo = fpLo;

    _putRam(
      entryKey: entryKey,
      frameIndex: frameIndex,
      totalFrames: totalFrames,
      bytes: srcPayload,
      start: 0,
      length: payloadLen,
      isRaw: isRaw,
      crc31: check,
      fpHi: fpHi,
      fpLo: fpLo,
      bbox: bbox,
    );
    scratch.recordOutputUse(maxOut);

    var diskSize = 0;
    final dir = _diskDir;
    if (dir != null && isDiskCacheSupported) {
      final file = _openOrCreateFile(
        entryKey: entryKey,
        width: width,
        height: height,
        frameCount: totalFrames,
        poster: poster,
        createIfMissing: true,
        minimumPayloadBytes: payloadLen,
      );
      if (file != null) {
        diskSize = _appendFrameToDisk(
          file,
          frameIndex,
          srcPayload,
          payloadLen,
          isRaw,
          check,
        );
      }
    }
    return (
      compressedBytes: payloadLen,
      entryDiskBytes: diskSize,
      crc31: check,
      fpHi: fpHi,
      fpLo: fpLo,
    );
  }

  bool deleteDiskEntry(String entryKey) {
    final open = _openFiles.remove(entryKey);
    if (open != null) {
      try {
        open.handle.close();
      } catch (_) {}
    }
    final dir = _diskDir;
    if (dir == null || !isDiskCacheSupported) return false;
    return PlatformDiskFs.deleteFile(joinPath(dir, '$entryKey.flcache'));
  }

  /// Aliases [toFrameIndex] to reuse [fromFrameIndex]'s compressed RAM payload
  /// and on-disk `.flcache` payload without duplicating compressed bytes.
  ({int entryDiskBytes, int fpHi, int fpLo, bool aliased}) aliasFrame({
    required String entryKey,
    required int width,
    required int height,
    required int totalFrames,
    required bool poster,
    required int fromFrameIndex,
    required int toFrameIndex,
  }) {
    final expectedBytes = width * height * 4;
    if (fromFrameIndex < 0 ||
        toFrameIndex < 0 ||
        fromFrameIndex >= totalFrames ||
        toFrameIndex >= totalFrames) {
      return (entryDiskBytes: 0, fpHi: 0, fpLo: 0, aliased: false);
    }
    var fpHi = 0;
    var fpLo = 0;
    var ok = false;

    final srcEntry = _ramEntries[entryKey];
    final srcRam = srcEntry?.getFrame(fromFrameIndex);
    if (srcRam != null) {
      _lruTouch(srcRam);
      if (computeFingerprints) {
        if (srcRam.fpHi == 0 && srcRam.fpLo == 0) {
          final payload = srcRam.box.bytes;
          final (fpHiVal, fpLoVal) = frameFingerprint(
            srcRam.crc31,
            payload,
            0,
            payload.length,
            srcRam.isRaw,
          );
          srcRam.fpHi = fpHiVal;
          srcRam.fpLo = fpLoVal;
        }
        fpHi = srcRam.fpHi;
        fpLo = srcRam.fpLo;
      }
      _putAliasRam(
        entryKey: entryKey,
        frameIndex: toFrameIndex,
        totalFrames: totalFrames,
        source: srcRam,
      );
      ok = true;
    }

    var diskSize = 0;
    final dir = _diskDir;
    if (dir != null && isDiskCacheSupported && expectedBytes > 0) {
      final file = _openOrCreateFile(
        entryKey: entryKey,
        width: width,
        height: height,
        frameCount: totalFrames,
        poster: poster,
        createIfMissing: false,
      );
      if (file != null && file.offsets[fromFrameIndex] != 0) {
        if (computeFingerprints && !ok) {
          final storedLen = file.lengths[fromFrameIndex];
          final meta = file.metas[fromFrameIndex];
          final isRaw = (meta >>> 31) != 0;
          final expectedCrc = meta & 0x7FFFFFFF;
          final offset = file.offsets[fromFrameIndex];
          final buf = _ensureIoScratch(storedLen);
          if (storedLen > 0 &&
              offset >= file.payloadStart &&
              file.handle.readExactAt(offset, buf, storedLen)) {
            (fpHi, fpLo) = frameFingerprint(
              expectedCrc,
              buf,
              0,
              storedLen,
              isRaw,
            );
          }
          _recordIoUse(storedLen);
        }
        diskSize = _aliasDiskSlot(file, fromFrameIndex, toFrameIndex);
        ok = true;
      }
    }
    if (ok) {
      lastFrameFpHi = fpHi;
      lastFrameFpLo = fpLo;
    }
    return (entryDiskBytes: diskSize, fpHi: fpHi, fpLo: fpLo, aliased: ok);
  }

  void evictEntryRam(String entryKey) {
    _oversizedEntries.remove(entryKey);
    final entry = _ramEntries.remove(entryKey);
    if (entry == null) return;
    for (final frame
        in (entry.dense != null
            ? entry.dense!.whereType<_RamFrame>()
            : entry.sparse!.values)) {
      _lruUnlink(frame);
      if (--frame.box.refs == 0) {
        _ramBytes -= frame.box.bytes.length;
      }
    }
  }

  void closeOpenFiles() {
    for (final open in _openFiles.values) {
      _flushOpenFileBatch(open);
      try {
        open.handle.close();
      } catch (_) {}
    }
    _openFiles.clear();
  }

  void clearRam() {
    _ramEntries.clear();
    _oversizedEntries.clear();
    _lruHead = null;
    _lruTail = null;
    _ramBytes = 0;
    shrinkScratch();
  }

  void dispose() {
    closeOpenFiles();
    clearRam();
  }

  bool _decodePayload(
    Uint8List src,
    int offset,
    int length,
    bool isRaw,
    Uint8List dstBgra,
    int expectedBytes, {
    int? expectedCrc,
  }) {
    if (useNativeDecoder) {
      final decoded = decodeCacheFrameNative(
        src,
        offset,
        length,
        dstBgra,
        expectedBytes,
        isRaw,
        expectedCrc,
        _crcTable,
      );
      if (decoded != null) {
        readStats?.nativeDecodes++;
        return decoded;
      }
    }
    readStats?.dartDecodes++;
    if (expectedCrc != null && crc31(src, offset, length) != expectedCrc) {
      return false;
    }
    if (isRaw) {
      if (length != expectedBytes) return false;
      dstBgra.setRange(0, expectedBytes, src, offset);
      return true;
    }
    try {
      final decoded = (_isWasm && offset == 0)
          ? Lz4Codec.decompressIntoWasmMono(src, length, dstBgra, expectedBytes)
          : Lz4Codec.decompressInto(
              src,
              offset,
              length,
              dstBgra,
              expectedBytes,
            );
      assert(decoded == expectedBytes);
      return true;
    } on FormatException {
      return false;
    }
  }

  void _lruLinkTail(_RamFrame frame) {
    frame.lruPrev = _lruTail;
    frame.lruNext = null;
    final tail = _lruTail;
    if (tail != null) {
      tail.lruNext = frame;
    } else {
      _lruHead = frame;
    }
    _lruTail = frame;
  }

  void _lruUnlink(_RamFrame frame) {
    final prev = frame.lruPrev;
    final next = frame.lruNext;
    if (prev != null) {
      prev.lruNext = next;
    } else {
      _lruHead = next;
    }
    if (next != null) {
      next.lruPrev = prev;
    } else {
      _lruTail = prev;
    }
    frame.lruPrev = null;
    frame.lruNext = null;
  }

  void _lruTouch(_RamFrame frame) {
    frame.lastUsed = ++_ramClock;
    if (identical(_lruTail, frame)) return;
    _lruUnlink(frame);
    _lruLinkTail(frame);
  }

  void _putAliasRam({
    required String entryKey,
    required int frameIndex,
    required int totalFrames,
    required _RamFrame source,
  }) {
    final box = source.box;
    if (maximumRamBytes <= 0 || box.bytes.length > maximumRamBytes) return;
    var entry = _ramEntries[entryKey];
    if (entry == null) {
      entry = _ramEntries[entryKey] = _RamEntry(entryKey, totalFrames);
    } else if (totalFrames > 0) {
      entry.totalFrames = totalFrames;
    }
    final existing = entry.getFrame(frameIndex);
    if (existing != null) {
      if (identical(existing.box, box)) {
        _lruTouch(existing);
        return;
      }
      _removeRamFrame(existing);
      entry = _ramEntries[entryKey] ??= _RamEntry(entryKey, totalFrames);
    }
    box.refs++;
    final frame = _RamFrame(
      entryKey: entryKey,
      frameIndex: frameIndex,
      box: box,
      isRaw: source.isRaw,
      crc31: source.crc31,
      fpHi: source.fpHi,
      fpLo: source.fpLo,
      lastUsed: ++_ramClock,
    );
    entry.setFrame(frameIndex, frame);
    entry.cachedCount++;
    _lruLinkTail(frame);
    _updateOversizedFlag(entry);
  }

  void _putRam({
    required String entryKey,
    required int frameIndex,
    int totalFrames = 0,
    required Uint8List bytes,
    required int start,
    required int length,
    required bool isRaw,
    required int crc31,
    required int fpHi,
    required int fpLo,
    ({bool isEmpty, int minX, int minY, int maxX, int maxY})? bbox,
  }) {
    if (maximumRamBytes <= 0 || length > maximumRamBytes) return;
    var entry = _ramEntries[entryKey];
    if (entry != null) {
      if (totalFrames > 0) entry.totalFrames = totalFrames;
      final existing = entry.getFrame(frameIndex);
      if (existing != null) {
        _removeRamFrame(existing);
        entry = _ramEntries[entryKey];
      }
    }
    final prevCount = entry?.cachedCount ?? 0;
    final prevBytes = entry?.ramBytes ?? 0;
    final knownTotal = entry?.totalFrames ?? totalFrames;
    final isOversized = _wouldExceedRam(
      knownTotal,
      prevCount + 1,
      prevBytes + length,
    );
    if (isOversized) {
      _oversizedEntries.add(entryKey);
      // Evict only oversized entries' frames; never cannibalize smaller loops
      // that can fit completely in RAM just to buffer an un-cacheable stream.
      _evictOversizedFor(length);
      if (ramBytes + length > maximumRamBytes) return;
    } else {
      _oversizedEntries.remove(entryKey);
      _makeRamRoom(length, protectedEntry: entryKey);
    }
    entry = _ramEntries[entryKey] ??= _RamEntry(entryKey, totalFrames);
    if (totalFrames > 0) entry.totalFrames = totalFrames;
    final copy = Uint8List(length)..setRange(0, length, bytes, start);
    final box = _RamPayloadBox(
      copy,
      hasBbox: bbox != null,
      isEmpty: bbox?.isEmpty ?? false,
      minX: bbox?.minX ?? 0,
      minY: bbox?.minY ?? 0,
      maxX: bbox?.maxX ?? 0,
      maxY: bbox?.maxY ?? 0,
    )..refs = 1;
    final frame = _RamFrame(
      entryKey: entryKey,
      frameIndex: frameIndex,
      box: box,
      isRaw: isRaw,
      crc31: crc31,
      fpHi: fpHi,
      fpLo: fpLo,
      lastUsed: ++_ramClock,
    );
    entry.setFrame(frameIndex, frame);
    entry.cachedCount++;
    entry.ramBytes += length;
    _ramBytes += length;
    _lruLinkTail(frame);
    _updateOversizedFlag(entry);
  }

  bool _wouldExceedRam(int total, int cachedCount, int entryBytes) {
    if (total > 0 && cachedCount >= 1 && cachedCount < total) {
      final estimatedLoopBytes = (entryBytes * total) ~/ cachedCount;
      // On frame 1 require a 1.25x margin (frame 0 can be denser/lighter);
      // from frame 2 onward use the direct loop estimate.
      final threshold = cachedCount == 1
          ? (maximumRamBytes * 5) ~/ 4
          : maximumRamBytes;
      return estimatedLoopBytes > threshold;
    }
    return false;
  }

  void _updateOversizedFlag(_RamEntry entry) {
    if (_wouldExceedRam(entry.totalFrames, entry.cachedCount, entry.ramBytes)) {
      entry.oversized = true;
      _oversizedEntries.add(entry.entryKey);
    } else {
      entry.oversized = false;
      _oversizedEntries.remove(entry.entryKey);
    }
  }

  void _evictOversizedFor(int added) {
    while (ramBytes + added > maximumRamBytes && _oversizedEntries.isNotEmpty) {
      _RamEntry? victimEntry;
      for (final candidate in _oversizedEntries) {
        final e = _ramEntries[candidate];
        if (e != null && e.cachedCount > 0) {
          victimEntry = e;
          break;
        }
      }
      if (victimEntry == null) {
        _oversizedEntries.clear();
        break;
      }
      final victimFrame = victimEntry.takeFirstFrame();
      if (victimFrame == null) {
        _oversizedEntries.remove(victimEntry.entryKey);
        continue;
      }
      _removeRamFrame(victimFrame);
    }
  }

  void _makeRamRoom(int added, {String? protectedEntry}) {
    while (ramBytes + added > maximumRamBytes) {
      // Scan/loop-resistant eviction: evict frames from un-cacheable giant
      // loops before cannibalizing smaller loops that can warm completely and
      // release their compiled scenes.
      var evictedOversized = false;
      if (_oversizedEntries.isNotEmpty) {
        _RamEntry? victimEntry;
        for (final candidate in _oversizedEntries) {
          final e = _ramEntries[candidate];
          if (e == null || e.cachedCount == 0) continue;
          if (candidate != protectedEntry) {
            victimEntry = e;
            break;
          }
          victimEntry ??= e;
        }
        if (victimEntry != null) {
          final victimFrame = victimEntry.takeFirstFrame();
          if (victimFrame != null) {
            _removeRamFrame(victimFrame);
            evictedOversized = true;
          } else {
            _oversizedEntries.remove(victimEntry.entryKey);
          }
        }
      }
      if (evictedOversized) continue;

      final oldest = _lruHead;
      if (oldest == null) break;
      _removeRamFrame(oldest);
    }
  }

  void _removeRamFrame(_RamFrame frame) {
    _lruUnlink(frame);
    final entry = _ramEntries[frame.entryKey];
    if (entry != null) {
      entry.clearSlot(frame.frameIndex);
      entry.cachedCount--;
    }
    if (--frame.box.refs == 0) {
      final bytesLen = frame.box.bytes.length;
      _ramBytes -= bytesLen;
      if (entry != null) {
        entry.ramBytes = entry.ramBytes > bytesLen
            ? entry.ramBytes - bytesLen
            : 0;
      }
    }
    if (entry != null) {
      if (entry.cachedCount <= 0) {
        _ramEntries.remove(frame.entryKey);
        _oversizedEntries.remove(frame.entryKey);
      } else {
        _updateOversizedFlag(entry);
      }
    }
  }

  _OpenFlCacheFile? _openOrCreateFile({
    required String entryKey,
    required int width,
    required int height,
    required int frameCount,
    required bool poster,
    required bool createIfMissing,
    int minimumPayloadBytes = 1,
  }) {
    // Leave room for the frame payload. Check before multiplying or
    // opening a file, since frameCount comes from the authored composition.
    if (maximumDiskBytes <= headerSize + minimumPayloadBytes) return null;
    final maxIndexBytes = math.min(
      _maximumIndexBytes,
      maximumDiskBytes - headerSize - minimumPayloadBytes,
    );
    if (frameCount <= 0 || frameCount > maxIndexBytes ~/ slotSize) return null;
    final existing = _lookupOpenFile(
      entryKey,
      width,
      height,
      frameCount,
      poster,
    );
    if (existing != null) return existing;

    final dir = _diskDir;
    if (dir == null) return null;
    final path = joinPath(dir, '$entryKey.flcache');
    if (!createIfMissing && !PlatformDiskFs.exists(path)) return null;

    final maxOpen = math.max(1, maximumOpenFiles);
    while (_openFiles.length >= maxOpen) {
      final oldestKey = _openFiles.keys.first;
      final victim = _openFiles.remove(oldestKey);
      readStats?.fileEvictions++;
      if (victim != null) _flushOpenFileBatch(victim);
      try {
        victim?.handle.close();
      } catch (_) {}
    }

    final handle = PlatformDiskFs.openReadWrite(path);
    if (handle == null) return null;
    readStats?.fileOpens++;

    final expectedBytes = width * height * 4;
    final payloadStart = headerSize + frameCount * slotSize;

    try {
      final len = handle.length;
      if (len >= 8 && handle.readExactAt(0, _headerScratch, 8)) {
        final bd = ByteData.sublistView(_headerScratch);
        final fileMagic = bd.getUint32(0, Endian.little);
        final fileVersion = bd.getUint32(4, Endian.little);

        if (fileMagic == magic && fileVersion != version) {
          // Storage format upgrade (e.g. FLC1 v2 -> v3): cleanly invalidate
          // without counting as disk corruption.
          if (!createIfMissing) {
            handle.close();
            PlatformDiskFs.deleteFile(path);
            return null;
          }
        } else if (fileMagic == magic &&
            fileVersion == version &&
            len >= headerSize &&
            handle.readExactAt(0, _headerScratch, headerSize)) {
          final fw = bd.getInt32(8, Endian.little);
          final fh = bd.getInt32(12, Endian.little);
          final fCount = bd.getInt32(16, Endian.little);
          final flags = bd.getUint32(20, Endian.little);
          final fUncomp = bd.getUint32(28, Endian.little);
          final fRasterVersion = bd.getUint32(32, Endian.little);

          if (fRasterVersion != rasterVersion) {
            // Raster semantics upgrade: cleanly invalidate stale pixels
            // without counting as disk corruption.
            if (!createIfMissing) {
              handle.close();
              PlatformDiskFs.deleteFile(path);
              return null;
            }
          } else if (len >= payloadStart &&
              fw == width &&
              fh == height &&
              fCount == frameCount &&
              fUncomp == expectedBytes) {
            final indexBytesLen = frameCount * slotSize;
            final idxBuf = _ensureIoScratch(indexBytesLen);
            if (handle.readExactAt(headerSize, idxBuf, indexBytesLen)) {
              final ibd = ByteData.sublistView(idxBuf, 0, indexBytesLen);
              final offsets = Uint64List(frameCount);
              final lengths = Uint32List(frameCount);
              final metas = Uint32List(frameCount);
              var validCount = 0;
              var corruptIndex = false;
              var maxEnd = payloadStart;
              for (var i = 0; i < frameCount; i++) {
                final s = i * slotSize;
                final off = ibd.getUint64(s, Endian.little);
                final l = ibd.getUint32(s + 8, Endian.little);
                final m = ibd.getUint32(s + 12, Endian.little);
                if (off == 0) continue;
                if (off >= payloadStart &&
                    l > 0 &&
                    l <= expectedBytes &&
                    off <= len - l) {
                  offsets[i] = off;
                  lengths[i] = l;
                  metas[i] = m;
                  validCount++;
                  maxEnd = math.max(maxEnd, off + l);
                } else {
                  corruptIndex = true;
                  break;
                }
              }
              if (!corruptIndex) {
                if (maxEnd < len) {
                  // Trim dangling incomplete frame tail left by an interrupted write.
                  recoveredCorruptions++;
                  handle.truncate(maxEnd);
                }
                final completed =
                    (flags & flagCompleted) != 0 && validCount == frameCount;
                final opened = _OpenFlCacheFile(
                  entryKey: entryKey,
                  path: path,
                  handle: handle,
                  width: width,
                  height: height,
                  frameCount: frameCount,
                  uncompressedFrameBytes: expectedBytes,
                  poster: poster,
                  completed: completed,
                  writtenCount: validCount,
                  fileBytes: maxEnd,
                  offsets: offsets,
                  lengths: lengths,
                  metas: metas,
                );
                _openFiles[entryKey] = opened;
                return opened;
              }
            }
            recoveredCorruptions++;
            if (!createIfMissing) {
              handle.close();
              PlatformDiskFs.deleteFile(path);
              return null;
            }
          } else {
            // Header mismatch or truncated payload.
            recoveredCorruptions++;
            if (!createIfMissing) {
              handle.close();
              PlatformDiskFs.deleteFile(path);
              return null;
            }
          }
        } else {
          // Corrupt magic or truncated header.
          recoveredCorruptions++;
          if (!createIfMissing) {
            handle.close();
            PlatformDiskFs.deleteFile(path);
            return null;
          }
        }
      } else if (len > 0 || !createIfMissing) {
        recoveredCorruptions++;
        if (!createIfMissing) {
          handle.close();
          PlatformDiskFs.deleteFile(path);
          return null;
        }
      }

      // Initialize clean `.flcache` header + empty index table.
      handle.truncate(0);
      _headerScratch.fillRange(0, headerSize, 0);
      final hbd = ByteData.sublistView(_headerScratch);
      hbd.setUint32(0, magic, Endian.little);
      hbd.setUint32(4, version, Endian.little);
      hbd.setInt32(8, width, Endian.little);
      hbd.setInt32(12, height, Endian.little);
      hbd.setInt32(16, frameCount, Endian.little);
      hbd.setUint32(20, poster ? flagPoster : 0, Endian.little);
      hbd.setUint32(24, 0, Endian.little);
      hbd.setUint32(28, expectedBytes, Endian.little);
      hbd.setUint32(32, rasterVersion, Endian.little);
      handle.writeAt(0, _headerScratch, 0, headerSize);

      final indexBytesLen = frameCount * slotSize;
      final zeroIdx = _ensureIoScratch(indexBytesLen);
      zeroIdx.fillRange(0, indexBytesLen, 0);
      handle.writeAt(headerSize, zeroIdx, 0, indexBytesLen);

      final created = _OpenFlCacheFile(
        entryKey: entryKey,
        path: path,
        handle: handle,
        width: width,
        height: height,
        frameCount: frameCount,
        uncompressedFrameBytes: expectedBytes,
        poster: poster,
        completed: false,
        writtenCount: 0,
        fileBytes: payloadStart,
        offsets: Uint64List(frameCount),
        lengths: Uint32List(frameCount),
        metas: Uint32List(frameCount),
      );
      _openFiles[entryKey] = created;
      return created;
    } catch (_) {
      recoveredCorruptions++;
      try {
        handle.close();
      } catch (_) {}
      PlatformDiskFs.deleteFile(path);
      return null;
    }
  }

  bool _syncIndexFromDisk(_OpenFlCacheFile file, int diskLen) {
    if (diskLen < file.payloadStart) return false;
    final indexBytesLen = file.frameCount * slotSize;
    final idxBuf = _ensureIoScratch(indexBytesLen);
    if (!file.handle.readExactAt(headerSize, idxBuf, indexBytesLen)) {
      return false;
    }
    final ibd = ByteData.sublistView(idxBuf, 0, indexBytesLen);
    var validCount = 0;
    for (var i = 0; i < file.frameCount; i++) {
      final s = i * slotSize;
      final off = ibd.getUint64(s, Endian.little);
      final l = ibd.getUint32(s + 8, Endian.little);
      final m = ibd.getUint32(s + 12, Endian.little);
      if (off >= file.payloadStart &&
          l > 0 &&
          l <= file.uncompressedFrameBytes &&
          off <= diskLen - l) {
        file.offsets[i] = off;
        file.lengths[i] = l;
        file.metas[i] = m;
        validCount++;
      } else {
        file.offsets[i] = 0;
        file.lengths[i] = 0;
        file.metas[i] = 0;
      }
    }
    file.writtenCount = validCount;
    file.completed = validCount >= file.frameCount;
    file.fileBytes = diskLen;
    return true;
  }

  void _markSlotDirty(_OpenFlCacheFile file, int frameIndex) {
    if (file.dirtySlotMin < 0 || frameIndex < file.dirtySlotMin) {
      file.dirtySlotMin = frameIndex;
    }
    if (frameIndex > file.dirtySlotMax) {
      file.dirtySlotMax = frameIndex;
    }
    file.dirtyHeader = true;
  }

  void _flushOpenFileBatch(_OpenFlCacheFile file) {
    if (file.dirtySlotMin < 0 && !file.dirtyHeader) {
      file.syncedInBatch = false;
      return;
    }
    try {
      if (file.dirtySlotMin >= 0) {
        final minIdx = file.dirtySlotMin;
        final maxIdx = file.dirtySlotMax;
        final count = maxIdx - minIdx + 1;
        if (count == 1) {
          final sbd = ByteData.sublistView(_slotScratch);
          sbd.setUint64(0, file.offsets[minIdx], Endian.little);
          sbd.setUint32(8, file.lengths[minIdx], Endian.little);
          sbd.setUint32(12, file.metas[minIdx], Endian.little);
          file.handle.writeAt(
            headerSize + minIdx * slotSize,
            _slotScratch,
            0,
            slotSize,
          );
        } else {
          final byteLen = count * slotSize;
          final buf = _ensureIoScratch(byteLen);
          final bd = ByteData.sublistView(buf, 0, byteLen);
          for (var i = 0; i < count; i++) {
            final idx = minIdx + i;
            final off = i * slotSize;
            bd.setUint64(off, file.offsets[idx], Endian.little);
            bd.setUint32(off + 8, file.lengths[idx], Endian.little);
            bd.setUint32(off + 12, file.metas[idx], Endian.little);
          }
          file.handle.writeAt(headerSize + minIdx * slotSize, buf, 0, byteLen);
          _recordIoUse(byteLen);
        }
      }
      if (file.dirtyHeader) {
        final flags =
            (file.poster ? flagPoster : 0) |
            (file.completed ? flagCompleted : 0);
        final hbd = ByteData.sublistView(_headerScratch);
        hbd.setUint32(0, flags, Endian.little);
        hbd.setUint32(4, file.writtenCount, Endian.little);
        file.handle.writeAt(20, _headerScratch, 0, 8);
      }
    } catch (_) {
      recoveredCorruptions++;
    } finally {
      file.dirtySlotMin = -1;
      file.dirtySlotMax = -1;
      file.dirtyHeader = false;
      file.syncedInBatch = false;
    }
  }

  bool _ensureDiskSynced(_OpenFlCacheFile file) {
    if (_diskBatchDepth > 0 && file.syncedInBatch) return true;
    final diskLen = file.handle.length;
    if (diskLen != file.fileBytes) {
      if (diskLen < file.payloadStart || !_syncIndexFromDisk(file, diskLen)) {
        _openFiles.remove(file.entryKey);
        try {
          file.handle.close();
        } catch (_) {}
        return false;
      }
    }
    if (_diskBatchDepth > 0) file.syncedInBatch = true;
    return true;
  }

  int _aliasDiskSlot(_OpenFlCacheFile file, int fromIndex, int toIndex) {
    if (file.offsets[toIndex] != 0) return file.fileBytes;
    try {
      if (!_ensureDiskSynced(file)) return 0;
      if (file.offsets[toIndex] != 0) return file.fileBytes;
      final writeOffset = file.offsets[fromIndex];
      final writeLen = file.lengths[fromIndex];
      final writeMeta = file.metas[fromIndex];
      if (writeOffset == 0 || writeLen <= 0) return file.fileBytes;
      file.offsets[toIndex] = writeOffset;
      file.lengths[toIndex] = writeLen;
      file.metas[toIndex] = writeMeta;
      file.writtenCount++;
      final nowComplete = file.writtenCount >= file.frameCount;
      file.completed = nowComplete;
      if (_diskBatchDepth > 0) {
        _markSlotDirty(file, toIndex);
        return file.fileBytes;
      }
      final sbd = ByteData.sublistView(_slotScratch);
      sbd.setUint64(0, writeOffset, Endian.little);
      sbd.setUint32(8, writeLen, Endian.little);
      sbd.setUint32(12, writeMeta, Endian.little);
      file.handle.writeAt(
        headerSize + toIndex * slotSize,
        _slotScratch,
        0,
        slotSize,
      );
      final flags =
          (file.poster ? flagPoster : 0) | (nowComplete ? flagCompleted : 0);
      final hbd = ByteData.sublistView(_headerScratch);
      hbd.setUint32(0, flags, Endian.little);
      hbd.setUint32(4, file.writtenCount, Endian.little);
      file.handle.writeAt(20, _headerScratch, 0, 8);
      return file.fileBytes;
    } catch (_) {
      recoveredCorruptions++;
      return file.fileBytes;
    }
  }

  int _appendFrameToDisk(
    _OpenFlCacheFile file,
    int frameIndex,
    Uint8List payload,
    int payloadLen,
    bool isRaw,
    int check,
  ) {
    // Already recorded on disk? Return current file size without duplicating.
    if (file.offsets[frameIndex] != 0) {
      return file.fileBytes;
    }
    try {
      if (!_ensureDiskSynced(file)) return 0;
      if (file.offsets[frameIndex] != 0) {
        return file.fileBytes;
      }
      final writeOffset = math.max(file.payloadStart, file.fileBytes);
      file.handle.writeAt(writeOffset, payload, 0, payloadLen);

      final meta = (isRaw ? (1 << 31) : 0) | (check & 0x7FFFFFFF);
      file.offsets[frameIndex] = writeOffset;
      file.lengths[frameIndex] = payloadLen;
      file.metas[frameIndex] = meta;
      file.writtenCount++;
      file.fileBytes = writeOffset + payloadLen;

      final nowComplete = file.writtenCount >= file.frameCount;
      file.completed = nowComplete;
      if (_diskBatchDepth > 0) {
        _markSlotDirty(file, frameIndex);
        return file.fileBytes;
      }
      final sbd = ByteData.sublistView(_slotScratch);
      sbd.setUint64(0, writeOffset, Endian.little);
      sbd.setUint32(8, payloadLen, Endian.little);
      sbd.setUint32(12, meta, Endian.little);
      file.handle.writeAt(
        headerSize + frameIndex * slotSize,
        _slotScratch,
        0,
        slotSize,
      );
      final flags =
          (file.poster ? flagPoster : 0) | (nowComplete ? flagCompleted : 0);
      final hbd = ByteData.sublistView(_headerScratch);
      hbd.setUint32(0, flags, Endian.little);
      hbd.setUint32(4, file.writtenCount, Endian.little);
      file.handle.writeAt(20, _headerScratch, 0, 8);
      return file.fileBytes;
    } catch (_) {
      recoveredCorruptions++;
      return file.fileBytes;
    }
  }

  void _resetCorruptFile(_OpenFlCacheFile file) {
    recoveredCorruptions++;
    _openFiles.remove(file.entryKey);
    try {
      file.handle.close();
    } catch (_) {}
    PlatformDiskFs.deleteFile(file.path);
  }
}
