/// Platform network operations and request coalescing.
library;

export 'src/network/network_coalescer.dart';
export 'src/network/network_loader.dart';
export 'src/network/network_stub.dart'
    if (dart.library.io) 'src/network/network_io.dart'
    if (dart.library.js_interop) 'src/network/network_web.dart';
export 'src/network/network_types.dart';
