import 'dart:ffi' as ffi;

final bool isNativeCancelSupported = _probe();

bool _probe() {
  try {
    _cancelLoad(0);
    return true;
  } catch (_) {
    return false;
  }
}

@ffi.Native<ffi.Void Function(ffi.Int32, ffi.Int32)>(
  assetId: 'package:fastlottie_core/fastlottie_cache.dart',
  symbol: 'fastlottie_cancel_store',
  isLeaf: true,
)
external void _cancelStore(int slot, int token);

@ffi.Native<ffi.Int32 Function(ffi.Int32)>(
  assetId: 'package:fastlottie_core/fastlottie_cache.dart',
  symbol: 'fastlottie_cancel_load',
  isLeaf: true,
)
external int _cancelLoad(int slot);

@ffi.Native<ffi.Int32 Function(ffi.Int32)>(
  assetId: 'package:fastlottie_core/fastlottie_cache.dart',
  symbol: 'fastlottie_cancel_claim',
  isLeaf: true,
)
external int _cancelClaim(int slot);

bool nativeCancelSlotClaim(int slot) =>
    isNativeCancelSupported && _cancelClaim(slot) != 0;

void nativeCancelSlotStore(int slot, int token) {
  if (isNativeCancelSupported) _cancelStore(slot, token);
}

int nativeCancelSlotLoad(int slot) =>
    isNativeCancelSupported ? _cancelLoad(slot) : 0;
