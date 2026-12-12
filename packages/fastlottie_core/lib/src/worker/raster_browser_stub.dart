import '../platform/isolate_stub.dart'
    if (dart.library.io) '../platform/isolate_io.dart';
import 'worker_assets.dart';

int browserRasterWorkerCount(int? override) => 1;
WorkerHandle? startBrowserRasterWorker(
  String name,
  BrowserRasterAssets assets,
) => null;
bool isBrowserRasterWorker(WorkerHandle handle) => false;
bool browserRasterWorkerUsesWasm(WorkerHandle handle) => false;
