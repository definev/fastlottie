import 'package:fastlottie_core/fastlottie_core.dart';
import 'package:fastvector_flutter/fastvector_flutter.dart'
    show bundledFastVectorWasmAsset;

import 'worker_assets_stub.dart'
    if (dart.library.js_interop) 'worker_assets_web.dart';

BrowserRasterAssets? get flutterWorkerAssets => flutterAssetUrl == null
    ? null
    : BrowserRasterAssets(
        resolveAssetUrl: flutterAssetUrl!,
        workerAsset: 'packages/fastlottie/lib/src/wasm/fastlottie_worker.js',
        wasmAsset: bundledFastVectorWasmAsset,
      );
