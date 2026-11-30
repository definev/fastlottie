import 'dart:io';
import 'dart:typed_data';

final class _InflateAccum {
  _InflateAccum(this.maximumBytes, int expectedIsize)
    : out = expectedIsize > 0 && expectedIsize <= maximumBytes
          ? Uint8List(expectedIsize)
          : null;

  final int maximumBytes;
  Uint8List? out;
  BytesBuilder? fallback;
  int length = 0;

  void drain(RawZLibFilter filter, {required bool flush}) {
    while (true) {
      final chunk = filter.processed(flush: flush);
      if (chunk == null) break;
      final n = chunk.length;
      if (length + n > maximumBytes) {
        throw const FormatException('GZip payload exceeds decode budget');
      }
      final pre = out;
      if (pre != null && length + n <= pre.length) {
        pre.setRange(length, length + n, chunk);
      } else {
        final fb = fallback ??= BytesBuilder(copy: false);
        if (pre != null) {
          if (length > 0) fb.add(Uint8List.sublistView(pre, 0, length));
          out = null;
        }
        fb.add(chunk);
      }
      length += n;
    }
  }

  Uint8List takeBytes() {
    if (fallback != null) return fallback!.takeBytes();
    final pre = out;
    if (pre == null) return Uint8List(0);
    return length == pre.length ? pre : Uint8List.sublistView(pre, 0, length);
  }
}

/// Native zlib gzip decompression with streaming zip-bomb enforcement.
Uint8List gunzipBytes(List<int> bytes, int maximumBytes) {
  if (bytes.length < 18) {
    throw const FormatException('Truncated gzip payload');
  }
  final expectedIsize =
      bytes[bytes.length - 4] |
      (bytes[bytes.length - 3] << 8) |
      (bytes[bytes.length - 2] << 16) |
      (bytes[bytes.length - 1] << 24);
  final filter = RawZLibFilter.inflateFilter(gzip: true);
  final accum = _InflateAccum(maximumBytes, expectedIsize);
  const chunkSize = 64 * 1024;
  try {
    final totalIn = bytes.length;
    if (totalIn <= chunkSize) {
      filter.process(bytes, 0, totalIn);
      accum.drain(filter, flush: true);
    } else if (bytes is Uint8List) {
      for (var off = 0; off < totalIn; off += chunkSize) {
        final end = off + chunkSize < totalIn ? off + chunkSize : totalIn;
        filter.process(Uint8List.sublistView(bytes, off, end), 0, end - off);
        accum.drain(filter, flush: end == totalIn);
      }
    } else {
      for (var off = 0; off < totalIn; off += chunkSize) {
        final end = off + chunkSize < totalIn ? off + chunkSize : totalIn;
        filter.process(bytes.sublist(off, end), 0, end - off);
        accum.drain(filter, flush: end == totalIn);
      }
    }
  } on FormatException {
    rethrow;
  } catch (error) {
    throw FormatException('Invalid gzip payload: $error');
  }
  final out = accum.takeBytes();
  if ((out.length & 0xFFFFFFFF) != expectedIsize) {
    throw const FormatException('Corrupt or multi-member gzip payload');
  }
  return out;
}
