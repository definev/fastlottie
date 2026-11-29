import 'dart:io';

const _wasmFileName = 'fastlottie_simd.wasm';
const _wasmSources = [
  'native/fastlottie_coverage.c',
  'native/fastlottie_simd.c',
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
    '-Wl,--export-dynamic',
    '-Wl,--strip-all',
    '-Wl,--export=malloc',
    '-Wl,--export=free',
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

Future<void> main() async {
  final zig = _findZig();
  if (zig == null) {
    stderr.writeln('Zig is required to regenerate the prebuilt Wasm asset.');
    exitCode = 1;
    return;
  }
  final root = Platform.script.resolve('../');
  final output = root.resolve('lib/src/wasm/$_wasmFileName');
  await _compileWasm(
    zig,
    _wasmSources.map(root.resolve).toList(),
    output,
  );
  stdout.writeln('Generated ${output.toFilePath()}');
}
