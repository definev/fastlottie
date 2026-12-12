// Internal worker. Use run.py for validation, AOT builds and isolated runs.
import 'dart:convert';
import 'dart:io';

import 'package:fastvector/kernels.dart';

import 'workloads.dart';

void main(List<String> args) {
  if (args.length == 1 && args.single == '--list') {
    final fixtures = Fixtures(64, false);
    stdout.writeln(
      jsonEncode({
        'cases': fixtures.cases.keys.toList(),
        'dart': Platform.version,
        'simdAvailable': isSimdSupported,
        'telemetry': fastlottieTelemetryEnabled,
      }),
    );
    fixtures.dispose();
    return;
  }

  final [name, mode, size, warmup, rounds, targetUs] = args;
  final native = mode == 'native';
  if (native && !isSimdSupported) {
    throw StateError('Native FastVector kernels unavailable');
  }
  final fixtures = Fixtures(int.parse(size), native);
  try {
    final operation = fixtures.prepare(name);
    final result = measure(
      operation,
      fixtures.clearOutputs,
      int.parse(warmup),
      int.parse(rounds),
      int.parse(targetUs),
    );
    stdout.writeln(
      jsonEncode({
        'case': name,
        'mode': mode,
        'size': fixtures.size,
        ...result,
        'maxRssBytes': ProcessInfo.maxRss,
      }),
    );
  } finally {
    fixtures.dispose();
  }
}

Map<String, Object> measure(
  Workload operation,
  void Function() clearOutputs,
  int warmup,
  int rounds,
  int targetUs,
) {
  final run = operation.run;
  final clock = Stopwatch();
  double batch(int count) {
    clock.reset();
    clock.start();
    for (var i = 0; i < count; i++) {
      run();
    }
    clock.stop();
    return clock.elapsedTicks * 1e6 / clock.frequency;
  }

  final first = batch(1);
  final checksum = operation.checksum();
  var count = 1;
  while (count < 65536 && batch(count) < targetUs) {
    count *= 2;
  }
  for (var i = 0; i < warmup; i++) {
    batch(count);
  }

  final samples = List<double>.filled(rounds, 0);
  final before = readNativeKernelTelemetry();
  final geometry = nativeGeometryKernelCalls;
  for (var i = 0; i < rounds; i++) {
    samples[i] = batch(count) / count;
  }
  final after = readNativeKernelTelemetry();
  final calls =
      after.calls - before.calls + nativeGeometryKernelCalls - geometry;
  // Layer alpha accumulates on repeated draws. Verify the warmed operation
  // from the same transparent starting state as the first draw.
  clearOutputs();
  run();
  if (operation.checksum() != checksum) {
    throw StateError('First and warmed results disagree');
  }
  samples.sort();
  double percentile(double p) => samples[(rounds * p).ceil() - 1];
  return {
    'firstUs': first,
    'p50Us': percentile(.50),
    'p95Us': percentile(.95),
    'batch': count,
    'checksum': checksum.toRadixString(16).padLeft(8, '0'),
    'kernelCallsPerOp': calls / (count * rounds),
    'geometryCopyBytesPerOp':
        (after.copiedBytes - before.copiedBytes) / (count * rounds),
  };
}
