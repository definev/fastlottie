// Standardized stage-by-stage software renderer profiler for fastlottie.
// Build with:
//   dart build cli --target=benchmark/profile_fastlottie.dart \
//     -DFASTLOTTIE_PROFILE=true -DFASTLOTTIE_TELEMETRY=true -o <out>
// Outputs structured JSON metrics to stdout.
// ignore_for_file: avoid_print

import 'dart:convert';
import 'dart:io';
import 'dart:math' as math;

import 'package:fastlottie/src/platform/simd_stub.dart'
    if (dart.library.ffi) 'package:fastlottie/src/platform/simd_io.dart';
import 'package:fastlottie/src/platform/telemetry.dart';
import 'package:fastlottie/src/raster/raster_core.dart';
import 'package:fastlottie/src/scene/options.dart';

final class _FixtureEntry {
  const _FixtureEntry({
    required this.name,
    required this.category,
    required this.jsonPath,
    required this.totalFrames,
    required this.frames,
    required this.verifyFrame,
  });

  final String name;
  final String category;
  final String jsonPath;
  final int totalFrames;
  final List<int> frames;
  final int verifyFrame;
}

List<int> _parseCsvInts(String s) {
  final out = <int>[];
  for (final tok in s.split(',')) {
    final t = tok.trim();
    if (t.isNotEmpty) out.add(int.parse(t));
  }
  return out;
}

List<_FixtureEntry> _parseManifest(String path) {
  final lines = File(path).readAsLinesSync();
  final entries = <_FixtureEntry>[];
  for (final raw in lines) {
    final line = raw.trim();
    if (line.isEmpty || line.startsWith('#')) continue;
    final cols = line.split('\t');
    if (cols.length < 6) continue;
    entries.add(
      _FixtureEntry(
        name: cols[0],
        category: cols[1],
        jsonPath: cols[2],
        totalFrames: int.parse(cols[3]),
        frames: _parseCsvInts(cols[4]),
        verifyFrame: int.parse(cols[5]),
      ),
    );
  }
  return entries;
}

double _percentileSorted(List<double> v, double p) {
  if (v.isEmpty) return 0.0;
  final idx = ((v.length - 1) * p).round().clamp(0, v.length - 1);
  return v[idx];
}

