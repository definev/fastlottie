import 'dart:developer' as developer;

import 'package:fastvector/wasm.dart' show initializeWasmKernels;
import 'package:flutter/services.dart';

import 'wasm_asset.dart';

Future<void>? _wasmInitFuture;

/// Loads the optional Wasm raster kernels. Call after initializing Flutter's
/// binding, before creating raster caches, to use them from the first frame.
Future<void> ensureFastVectorWasmReady({bool enableOnDartWasm = false}) async {
  // Dart2Wasm's typed lists in the C module's JS-backed heap cross the JS
  // boundary on element access. Keep the rasterizer in Dart memory by default.
  if (const bool.fromEnvironment('dart.tool.dart2wasm') && !enableOnDartWasm) {
    return;
  }
  return _wasmInitFuture ??= _initWasm().onError((error, stackTrace) {
    _wasmInitFuture = null;
    developer.log(
      'Could not initialize FastVector Wasm; using the Dart renderer.',
      name: 'fastvector',
      error: error,
      stackTrace: stackTrace,
    );
  });
}

Future<void> _initWasm() async {
  final asset = await rootBundle.load(bundledFastVectorWasmAsset);
  await initializeWasmKernels(Uint8List.sublistView(asset));
}
