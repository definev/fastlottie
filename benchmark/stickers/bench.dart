// CPU-only TGS compatibility audit and multi-scene playback benchmark.
import 'dart:convert';
import 'dart:io';
import 'dart:math' as math;
import 'dart:typed_data';

import 'package:fastlottie_core/diagnostics.dart' show debugWalkFlatSceneOnly;
import 'package:fastlottie_core/fastlottie_core.dart';
import 'package:fastvector/fastvector.dart';

int _hash(Uint32List pixels, int hash) {
  for (final pixel in pixels) {
    hash = ((hash ^ pixel) * 0x01000193) & 0xffffffff;
  }
  return hash;
}

const _seed = 0x811c9dc5;

// Render each proposed alias independently of both temporal optimizations.
// Check the player's fork too, since worker and session lifetimes differ.
int _verifyReuse(LottieScene scene, int count, int size) {
  final fork = scene.fork();
  final ws = RasterWorkspace(temporalTiles: false, retainCoverage: false);
  final expected = NativePixelBuffer(size * size);
  final actual = NativePixelBuffer(size * size);
  var checked = 0;
  var last = -1;
  try {
    for (var i = 1; i < count; i++) {
      final key = scene.canonicalSourceFrame(i, count);
      if (key != fork.canonicalSourceFrame(i, count)) {
        throw FormatException('Fork disagrees at frame $i');
      }
      if (key == i) continue;
      if (last != key) {
        renderSceneSoftware(scene, scene.start + key, expected, size, size, ws);
        last = key;
      }
      renderSceneSoftware(fork, scene.start + i, actual, size, size, ws);
      final a = expected.typedList;
      final b = actual.typedList;
      for (var j = 0; j < a.length; j++) {
        if (a[j] != b[j]) {
          throw FormatException('Frame $i differs from $key at pixel $j');
        }
      }
      checked++;
    }
    return checked;
  } finally {
    ws.dispose();
    expected.dispose();
    actual.dispose();
    fork.dispose();
  }
}

void _audit(Directory root, int size, {required bool verifyReuse}) {
  final paths =
      root
          .listSync(recursive: true, followLinks: false)
          .whereType<File>()
          .where((f) => f.path.endsWith('.tgs'))
          .toList()
        ..sort((a, b) => a.path.compareTo(b.path));
  if (paths.isEmpty) throw StateError('No TGS files in ${root.path}');
  final rows = <Map<String, Object>>[];
  var errors = 0;
  var checked = 0;
  for (final file in paths) {
    final row = <String, Object>{
      'path': file.path
          .substring(root.path.length)
          .replaceAll('\\', '/')
          .replaceFirst(RegExp(r'^/+'), ''),
      'bytes': file.lengthSync(),
    };
    rows.add(row);
    LottieScene? scene;
    LottieSoftwareSession? session;
    try {
      scene = LottieScene.fromBytes(file.readAsBytesSync());
      final n = math.max(1, (scene.end - scene.start).ceil());
      if (verifyReuse) checked += _verifyReuse(scene, n, size);
      final offsets = [0, n ~/ 2, n - 1, n ~/ 4, 0];
      session = LottieSoftwareSession(
        scene,
        pixelWidth: size,
        pixelHeight: size,
      );
      final hashes = <int>[];
      var visible = false;
      for (final offset in offsets) {
        final pixels = session.renderFrame(scene.start + offset);
        hashes.add(_hash(pixels, _seed));
        visible |= pixels.any((p) => p != 0);
      }
      if (hashes.first != hashes.last) {
        throw const FormatException('Loop mismatch');
      }
      row.addAll({
        'frames': n,
        'commands': scene.commands,
        'hashes': hashes,
        'visible': visible,
      });
    } on UnsupportedLottieException catch (e) {
      row['unsupported'] = e.message;
    } on Exception catch (e) {
      row['error'] = e.toString();
      errors++;
    } finally {
      session?.dispose();
      scene?.dispose();
    }
  }
  stdout.writeln(
    jsonEncode({
      'size': size,
      'native': isSimdSupported,
      'assets': rows,
      if (verifyReuse) 'verifiedFrames': checked,
    }),
  );
  if (errors > 0) exitCode = 1;
}

