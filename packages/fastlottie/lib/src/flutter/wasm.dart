import 'package:fastvector_flutter/fastvector_flutter.dart';

/// Loads the bundled web SIMD kernels. Call after Flutter binding setup.
Future<void> ensureSimdReady({bool enableOnDartWasm = false}) =>
    ensureFastVectorWasmReady(enableOnDartWasm: enableOnDartWasm);
