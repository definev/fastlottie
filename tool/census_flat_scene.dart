// ignore_for_file: avoid_print
import 'dart:convert';
import 'dart:io';

import 'package:fastlottie/decoding.dart';
import 'package:fastlottie/src/platform/simd_stub.dart'
    if (dart.library.ffi) 'package:fastlottie/src/platform/simd_io.dart';
import 'package:fastlottie/src/raster/raster_core.dart';
import 'package:fastlottie/src/scene/options.dart';

final class _CorpusFile {
  const _CorpusFile(this.group, this.path);
  final String group;
  final String path;
}

List<_CorpusFile> _discoverCorpus() {
  final results = <_CorpusFile>[];

  void addDir(String group, String dirPath, {bool recursive = true}) {
    final dir = Directory(dirPath);
    if (!dir.existsSync()) return;
    final entries = dir.listSync(recursive: recursive);
    entries.sort((a, b) => a.path.compareTo(b.path));
    for (final e in entries) {
      if (e is! File) continue;
      if (e.path.endsWith('.json') || e.path.endsWith('.tgs')) {
        results.add(_CorpusFile(group, e.path));
      }
    }
  }

  addDir('unit_fixtures', 'test/fixtures', recursive: false);
  addDir('tgs_noto', 'test/fixtures/tgs', recursive: true);
  addDir('tgs_example', 'example/assets/tgs', recursive: true);
  addDir('ui_example', 'example/assets/ui', recursive: true);
  addDir('showcase_example', 'example/assets/showcase', recursive: true);
  addDir('rlottie_corpus', 'rlottie-master/example/resource', recursive: true);
  addDir('thorvg_corpus', 'thorvg-main/test/res', recursive: true);

  return results;
}

double _percentile(List<num> sorted, double p) {
  if (sorted.isEmpty) return 0;
  final idx = ((sorted.length - 1) * p).round().clamp(0, sorted.length - 1);
  return sorted[idx].toDouble();
}

final class _EntryResult {
  _EntryResult(this.file, this.compileUs, this.report, this.scene);
  final _CorpusFile file;
  final double compileUs;
  final SceneCensusReport report;
  final RasterScene? scene;
}

