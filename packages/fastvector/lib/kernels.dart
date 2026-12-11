/// Conditional vector kernel and telemetry APIs for specialized renderers.
library;

export 'src/platform/geometry_kernel_stub.dart'
    if (dart.library.ffi) 'src/platform/geometry_kernel_io.dart';
export 'src/platform/simd_stub.dart'
    if (dart.library.ffi) 'src/platform/simd_io.dart'
    if (dart.library.js_interop) 'src/platform/simd_wasm.dart';
export 'src/platform/telemetry.dart';
