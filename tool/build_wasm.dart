import 'dart:io';

const _wasmFileName = 'fastlottie_simd.wasm';
const _wasmSources = [
  'packages/fastvector/native/fastlottie_coverage.c',
  'packages/fastvector/native/fastlottie_simd.c',
];

// Match the browser bindings in packages/fastvector/lib/src/platform/simd_wasm.dart. Exporting
// the whole C library keeps unused native entry points and their code alive.
const _wasmExports = [
  'malloc',
  'free',
  'fastlottie_clear_pixels',
  'fastlottie_fill_solid_spans_v2',
  'fastlottie_blend_rect',
  'fastlottie_blend_solid_v2',
  'fastlottie_inner_shadow',
  'fastlottie_gradient_spans_v2',
  'fastlottie_composite_matte',
  'fl_dense_new',
  'fl_dense_free',
  'fl_dense_trim',
  'fl_dense_raster',
  'fl_dense_raster_solid',
  'fl_bezier_fill_solid',
];

Uri? _findZig() {
  final executable = Platform.isWindows ? 'zig.exe' : 'zig';
  final path = Platform.environment['PATH'] ?? '';
  for (final dir in path.split(Platform.isWindows ? ';' : ':')) {
    if (dir.isEmpty) continue;
    final file = File.fromUri(Directory(dir).absolute.uri.resolve(executable));
    if (file.existsSync()) return file.uri;
  }
  return null;
}

Future<void> _compileWasm(Uri zig, List<Uri> sources, Uri output) async {
  await Directory.fromUri(output.resolve('.')).create(recursive: true);
  final result = await Process.run(zig.toFilePath(), [
    'cc',
    '-target',
    'wasm32-wasi',
    '-O3',
    '-fno-sanitize=all',
    '-msimd128',
    '-mexec-model=reactor',
    '-Wl,--strip-all',
    for (final name in _wasmExports) '-Wl,--export=$name',
    ...sources.map((source) => source.toFilePath()),
    '-o',
    output.toFilePath(),
  ]);
  if (result.exitCode != 0) {
    throw StateError(
      'Could not compile FastLottie Wasm with Zig:\n${result.stderr}',
    );
  }
}

Future<void> main(List<String> args) async {
  if (args.length != 1 && !(args.length == 2 && args.first == '--output')) {
    _printUsage();
    return;
  }
  final Uri output;
  if (args.first == '--release') {
    output = Platform.script.resolve(
      '../packages/fastvector_flutter/lib/src/wasm/$_wasmFileName',
    );
  } else if (args.first == '--output') {
    output = File(args.last).absolute.uri;
  } else {
    _printUsage();
    return;
  }

  final zig = _findZig();
  if (zig == null) {
    stderr.writeln('Zig is required to build the Wasm kernels.');
    exitCode = 1;
    return;
  }
  final root = Platform.script.resolve('../');
  await _compileWasm(zig, _wasmSources.map(root.resolve).toList(), output);
  stdout.writeln('Generated ${output.toFilePath()}');
}

void _printUsage() {
  stderr.writeln(
    'Usage: dart run tool/build_wasm.dart --output <path> | --release',
  );
  exitCode = 64;
}