Map<String, Object> _summarizeGroup(String name, List<_EntryResult> list) {
  if (list.isEmpty) return {'group': name, 'count': 0};
  int sumInt(int Function(SceneCensusReport) f) {
    var s = 0;
    for (final e in list) {
      s += f(e.report);
    }
    return s;
  }

  List<num> sortedNums(num Function(_EntryResult) f) {
    final vals = list.map(f).toList()..sort();
    return vals;
  }

  final totalLayers = sumInt((r) => r.totalLayers);
  final hiddenLayers = sumInt((r) => r.hiddenLayers);
  final nullLayers = sumInt((r) => r.nullLayers);
  final matteSrc = sumInt((r) => r.matteSourceLayers);
  final drawableLayers = sumInt((r) => r.drawableLayers);

  final totalGroups = sumInt((r) => r.totalGroups);
  final identityGroups = sumInt((r) => r.identityGroups);
  final staticNonIdGroups = sumInt((r) => r.staticNonIdentityGroups);
  final animatedGroups = sumInt((r) => r.animatedGroups);

  final totalStyles = sumInt((r) => r.totalStyles);
  final solidFills = sumInt((r) => r.solidFillStyles);
  final solidStrokes = sumInt((r) => r.solidStrokeStyles);
  final gradients = sumInt((r) => r.gradientStyles);
  final staticStyles = sumInt((r) => r.staticStyles);
  final staticChainStyles = sumInt((r) => r.staticChainStyles);
  final staticRunStyles = sumInt((r) => r.staticRunTotalStyles);
  final solidBatchStyles = sumInt((r) => r.solidBatchStyleCount);

  final precomps = sumInt((r) => r.precompLayers);
  final inlinePrecomps = sumInt((r) => r.inlineablePrecomps);

  var sumActive = 0.0;
  var sumHiddenTime = 0.0;
  var sumSavesBefore = 0.0;
  var sumSavesAfter = 0.0;
  for (final e in list) {
    sumActive += e.report.avgActiveDrawableLayers;
    sumHiddenTime += e.report.avgHiddenByTimeLayers;
    sumSavesBefore += e.report.avgCanvasSavesBefore;
    sumSavesAfter += e.report.avgCanvasSavesAfterFlat;
  }

  final layerCounts = sortedNums((e) => e.report.totalLayers);
  final styleCounts = sortedNums((e) => e.report.totalStyles);
  final groupDepths = sortedNums((e) => e.report.maxGroupDepth);
  final parentDepths = sortedNums((e) => e.report.maxParentDepth);
  final compileTimes = sortedNums((e) => e.compileUs);

  double pct(num a, num b) => b == 0 ? 0.0 : (a * 100.0 / b);

  return {
    'group': name,
    'count': list.length,
    'compileUs': {
      'p50': _percentile(compileTimes, 0.5),
      'p90': _percentile(compileTimes, 0.9),
      'max': compileTimes.last,
    },
    'layers': {
      'total': totalLayers,
      'p50': _percentile(layerCounts, 0.5),
      'p90': _percentile(layerCounts, 0.9),
      'max': layerCounts.last,
      'drawable': drawableLayers,
      'nonDrawablePct': pct(hiddenLayers + nullLayers + matteSrc, totalLayers),
      'hidden': hiddenLayers,
      'null': nullLayers,
      'matteSource': matteSrc,
      'withParent': sumInt((r) => r.layersWithParent),
      'maxParentDepthP90': _percentile(parentDepths, 0.9),
      'maxParentDepthMax': parentDepths.last,
      'withMasks': sumInt((r) => r.layersWithMasks),
      'withMatte': sumInt((r) => r.layersWithMatte),
      'withBlend': sumInt((r) => r.layersWithNonNormalBlend),
      'withInnerShadow': sumInt((r) => r.layersWithInnerShadow),
      'withFillEffect': sumInt((r) => r.layersWithFillEffect),
      'precomps': precomps,
      'inlineablePrecomps': inlinePrecomps,
      'inlineablePrecompsPct': pct(inlinePrecomps, precomps),
    },
    'groups': {
      'total': totalGroups,
      'maxDepthP50': _percentile(groupDepths, 0.5),
      'maxDepthP90': _percentile(groupDepths, 0.9),
      'maxDepthMax': groupDepths.last,
      'identity': identityGroups,
      'identityPct': pct(identityGroups, totalGroups),
      'staticNonIdentity': staticNonIdGroups,
      'staticNonIdentityPct': pct(staticNonIdGroups, totalGroups),
      'animated': animatedGroups,
      'animatedPct': pct(animatedGroups, totalGroups),
      'opacityOnly': sumInt((r) => r.groupsWithOpacityOnly),
    },
    'styles': {
      'total': totalStyles,
      'p50': _percentile(styleCounts, 0.5),
      'p90': _percentile(styleCounts, 0.9),
      'max': styleCounts.last,
      'solidFill': solidFills,
      'solidStroke': solidStrokes,
      'gradient': gradients,
      'dashed': sumInt((r) => r.dashedStyles),
      'boolean': sumInt((r) => r.booleanStyles),
      'staticStylesPct': pct(staticStyles, totalStyles),
      'staticChainPct': pct(staticChainStyles, totalStyles),
      'staticRunStylesPct': pct(staticRunStyles, totalStyles),
      'solidBatchStylesPct': pct(solidBatchStyles, totalStyles),
      'shapeWrapperHops': sumInt((r) => r.shapeWrapperHops),
    },
    'temporal': {
      'avgActiveDrawablePct': pct(sumActive, sumActive + sumHiddenTime),
      'avgHiddenByTimePct': pct(sumHiddenTime, sumActive + sumHiddenTime),
    },
    'canvasSaves': {
      'totalAvgPerFrameBefore': sumSavesBefore,
      'totalAvgPerFrameAfterFlat': sumSavesAfter,
      'reductionPct': pct(sumSavesBefore - sumSavesAfter, sumSavesBefore),
    },
  };
}