void main(List<String> args) {
  var manifestPath = '';
  var sizes = <int>[128, 256, 512];
  var warmup = 3;
  var rounds = 15;
  var mode = 'ffi';
  var pass = 'all'; // timing | analyze | all
  var retainCoverage = false;
  var temporalTiles = true;
  var consecutive = false;
  var filterFixtures = <String>{};

  for (final arg in args) {
    if (arg.startsWith('--manifest=')) {
      manifestPath = arg.substring('--manifest='.length);
    } else if (arg.startsWith('--sizes=')) {
      sizes = _parseCsvInts(arg.substring('--sizes='.length));
    } else if (arg.startsWith('--warmup=')) {
      warmup = int.parse(arg.substring('--warmup='.length));
    } else if (arg.startsWith('--rounds=')) {
      rounds = int.parse(arg.substring('--rounds='.length));
    } else if (arg.startsWith('--mode=')) {
      mode = arg.substring('--mode='.length);
    } else if (arg.startsWith('--pass=')) {
      pass = arg.substring('--pass='.length);
    } else if (arg.startsWith('--retain-coverage=')) {
      retainCoverage =
          int.parse(arg.substring('--retain-coverage='.length)) != 0;
    } else if (arg.startsWith('--temporal-tiles=')) {
      temporalTiles = int.parse(arg.substring('--temporal-tiles='.length)) != 0;
    } else if (arg.startsWith('--consecutive=')) {
      consecutive = int.parse(arg.substring('--consecutive='.length)) != 0;
    } else if (arg.startsWith('--fixtures=')) {
      filterFixtures = arg
          .substring('--fixtures='.length)
          .split(',')
          .map((e) => e.trim())
          .where((e) => e.isNotEmpty)
          .toSet();
    }
  }

  if (manifestPath.isEmpty) {
    stderr.writeln('Missing --manifest=<path>');
    exit(2);
  }
  if (!fastlottieProfileEnabled) {
    stderr.writeln(
      'ERROR: profile_fastlottie must be compiled with -DFASTLOTTIE_PROFILE=true',
    );
    exit(4);
  }

  var fixtures = _parseManifest(manifestPath);
  if (filterFixtures.isNotEmpty) {
    fixtures = fixtures.where((f) => filterFixtures.contains(f.name)).toList();
  }
  if (fixtures.isEmpty) {
    stderr.writeln('No fixtures matched.');
    exit(3);
  }

  final preferNative = mode == 'ffi';
  final runTiming = pass == 'timing' || pass == 'all';
  final runAnalyze = pass == 'analyze' || pass == 'all';
  final fixtureReports = <String, Object?>{};

  for (final fx in fixtures) {
    final jsonBytes = File(fx.jsonPath).readAsBytesSync();
    final scene = RasterScene.compileBytes(
      jsonBytes,
      const FastLottieOptions(),
    );
    final totalFrames = math.max(1, (scene.end - scene.start).round());
    final maxOffset = math.max(0, totalFrames - 1);
    final sampleFrames = [
      for (final f in fx.frames) scene.start + f.clamp(0, maxOffset),
    ];

    // Consecutive integer frames for temporal coherence (f -> f+1).
    final consecCount = math.min(totalFrames, 25);
    final consecStart = totalFrames > 25 ? (totalFrames ~/ 4) : 0;
    final consecutiveFrames = [
      for (var i = 0; i < consecCount; i++)
        scene.start + (consecStart + i).clamp(0, maxOffset),
    ];

    final sizeReports = <String, Object?>{};
    for (final size in sizes) {
      final pix = NativePixelBuffer(size * size);
      final sizeData = <String, Object?>{};

      // --- Pass 2: Timed Stage Breakdown ---
      if (runTiming) {
        final ws = RasterWorkspace(
          initialHeight: size,
          preferNative: preferNative,
          retainCoverage: retainCoverage,
          nativeStroke: preferNative,
          temporalTiles: temporalTiles,
          temporalReuseDst: temporalTiles,
        );
        final profiler = RasterProfiler(measureTiming: true);
        ws.profiler = profiler;
        final timedFrames = consecutive ? consecutiveFrames : sampleFrames;

        // Warmup rounds (discarded from counters).
        for (var r = 0; r < warmup; r++) {
          for (final f in timedFrames) {
            renderSceneSoftware(scene, f, pix, size, size, ws);
          }
        }
        profiler.resetAll();

        final perFrameUs = <double>[];
        final swFrame = Stopwatch();
        for (var r = 0; r < rounds; r++) {
          for (final f in timedFrames) {
            swFrame
              ..reset()
              ..start();
            renderSceneSoftware(scene, f, pix, size, size, ws);
            swFrame.stop();
            perFrameUs.add(swFrame.elapsedMicroseconds.toDouble());
          }
        }
        perFrameUs.sort();
        final meanUs =
            perFrameUs.reduce((a, b) => a + b) / math.max(1, perFrameUs.length);
        sizeData['timing'] = {
          'median_us': double.parse(
            _percentileSorted(perFrameUs, 0.50).toStringAsFixed(3),
          ),
          'mean_us': double.parse(meanUs.toStringAsFixed(3)),
          'p95_us': double.parse(
            _percentileSorted(perFrameUs, 0.95).toStringAsFixed(3),
          ),
          'p99_us': double.parse(
            _percentileSorted(perFrameUs, 0.99).toStringAsFixed(3),
          ),
          ...profiler.toTimingJson(),
        };
        ws.dispose();
      }

      // --- Pass 3: Structural, Sparsity, Overdraw & Temporal Analysis ---
      if (runAnalyze) {
        // 3a. Structural + Sparsity + Pixel Overdraw over sample frames.
        final wsStruct = RasterWorkspace(
          initialHeight: size,
          preferNative: preferNative,
          retainCoverage: retainCoverage,
          nativeStroke: preferNative,
        );
        // Warm static caches once so structure/FFI stats match steady-state.
        renderSceneSoftware(
          scene,
          sampleFrames.first,
          pix,
          size,
          size,
          wsStruct,
        );

        final structProf = RasterProfiler(
          analyzeStructure: true,
          analyzePixels: true,
        );
        wsStruct.profiler = structProf;
        for (final f in sampleFrames) {
          renderSceneSoftware(scene, f, pix, size, size, wsStruct);
        }
        final analysis = structProf.toAnalysisJson();
        wsStruct.dispose();

        // 3b. Consecutive-frame Temporal Coherence (f -> f+1).
        final wsTemp = RasterWorkspace(
          initialHeight: size,
          preferNative: preferNative,
          retainCoverage: retainCoverage,
          nativeStroke: preferNative,
        );
        final tempProf = RasterProfiler(analyzeTemporal: true);
        wsTemp.profiler = tempProf;
        for (final f in consecutiveFrames) {
          renderSceneSoftware(scene, f, pix, size, size, wsTemp);
        }
        final tempJson = tempProf.toAnalysisJson()['temporal_coherence'];
        analysis['temporal_coherence'] = tempJson;
        sizeData['analysis'] = analysis;
        wsTemp.dispose();
      }

      pix.dispose();
      sizeReports['$size'] = sizeData;
    }

    fixtureReports[fx.name] = {
      'category': fx.category,
      'total_frames': totalFrames,
      'sample_frames': sampleFrames.length,
      'consecutive_frames': consecutiveFrames.length,
      'sizes': sizeReports,
    };
    scene.dispose();
  }

  final output = {
    'engine': 'fastlottie_profiler',
    'mode': mode,
    'pass': pass,
    'retain_coverage': retainCoverage,
    'is_simd_supported': isSimdSupported,
    'profile_enabled': fastlottieProfileEnabled,
    'telemetry_enabled': fastlottieTelemetryEnabled,
    'dart_version': Platform.version,
    'fixtures': fixtureReports,
  };
  print(jsonEncode(output));
}
