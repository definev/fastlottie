/// Resolves a logical package asset key to the URL used by the host.
typedef AssetUrlResolver = String Function(String assetPath);

/// The assets needed to start a browser raster worker. Hosts can omit this to
/// render inline or use native isolates, depending on the platform.
final class BrowserRasterAssets {
  const BrowserRasterAssets({
    required this.resolveAssetUrl,
    required this.workerAsset,
    required this.wasmAsset,
  });

  final AssetUrlResolver resolveAssetUrl;
  final String workerAsset;
  final String wasmAsset;
}
