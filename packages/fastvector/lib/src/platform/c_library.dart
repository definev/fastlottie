import 'package:native_toolchain_c/native_toolchain_c.dart';

/// Native coverage, blending, geometry, and tile kernels.
final cLibrary = CLibrary(
  name: 'fastvector_simd',
  assetName: 'fastvector_simd.dart',
  sources: [
    'native/fastlottie_coverage.c',
    'native/fastlottie_simd.c',
    'native/fastlottie_geometry.c',
    'native/fastlottie_tile.c',
  ],
  optimizationLevel: OptimizationLevel.o3,
);
