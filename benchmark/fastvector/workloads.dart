import 'dart:typed_data';

import 'package:fastvector/fastvector.dart';

/// Checksums are evaluated outside timed intervals.
typedef Workload = ({void Function() run, int Function() checksum});

int _hash(Iterable<int> words) {
  var hash = 0x811c9dc5;
  var nonzero = false;
  for (final word in words) {
    nonzero |= word != 0;
    hash = ((hash ^ word) * 0x01000193) & 0xffffffff;
  }
  if (!nonzero) throw StateError('Empty benchmark output');
  return hash;
}

int _pathHash(PolyPath path) => _hash([
  ...path.contourEnd.take(path.contourCount),
  ...path.contourClosed.take(path.contourCount),
  ...Uint32List.view(path.vx.buffer, path.vx.offsetInBytes, path.vertexCount),
  ...Uint32List.view(path.vy.buffer, path.vy.offsetInBytes, path.vertexCount),
]);

int _spanHash(RleSpans spans) => _hash(spans.data.take(spans.spanCount * 2));

/// One instance per process. Inputs and reusable output storage are prepared
/// before timing. Scratch allocated by the operation counts towards first use.
final class Fixtures {
  Fixtures(this.size, this.native)
    : backend = SoftwareVectorBackend(preferNative: native),
      surface = PixelBufferSurface(size, size),
      rect = Rect2D.fromLTWH(0, 0, size.toDouble(), size.toDouble()),
      badge = Rect2D.fromLTWH((size - 24) / 2, (size - 24) / 2, 24, 24) {
    canvas = backend.openCanvas(surface);
    // Four cubic arcs, packed as [x, y, inX, inY, outX, outY].
    points = Float32List.fromList([
      for (final k in const <double>[
        .5, .1, -.22, 0, .22, 0, // top
        .9, .5, 0, -.22, 0, .22, // right
        .5, .9, .22, 0, -.22, 0, // bottom
        .1, .5, 0, .22, 0, -.22, // left
      ])
        k * n,
    ]);
    surface.buffer.typedList.fillRange(0, size * size, 0);
  }

  final int size;
  final bool native;
  late final double n = size.toDouble();
  final SoftwareVectorBackend backend;
  final PixelBufferSurface surface;
  late final SoftwareVectorCanvas canvas;
  final recorder = VectorCommandRecorder.portable();
  final output = PolyPath();
  final spans = RleSpans();
  final mask = RleSpans();
  final clip = RleSpans();
  final Rect2D rect;
  final Rect2D badge;
  static const colors = [Color32(0xff0088ff), Color32(0xffff8800)];
  static const stops = [0.0, 1.0];
  final solid = VectorPaint()..color = colors.first;
  final opacity = VectorPaint()..color = const Color32(0x80ffffff);

  late final Float32List points;

  void _flatten(PolyPath dst, bool useNative) {
    dst.clear();
    flattenBezierContour(
      points,
      4,
      true,
      true,
      false,
      .25 * .25,
      dst,
      useNativeBezier: useNative,
    );
  }

  final shape = PolyPath();
  late final box =
      (DartVectorPath()
            ..addRect(Rect2D.fromLTWH(.25 * n, .25 * n, .75 * n, .75 * n)))
          .flatten();

  void dispose() {
    recorder.dispose();
    spans.dispose();
    mask.dispose();
    clip.dispose();
    canvas.dispose();
    backend.dispose();
    surface.dispose();
  }

  Workload prepare(String name) {
    // Use identical geometry for the downstream operations in both modes.
    if (const {
      'stroke',
      'boolean',
      'scanline',
      'coverage',
      'smallMask',
    }.contains(name)) {
      _flatten(shape, false);
    }
    return cases[name]!();
  }

  void clearOutputs() {
    surface.buffer.typedList.fillRange(0, size * size, 0);
    output.clear();
    spans.clear();
  }

  int _pixels() => _hash(surface.buffer.typedList);

  Workload _draw(void Function() run) => (run: run, checksum: _pixels);

  void _grid(VectorCanvas target) {
    final step = n / 4;
    for (var i = 0; i < 16; i++) {
      target.drawRect(
        Rect2D.fromLTWH(
          (i % 4) * step,
          (i ~/ 4) * step,
          step * .75,
          step * .75,
        ),
        solid,
      );
    }
  }

