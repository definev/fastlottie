/// Initialization of the optional vector Wasm module on Web.
library;

export 'src/platform/wasm_init_stub.dart'
    if (dart.library.js_interop) 'src/platform/simd_wasm.dart'
    show initializeWasmKernels;