// Run in its own process so the dry run cannot warm playback state.
void _walk(List<File> files, int size, int ticks) {
  if (files.isEmpty) throw ArgumentError('Supply at least one TGS path');
  final scenes = <LottieScene>[];
  final frames = <int>[];
  final ws = RasterWorkspace(initialHeight: size);
  final watch = Stopwatch();
  final samples = Int64List(ticks);
  var checksum = _seed;
  try {
    for (final file in files) {
      final scene = LottieScene.fromBytes(file.readAsBytesSync());
      scenes.add(scene);
      frames.add(math.max(1, (scene.end - scene.start).ceil()));
    }
    final sums = Float64List(scenes.length);
    final bits = Uint32List.view(sums.buffer);
    for (var tick = 0; tick < ticks + 17; tick++) {
      watch
        ..reset()
        ..start();
      for (var i = 0; i < scenes.length; i++) {
        final scene = scenes[i];
        sums[i] = debugWalkFlatSceneOnly(
          scene,
          scene.start + (tick + 13 * i) % frames[i],
          size,
          size,
          ws,
        );
      }
      watch.stop();
      if (tick < 17) continue;
      samples[tick - 17] = watch.elapsedTicks;
      checksum = _hash(bits, checksum);
    }
    samples.sort();
    double percentile(double p) =>
        samples[(p * ticks).ceil() - 1] * 1e6 / watch.frequency;
    stdout.writeln(
      jsonEncode({
        'files': [for (final file in files) file.path],
        'size': size,
        'ticks': ticks,
        'checksum': checksum,
        'p50Us': percentile(.5),
        'p95Us': percentile(.95),
        'maxRssBytes': ProcessInfo.maxRss,
      }),
    );
  } finally {
    ws.dispose();
    for (final scene in scenes) {
      scene.dispose();
    }
  }
}

void _play(List<File> files, int size, int ticks, bool shared) {
  if (files.isEmpty) throw ArgumentError('Supply at least one TGS path');
  final scenes = <LottieScene>[];
  final workspaces = <RasterWorkspace>[];
  final outputs = <NativePixelBuffer>[];
  final frames = <int>[];
  final watch = Stopwatch();
  try {
    for (final file in files) {
      final scene = LottieScene.fromBytes(file.readAsBytesSync());
      scenes.add(scene);
      frames.add(math.max(1, (scene.end - scene.start).ceil()));
      if (!shared || workspaces.isEmpty) {
        workspaces.add(
          RasterWorkspace(initialHeight: size, temporalReuseDst: !shared),
        );
      }
      outputs.add(NativePixelBuffer(size * size));
    }
    double draw(int tick) {
      watch
        ..reset()
        ..start();
      for (var i = 0; i < scenes.length; i++) {
        final scene = scenes[i];
        renderSceneSoftware(
          scene,
          scene.start + (tick + 13 * i) % frames[i],
          outputs[i],
          size,
          size,
          workspaces[shared ? 0 : i],
        );
      }
      watch.stop();
      return watch.elapsedTicks * 1e6 / watch.frequency;
    }

    final first = draw(0);
    for (var t = 1; t <= 16; t++) {
      draw(t);
    }
    int reused() => workspaces.fold<int>(0, (n, w) => n + w.reusedFrames);
    final warmupReused = reused();
    final samples = <double>[];
    var hash = _seed;
    for (var t = 0; t < ticks; t++) {
      samples.add(draw(t + 17));
      for (final output in outputs) {
        hash = _hash(output.typedList, hash);
      }
    }
    samples.sort();
    double percentile(double p) => samples[(p * ticks).ceil() - 1];
    stdout.writeln(
      jsonEncode({
        'dart': Platform.version,
        'native': isSimdSupported,
        'shared': shared,
        'files': [for (final file in files) file.path],
        'size': size,
        'ticks': ticks,
        'checksum': hash,
        'firstUs': first,
        'reusedFrames': reused() - warmupReused,
        'p50Us': percentile(.5),
        'p95Us': percentile(.95),
        'outputBytes': files.length * size * size * 4,
        'coverageBytes': workspaces.fold<int>(
          0,
          (a, w) => a + w.retainedCoverageBytes,
        ),
        'strokeOutlineBytes': workspaces.fold<int>(
          0,
          (a, w) => a + w.retainedStrokeOutlineBytes,
        ),
        'scratchPixelBytes': workspaces.fold<int>(
          0,
          (a, w) => a + w.scratchPixelBytes,
        ),
        'rssBytes': ProcessInfo.currentRss,
        'maxRssBytes': ProcessInfo.maxRss,
      }),
    );
  } finally {
    for (final w in workspaces) {
      w.dispose();
    }
    for (final b in outputs) {
      b.dispose();
    }
    for (final s in scenes) {
      s.dispose();
    }
  }
}

void main(List<String> args) {
  if (args.length < 3) {
    throw ArgumentError(
      'audit|verify SIZE DIR or resident|shared|walk SIZE TICKS FILE...',
    );
  }
  final size = int.parse(args[1]);
  RangeError.checkValueInInterval(size, 1, 2048);
  switch (args.first) {
    case 'audit':
    case 'verify':
      _audit(Directory(args[2]), size, verifyReuse: args.first == 'verify');
    case 'resident':
    case 'shared':
    case 'walk':
      final ticks = int.parse(args[2]);
      if (ticks <= 0) throw ArgumentError('Expected positive ticks');
      final files = args.skip(3).map(File.new).toList();
      if (args.first == 'walk') {
        _walk(files, size, ticks);
      } else {
        _play(files, size, ticks, args.first == 'shared');
      }
    default:
      throw ArgumentError('Unknown workload ${args.first}');
  }
}