Map<String, Object> _benchmarkScene(
  String name,
  String path,
  RasterScene template,
  SceneCensusReport report, {
  int size = 128,
}) {
  final scene = template.fork(warm: true);
  final wsWarm = RasterWorkspace(retainCoverage: true, preferNative: true);
  final wsNoCov = RasterWorkspace(retainCoverage: false, preferNative: true);
  final pixels = NativePixelBuffer(size * size);

  final nFrames = scene.end > scene.start ? 16 : 1;
  final frames = List<double>.generate(
    nFrames,
    (i) => nFrames == 1
        ? scene.start
        : scene.start + (scene.end - scene.start) * (i / nFrames),
  );

  // Warmup
  for (final f in frames) {
    renderSceneSoftware(scene, f, pixels, size, size, wsWarm);
    renderSceneSoftware(scene, f, pixels, size, size, wsNoCov);
    debugWalkSceneTreeOnly(scene, f, size, size, wsWarm);
  }

  double measureUsPerFrame(void Function(double f) fn, {int minMs = 80}) {
    final samples = <double>[];
    for (var batch = 0; batch < 7; batch++) {
      var iters = 0;
      final sw = Stopwatch()..start();
      while (sw.elapsedMilliseconds < minMs ~/ 4 || iters < 2) {
        for (final f in frames) {
          fn(f);
        }
        iters++;
      }
      sw.stop();
      samples.add(sw.elapsedMicroseconds / (iters * frames.length));
    }
    samples.sort();
    return samples[samples.length ~/ 2];
  }

  var checksum = 0.0;
  final walkUs = measureUsPerFrame((f) {
    checksum += debugWalkSceneTreeOnly(scene, f, size, size, wsWarm);
  }, minMs: 60);

  final renderWarmUs = measureUsPerFrame((f) {
    renderSceneSoftware(scene, f, pixels, size, size, wsWarm);
  }, minMs: 80);

  final renderNoCovUs = measureUsPerFrame((f) {
    renderSceneSoftware(scene, f, pixels, size, size, wsNoCov);
  }, minMs: 80);

  pixels.dispose();
  wsWarm.dispose();
  wsNoCov.dispose();

  return {
    'name': name,
    'path': path,
    'size': size,
    'layers': report.totalLayers,
    'drawableLayers': report.drawableLayers,
    'groups': report.totalGroups,
    'maxGroupDepth': report.maxGroupDepth,
    'styles': report.totalStyles,
    'staticNonIdGroups': report.staticNonIdentityGroups,
    'staticChainPct': report.totalStyles == 0
        ? 0.0
        : report.staticChainStyles * 100.0 / report.totalStyles,
    'walkUs': walkUs,
    'renderWarmUs': renderWarmUs,
    'renderNoCovUs': renderNoCovUs,
    'walkShareOfWarmPct': renderWarmUs == 0
        ? 0.0
        : walkUs * 100.0 / renderWarmUs,
    'walkShareOfNoCovPct': renderNoCovUs == 0
        ? 0.0
        : walkUs * 100.0 / renderNoCovUs,
    'checksum': checksum,
  };
}

