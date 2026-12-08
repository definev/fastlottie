/// A fast 2D Lottie (`.json`) and Telegram sticker (`.tgs`) renderer for Flutter.
///
/// Start with [FastLottie.asset], [FastLottie.bytes], or [FastLottie.network]
/// for single widgets, share a [FastLottieComposition] across repeated icons,
/// or customize rendering and memory budgets with [FastLottieRasterCache],
/// [FastLottiePictureCache], and [FastLottiePlayer].
///
/// {@category User Guide}
/// {@category Choosing a Mode}
/// {@category Supported Features}
/// {@category Migration}
library;

export 'decoding.dart';
export 'src/flutter/composition.dart' show FastLottieComposition;
export 'src/flutter/player.dart'
    show
        FastLottieCache,
        FastLottieFallbackPainter,
        FastLottiePictureCache,
        FastLottiePlayer,
        FastLottieRasterCache,
        FastLottieRasterMode;
export 'src/flutter/widget.dart'
    show
        FastLottie,
        FastLottieAsset,
        FastLottieBytes,
        FastLottieErrorBuilder,
        FastLottieNetwork,
        FastLottiePlayback,
        FastLottiePlaybackScope,
        FastLottieRenderMode,
        FastLottieView;
export 'src/network/network_types.dart'
    show
        FastLottieCancelToken,
        FastLottieNetworkByteLoader,
        FastLottieNetworkCancelledException,
        FastLottieNetworkException,
        FastLottieNetworkFetchResult;
export 'src/platform/simd_stub.dart'
    if (dart.library.ffi) 'src/platform/simd_io.dart'
    if (dart.library.js_interop) 'src/platform/simd_web.dart'
    show isSimdSupported, ensureSimdReady;
export 'src/scene/options.dart';