  Workload _gradient(VectorGradient gradient) {
    final paint = VectorPaint()..shader = gradient;
    return _draw(() => canvas.drawRect(rect, paint));
  }

  Workload _intersect(PolyPath path) {
    final raster = FtScanlineRasterizer(size);
    raster.rasterizePolyPath(shape, false, mask, 0, 0, size, size);
    raster.rasterizePolyPath(path, false, clip, 0, 0, size, size);
    return (
      run: () => RleSpans.intersect(mask, clip, spans),
      checksum: () => _spanHash(spans),
    );
  }

  Workload _blur(Rect2D? bounds) => _draw(() {
    canvas.saveBlurLayer(bounds, 1, 1);
    canvas.drawRect(badge, solid);
    canvas.restore();
  });

  Workload _allocation() {
    var value = 0;
    return (
      run: () {
        final buffer = PixelBufferSurface(size, size);
        final pixels = buffer.buffer.typedList;
        pixels[0] = 0xff0088ff;
        value = pixels.first ^ pixels.last;
        buffer.dispose();
      },
      checksum: () => _hash([value]),
    );
  }

  late final Map<String, Workload Function()> cases = {
    'flatten': () => (
      run: () => _flatten(output, native),
      checksum: () => _pathHash(output),
    ),
    'stroke': () {
      final scratch = StrokeScratch(native);
      return (
        run: () {
          output.clear();
          expandStroke(shape, 2, 2, 2, 4, .25, output, scratch);
        },
        checksum: () => _pathHash(output),
      );
    },
    'boolean': () {
      final scratch = PolygonBooleanScratch();
      final rhs = box;
      return (
        run: () {
          if (!PolygonBoolean.combine(
            PathOp2D.intersect,
            shape,
            rhs,
            output,
            scratch,
          )) {
            throw StateError('Polygon intersection exceeded the work budget');
          }
        },
        checksum: () => _pathHash(output),
      );
    },
    'scanline': () => (
      run: () =>
          backend.workspace.rasterize(shape, false, spans, 0, 0, size, size),
      checksum: () => _spanHash(spans),
    ),
    'coverage': () => _intersect(box),
    'smallMask': () => _intersect((DartVectorPath()..addRect(badge)).flatten()),
    'solid': () => _draw(() => canvas.drawRect(rect, solid)),
    'linear': () => _gradient(
      VectorGradient.linear(Offset2D.zero, Offset2D(n, n), colors, stops),
    ),
    'vertical': () => _gradient(
      VectorGradient.linear(Offset2D.zero, Offset2D(0, n), colors, stops),
    ),
    'horizontal': () => _gradient(
      VectorGradient.linear(Offset2D.zero, Offset2D(n, 0), colors, stops),
    ),
    'radial': () => _gradient(
      VectorGradient.radial(Offset2D(n / 2, n / 2), n / 2, colors, stops),
    ),
    'radialFade': () => _gradient(
      VectorGradient.radial(Offset2D(n / 2, n / 2), n / 3, const [
        Color32(0xff0088ff),
        Color32(0x00ff8800),
      ], stops),
    ),
    'badge': () => _draw(() => canvas.drawRect(badge, solid)),
    'bezierBadge': () {
      final x = badge.left, y = badge.top;
      final path = DartVectorPath()
        ..moveTo(x, y + 12)
        ..cubicTo(x, y, x + 24, y, x + 24, y + 12)
        ..cubicTo(x + 24, y + 24, x, y + 24, x, y + 12)
        ..close();
      return _draw(() => canvas.drawBezierPath(path, solid));
    },
    'layer': () => _draw(() {
      canvas.saveLayer(badge, opacity);
      canvas.drawRect(badge, solid);
      canvas.restore();
    }),
    'blur': () => _blur(null),
    'blurBounds': () => _blur(badge),
    'allocate': _allocation,
    'direct': () => _draw(() => _grid(canvas)),
    'clipped': () {
      canvas.clipRect(Rect2D.fromLTWH(.125 * n, .125 * n, .75 * n, .75 * n));
      return _draw(() => _grid(canvas));
    },
    'record': () => (
      run: () {
        recorder.clear();
        _grid(recorder);
      },
      checksum: () {
        recorder.replay(canvas);
        return _pixels();
      },
    ),
    'replay': () {
      _grid(recorder);
      return _draw(() => recorder.replay(canvas));
    },
  };
}