void main(List<String> args) {
  final outPath = args.isNotEmpty ? args[0] : null;
  final files = _discoverCorpus();
  print('Discovered ${files.length} corpus files. Compiling & scanning...');

  final strictOpts = const FastLottieOptions();
  final lenientOpts = const FastLottieOptions(
    compliance: FastLottieCompliance.lenient,
  );

  var strictOk = 0;
  var lenientOk = 0;
  var failed = 0;
  final results = <_EntryResult>[];

  for (final f in files) {
    try {
      final raw = File(f.path).readAsBytesSync();
      final decoded = decodeLottieBytes(raw);
      RasterScene? scene;
      final sw = Stopwatch()..start();
      try {
        scene = RasterScene.compileBytes(decoded, strictOpts);
        strictOk++;
      } on UnsupportedLottieException {
        scene = RasterScene.compileBytes(decoded, lenientOpts);
        lenientOk++;
      }
      sw.stop();
      final report = debugCollectSceneCensus(scene);
      final keepScene =
          f.group == 'unit_fixtures' ||
          f.group == 'showcase_example' ||
          f.group == 'ui_example' ||
          report.totalStyles >= 60 ||
          report.totalLayers >= 40 ||
          report.maxGroupDepth >= 5;
      results.add(
        _EntryResult(
          f,
          sw.elapsedMicroseconds.toDouble(),
          report,
          keepScene ? scene : null,
        ),
      );
    } catch (_) {
      failed++;
    }
  }

  print(
    'Compiled: ${results.length}/${files.length} '
    '(strict: $strictOk, lenient-only: $lenientOk, rejected/non-lottie: $failed)',
  );

  final byGroup = <String, List<_EntryResult>>{};
  for (final r in results) {
    (byGroup[r.file.group] ??= []).add(r);
  }

  final groupSummaries = <Map<String, Object>>[
    _summarizeGroup('ALL', results),
    for (final entry in byGroup.entries)
      _summarizeGroup(entry.key, entry.value),
  ];

  // Print concise table.
  for (final s in groupSummaries) {
    final l = s['layers'] as Map<String, Object>;
    final g = s['groups'] as Map<String, Object>;
    final st = s['styles'] as Map<String, Object>;
    final tmp = s['temporal'] as Map<String, Object>;
    final cv = s['canvasSaves'] as Map<String, Object>;
    print(
      '\n=== ${s['group']} (n=${s['count']}) ===\n'
      '  Layers: total=${l['total']} (p50=${l['p50']}, p90=${l['p90']}, max=${l['max']}) '
      'nonDrawable=${(l['nonDrawablePct'] as double).toStringAsFixed(1)}% '
      '(hidden=${l['hidden']}, null=${l['null']}, matteSrc=${l['matteSource']})\n'
      '  Parenting: withParent=${l['withParent']}, maxDepth(p90=${l['maxParentDepthP90']}, max=${l['maxParentDepthMax']}) '
      'precomps=${l['precomps']} (inlineable=${(l['inlineablePrecompsPct'] as double).toStringAsFixed(1)}%)\n'
      '  Groups: total=${g['total']} depth(p50=${g['maxDepthP50']}, p90=${g['maxDepthP90']}, max=${g['maxDepthMax']}) '
      'identity=${(g['identityPct'] as double).toStringAsFixed(1)}% '
      'staticNonId=${(g['staticNonIdentityPct'] as double).toStringAsFixed(1)}% '
      'animated=${(g['animatedPct'] as double).toStringAsFixed(1)}%\n'
      '  Styles: total=${st['total']} (p50=${st['p50']}, p90=${st['p90']}, max=${st['max']}) '
      'staticChain=${(st['staticChainPct'] as double).toStringAsFixed(1)}% '
      'staticRun=${(st['staticRunStylesPct'] as double).toStringAsFixed(1)}% '
      'solidBatch=${(st['solidBatchStylesPct'] as double).toStringAsFixed(1)}% '
      'shapeHops=${st['shapeWrapperHops']}\n'
      '  Temporal: active=${(tmp['avgActiveDrawablePct'] as double).toStringAsFixed(1)}%, '
      'hiddenByTime=${(tmp['avgHiddenByTimePct'] as double).toStringAsFixed(1)}%\n'
      '  Canvas saves/frame: before=${(cv['totalAvgPerFrameBefore'] as double).toStringAsFixed(1)} -> '
      'afterFlat=${(cv['totalAvgPerFrameAfterFlat'] as double).toStringAsFixed(1)} '
      '(-${(cv['reductionPct'] as double).toStringAsFixed(1)}%)',
    );
  }

  // Pick diverse + heaviest scenes for AOT timing benchmark.
  final benchTargets = <_EntryResult>[];
  final seen = <String>{};
  void addTarget(_EntryResult e) {
    if (e.scene != null && seen.add(e.file.path)) {
      benchTargets.add(e);
    }
  }

  for (final e in results) {
    if (e.file.group == 'unit_fixtures') addTarget(e);
  }
  final sortedByStyles = results.where((e) => e.scene != null).toList()
    ..sort((a, b) => b.report.totalStyles.compareTo(a.report.totalStyles));
  for (final e in sortedByStyles.take(8)) {
    addTarget(e);
  }
  final sortedByLayers = results.where((e) => e.scene != null).toList()
    ..sort((a, b) => b.report.totalLayers.compareTo(a.report.totalLayers));
  for (final e in sortedByLayers.take(6)) {
    addTarget(e);
  }
  final sortedByDepth = results.where((e) => e.scene != null).toList()
    ..sort((a, b) => b.report.maxGroupDepth.compareTo(a.report.maxGroupDepth));
  for (final e in sortedByDepth.take(4)) {
    addTarget(e);
  }

  print(
    '\n--- Running Baseline AOT Timing Benchmark (${benchTargets.length} scenes @ 128x128) ---',
  );
  final benchmarks = <Map<String, Object>>[];
  for (final e in benchTargets) {
    final name = e.file.path.split('/').last;
    final b = _benchmarkScene(name, e.file.path, e.scene!, e.report);
    benchmarks.add(b);
    print(
      '  ${name.padRight(32)} '
      'L=${e.report.totalLayers.toString().padLeft(3)} '
      'G=${e.report.totalGroups.toString().padLeft(3)}(d${e.report.maxGroupDepth}) '
      'S=${e.report.totalStyles.toString().padLeft(4)} | '
      'walk=${(b['walkUs'] as double).toStringAsFixed(1).padLeft(6)}us '
      'warm=${(b['renderWarmUs'] as double).toStringAsFixed(1).padLeft(7)}us '
      '(${(b['walkShareOfWarmPct'] as double).toStringAsFixed(1).padLeft(5)}%) '
      'noCov=${(b['renderNoCovUs'] as double).toStringAsFixed(1).padLeft(7)}us '
      '(${(b['walkShareOfNoCovPct'] as double).toStringAsFixed(1).padLeft(5)}%)',
    );
  }

  if (outPath != null) {
    final payload = {
      'discoveredFiles': files.length,
      'strictOk': strictOk,
      'lenientOk': lenientOk,
      'failed': failed,
      'summaries': groupSummaries,
      'benchmarks': benchmarks,
    };
    File(outPath)
      ..parent.createSync(recursive: true)
      ..writeAsStringSync(const JsonEncoder.withIndent('  ').convert(payload));
    print('\nSaved JSON report to $outPath');
  }
}
