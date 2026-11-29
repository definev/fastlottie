import 'dart:io';
import 'dart:math';
import 'dart:typed_data';

import 'package:fastlottie/src/cache/bitstream_cache.dart';
import 'package:fastlottie/src/cache/lz4.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  const width = 53, height = 45, totalFrames = 4;

  List<Uint8List> makeFrames({required bool sparse}) {
    final rng = Random(42);
    final base = Uint8List.fromList(
      List.generate(width * height * 4, (_) => rng.nextInt(256)),
    );
    return List.generate(totalFrames, (i) {
      if (!sparse) {
        return Uint8List.fromList(
          List.generate(base.length, (_) => rng.nextInt(256)),
        );
      }
      final result = Uint8List.fromList(base);
      result[i * 4] = i;
      result[result.length - 4] = 100 + i;
      return result;
    });
  }

  void storeFrames(
    BitstreamStore store,
    List<Uint8List> frames, [
    List<int>? indices,
  ]) {
    final scratch = Lz4Scratch();
    for (final i in indices ?? [0, 1, 2, 3]) {
      store.storeFrame(
        entryKey: 'clip',
        width: width,
        height: height,
        totalFrames: totalFrames,
        poster: false,
        frameIndex: i,
        srcBgra: frames[i],
        scratch: scratch,
      );
    }
  }

  bool read(BitstreamStore store, int frame, Uint8List dst) =>
      store.tryReadFrame(
        entryKey: 'clip',
        width: width,
        height: height,
        totalFrames: totalFrames,
        poster: false,
        frameIndex: frame,
        dstBgra: dst,
      );

  test('RAM LRU stores, seeks, and respects budget and eviction', () {
    final store = BitstreamStore(maximumRamBytes: 512 * 1024);
    addTearDown(store.dispose);
    final frames = makeFrames(sparse: true);
    storeFrames(store, frames);
    expect(store.ramBytes, greaterThan(0));
    expect(store.hasAllFrames('clip', totalFrames), isTrue);

    final dst = Uint8List(frames.first.length);
    for (final f in [0, 1, 3, 3, 2, 0]) {
      expect(read(store, f, dst), isTrue);
      expect(dst, frames[f]);
    }

    store.evictEntryRam('clip');
    expect(store.ramBytes, 0);
    expect(store.hasAllFrames('clip', totalFrames), isFalse);

    storeFrames(store, makeFrames(sparse: false));
    store.maximumRamBytes = 0;
    expect(store.ramBytes, 0);
    expect(read(store, 0, dst), isFalse);
  });

  test('disk index over budget still allows RAM playback', () {
    final dir = Directory.systemTemp.createTempSync('fastlottie_index_');
    addTearDown(() => dir.deleteSync(recursive: true));
    final store = BitstreamStore(
      diskCacheDirectory: dir.path,
      maximumDiskBytes: 4096,
    );
    addTearDown(store.dispose);
    final scratch = Lz4Scratch();
    final pixels = Uint8List(16 * 16 * 4);
    for (final frames in [256, 0x7fffffffffffffff]) {
      final key = formatBitstreamEntryKey('poster', 16, 16, frames);
      final result = store.storeFrame(
        entryKey: key,
        width: 16,
        height: 16,
        totalFrames: frames,
        poster: true,
        frameIndex: 0,
        srcBgra: pixels,
        scratch: scratch,
      );
      expect(result.entryDiskBytes, 0);
      expect(
        store.tryReadFrame(
          entryKey: key,
          width: 16,
          height: 16,
          totalFrames: frames,
          poster: true,
          frameIndex: 0,
          dstBgra: Uint8List(pixels.length),
        ),
        isTrue,
      );
    }
    expect(dir.listSync(), isEmpty);
  });

  test('an out-of-range disk offset preserves the other cache slots', () {
    final dir = Directory.systemTemp.createTempSync('fastlottie_offset_');
    addTearDown(() => dir.deleteSync(recursive: true));
    final pixels = Uint8List(16 * 16 * 4);
    const key = 'offset';
    final scratch = Lz4Scratch();
    final writer = BitstreamStore(diskCacheDirectory: dir.path);
    try {
      for (var frame = 0; frame < 2; frame++) {
        writer.storeFrame(
          entryKey: key,
          width: 16,
          height: 16,
          totalFrames: 2,
          poster: false,
          frameIndex: frame,
          srcBgra: pixels,
          scratch: scratch,
        );
      }
    } finally {
      writer.dispose();
    }
    final file = File('${dir.path}/$key.flcache');
    final bytes = file.readAsBytesSync();
    ByteData.sublistView(
      bytes,
    ).setUint64(BitstreamStore.headerSize, 0x7fffffffffffffff, Endian.little);
    file.writeAsBytesSync(bytes);

    final reader = BitstreamStore(diskCacheDirectory: dir.path);
    addTearDown(reader.dispose);
    bool readFrame(int index) => reader.tryReadFrame(
      entryKey: key,
      width: 16,
      height: 16,
      totalFrames: 2,
      poster: false,
      frameIndex: index,
      dstBgra: Uint8List(pixels.length),
    );
    expect(readFrame(1), isTrue);
    final repairedHeader = ByteData.sublistView(file.readAsBytesSync());
    expect(
      repairedHeader.getUint64(BitstreamStore.headerSize, Endian.little),
      0,
    );
    expect(
      repairedHeader.getUint32(20, Endian.little) &
          BitstreamStore.flagCompleted,
      0,
    );
    expect(repairedHeader.getUint32(24, Endian.little), 1);
    expect(readFrame(0), isFalse);
  });

  test('BitstreamStore shares .flcache across poster and animation modes', () {
    final tempDir = Directory.systemTemp.createTempSync('fastlottie_poster_');
    addTearDown(() {
      if (tempDir.existsSync()) tempDir.deleteSync(recursive: true);
    });
    final frames = makeFrames(sparse: false);
    final scratch = Lz4Scratch();
    final key = formatBitstreamEntryKey(
      'shared_key',
      width,
      height,
      totalFrames,
    );

    final store1 = BitstreamStore(diskCacheDirectory: tempDir.path);
    store1.storeFrame(
      entryKey: key,
      width: width,
      height: height,
      totalFrames: totalFrames,
      poster: true,
      frameIndex: 0,
      srcBgra: frames[0],
      scratch: scratch,
    );
    store1.dispose();

    final store2 = BitstreamStore(diskCacheDirectory: tempDir.path);
    addTearDown(store2.dispose);
    final dst = Uint8List(width * height * 4);
    expect(
      store2.tryReadFrame(
        entryKey: key,
        width: width,
        height: height,
        totalFrames: totalFrames,
        poster: false,
        frameIndex: 0,
        dstBgra: dst,
      ),
      isTrue,
    );
    expect(dst, frames[0]);
    expect(store2.recoveredCorruptions, 0);
  });

  test(
    'two BitstreamStore handles sharing a directory do not overwrite appended frames',
    () {
      final dir = Directory.systemTemp.createTempSync('fastlottie_dual_');
      addTearDown(() {
        if (dir.existsSync()) dir.deleteSync(recursive: true);
      });
      const entryKey = 'shared_clip';
      const w = 16, h = 16, framesCount = 3;
      Uint8List makeFrame(int seed) => Uint8List.fromList(
        List.generate(w * h * 4, (i) => (seed * 37 + i * 13) & 0xFF),
      );
      final f0 = makeFrame(1);
      final f1 = makeFrame(2);
      final f2 = makeFrame(3);
      final scratch = Lz4Scratch();

      final storeA = BitstreamStore(diskCacheDirectory: dir.path);
      final storeB = BitstreamStore(diskCacheDirectory: dir.path);
      try {
        // Store A writes frame 0.
        storeA.storeFrame(
          entryKey: entryKey,
          width: w,
          height: h,
          totalFrames: framesCount,
          poster: false,
          frameIndex: 0,
          srcBgra: f0,
          scratch: scratch,
        );
        // Store B opens the same .flcache handle while frame 0 is the only slot.
        final tmp = Uint8List(w * h * 4);
        expect(
          storeB.tryReadFrame(
            entryKey: entryKey,
            width: w,
            height: h,
            totalFrames: framesCount,
            poster: false,
            frameIndex: 0,
            dstBgra: tmp,
          ),
          isTrue,
        );
        // Store A appends frame 1, then Store B appends frame 2.
        storeA.storeFrame(
          entryKey: entryKey,
          width: w,
          height: h,
          totalFrames: framesCount,
          poster: false,
          frameIndex: 1,
          srcBgra: f1,
          scratch: scratch,
        );
        storeB.storeFrame(
          entryKey: entryKey,
          width: w,
          height: h,
          totalFrames: framesCount,
          poster: false,
          frameIndex: 2,
          srcBgra: f2,
          scratch: scratch,
        );
      } finally {
        storeA.dispose();
        storeB.dispose();
      }

      // Reopen on a clean store and verify all 3 frames survived intact.
      final storeC = BitstreamStore(diskCacheDirectory: dir.path);
      addTearDown(storeC.dispose);
      final expected = [f0, f1, f2];
      for (var i = 0; i < framesCount; i++) {
        final out = Uint8List(w * h * 4);
        expect(
          storeC.tryReadFrame(
            entryKey: entryKey,
            width: w,
            height: h,
            totalFrames: framesCount,
            poster: false,
            frameIndex: i,
            dstBgra: out,
          ),
          isTrue,
          reason: 'frame $i must remain readable after concurrent appends',
        );
        expect(out, expected[i]);
      }
      expect(storeC.recoveredCorruptions, 0);
      expect(storeC.hasAllFrames(entryKey, framesCount), isTrue);
    },
  );

  test(
    'rasterVersion invalidates stale pixels independently of storage format version',
    () {
      final dir = Directory.systemTemp.createTempSync('fastlottie_rver_');
      addTearDown(() {
        if (dir.existsSync()) dir.deleteSync(recursive: true);
      });
      const entryKey = 'rver_clip';
      const w = 16, h = 16;
      final oldPixels = Uint8List(w * h * 4)..fillRange(0, w * h * 4, 0xAA);
      final newPixels = Uint8List(w * h * 4)..fillRange(0, w * h * 4, 0x55);
      final scratch = Lz4Scratch();

      final oldStore = BitstreamStore(
        diskCacheDirectory: dir.path,
        rasterVersion: 1,
      );
      oldStore.storeFrame(
        entryKey: entryKey,
        width: w,
        height: h,
        totalFrames: 2,
        poster: false,
        frameIndex: 0,
        srcBgra: oldPixels,
        scratch: scratch,
      );
      oldStore.dispose();

      // Reading with a newer rasterVersion must miss and cleanly delete the
      // stale file without incrementing recoveredCorruptions.
      final newStore = BitstreamStore(
        diskCacheDirectory: dir.path,
        rasterVersion: 2,
      );
      addTearDown(newStore.dispose);
      final out = Uint8List(w * h * 4);
      expect(
        newStore.tryReadFrame(
          entryKey: entryKey,
          width: w,
          height: h,
          totalFrames: 2,
          poster: false,
          frameIndex: 0,
          dstBgra: out,
        ),
        isFalse,
      );
      expect(newStore.recoveredCorruptions, 0);

      // Rewriting under rasterVersion: 2 succeeds and persists cleanly.
      newStore.storeFrame(
        entryKey: entryKey,
        width: w,
        height: h,
        totalFrames: 2,
        poster: false,
        frameIndex: 0,
        srcBgra: newPixels,
        scratch: scratch,
      );
      final reader = BitstreamStore(
        diskCacheDirectory: dir.path,
        rasterVersion: 2,
      );
      addTearDown(reader.dispose);
      expect(
        reader.tryReadFrame(
          entryKey: entryKey,
          width: w,
          height: h,
          totalFrames: 2,
          poster: false,
          frameIndex: 0,
          dstBgra: out,
        ),
        isTrue,
      );
      expect(out, newPixels);
      expect(reader.recoveredCorruptions, 0);
    },
  );
}
