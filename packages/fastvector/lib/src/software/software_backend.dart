import 'dart:math' as math;

import '../backend/vector_canvas.dart';
import '../core/paint.dart';
import '../core/primitives.dart';
import '../geometry/path_geometry.dart';
import '../geometry/raster_geometry.dart';
import '../geometry/vector_path.dart';
import '../platform/simd_stub.dart'
    if (dart.library.ffi) '../platform/simd_io.dart'
    if (dart.library.js_interop) '../platform/simd_wasm.dart';
import 'gradient_lut.dart';
import 'pixel_buffer_surface.dart';
import 'scanline_rasterizer.dart';
import 'software_workspace.dart';
import 'swar_blender.dart';
import 'vector_pixels.dart';

/// Opens stateful vector canvases on caller-owned pixel surfaces.
final class SoftwareVectorBackend implements VectorBackend<PixelBufferSurface> {
  SoftwareVectorBackend({bool preferNative = true})
    : workspace = SoftwareVectorWorkspace(preferNative: preferNative);

  final SoftwareVectorWorkspace workspace;
  final _spans = RleSpans();
  final _binarySpans = RleSpans(initialSpans: 0);
  final _stroke = PolyPath();
  final _strokeScratch = StrokeScratch();
  NativePixelBuffer? _nativeLut;
  VectorGradient? _lastGradient;
  bool _disposed = false;

  @override
  VectorBackendCapabilities get capabilities =>
      const VectorBackendCapabilities(supportsBlendModes: true);

  @override
  SoftwareVectorCanvas openCanvas(PixelBufferSurface surface) {
    _checkAlive();
    return SoftwareVectorCanvas._(this, surface);
  }

  void _checkAlive() {
    if (_disposed) throw StateError('SoftwareVectorBackend has been disposed');
  }

  /// Draws an evaluated polygon in device coordinates.
  void drawPolyPath(
    PixelBufferSurface surface,
    PolyPath path,
    VectorPaint paint, {
    FillRule2D fillRule = FillRule2D.nonZero,
  }) => _draw(surface, path, paint, fillRule, Affine2D.identity, null);

  void _draw(
    PixelBufferSurface surface,
    PolyPath path,
    VectorPaint paint,
    FillRule2D fillRule,
    Affine2D transform,
    RleSpans? clip, {
    bool pathInDeviceSpace = false,
  }) {
    _checkAlive();
    final pixels = surface.buffer;
    var outline = path;
    if (paint.style == VectorStyle.stroke) {
      if (paint.strokeWidth <= 0) return;
      _stroke.clear();
      expandStroke(
        path,
        paint.strokeWidth * .5,
        paint.strokeCap.index + 1,
        paint.strokeJoin.index + 1,
        paint.strokeMiterLimit,
        .25,
        _stroke,
        _strokeScratch,
      );
      outline = _stroke;
      fillRule = FillRule2D.nonZero;
    }
    if (!pathInDeviceSpace && !identical(transform, Affine2D.identity)) {
      outline =
          PolyPath(
            initialVertices: outline.vertexCount,
            initialContours: outline.contourCount,
          )..appendTransformed(
            outline,
            transform.a,
            transform.b,
            transform.c,
            transform.d,
            transform.tx,
            transform.ty,
          );
    }
    final shader = paint.shader;
    final inverse = shader == null ? null : transform.inverse;
    if (shader != null && inverse == null) return;
    final color = premultiplyColor(paint.color);
    final mode = paint.blendMode;
    final filter = paint.colorFilter;
    final stride = surface.rowStride;
    final evenOdd = fillRule == FillRule2D.evenOdd;
    final plainFill =
        shader == null &&
        filter == null &&
        clip == null &&
        paint.isAntiAlias &&
        mode == BlendMode2D.srcOver;
    if (plainFill) {
      final filled = workspace.preferNative
          ? workspace.rasterizeSolid(
              outline,
              evenOdd,
              null,
              0,
              0,
              surface.width,
              surface.height,
              pixels,
              0,
              0,
              stride,
              color,
            )
          : workspace.rasterizeSolidDart(
              outline,
              evenOdd,
              0,
              0,
              surface.width,
              surface.height,
              pixels.typedList,
              0,
              0,
              stride,
              color,
            );
      if (filled) return;
    }
    workspace.rasterize(
      outline,
      evenOdd,
      _spans,
      0,
      0,
      surface.width,
      surface.height,
    );
    if (_spans.spanCount == 0) return;
    if (plainFill) {
      SwarBlender.fillSolidSpans(pixels.typedList, 0, 0, stride, _spans, color);
      return;
    }

    final spans = clip == null ? _spans : RleSpans(initialSpans: 0);
    try {
      if (clip != null) {
        var geometry = _spans;
        if (!paint.isAntiAlias) geometry = _thresholdGeometry();
        RleSpans.intersect(geometry, clip, spans);
      }
      final sampler = shader == null ? null : SoftwareGradientSampler(shader);
      final opacity = paint.color.argb >>> 24;
      if (sampler != null &&
          filter == null &&
          mode == BlendMode2D.srcOver &&
          (paint.isAntiAlias || clip != null) &&
          sampler.supportsSpans) {
        _fillGradient(surface, spans, sampler, inverse!, opacity);
        return;
      }
      final dst = pixels.typedList;
      final solid = filterVectorPixel(color, filter);
      final words = spans.data;
      final antialias = paint.isAntiAlias || clip != null;
      for (var i = 0; i < spans.spanCount * 2; i += 2) {
        final xy = words[i], run = words[i + 1];
        final y = xy >>> 16, x = xy & 65535;
        final coverage = (run & 255) + 1;
        if (!antialias && coverage < 128) continue;
        final factor = antialias ? coverage : 256;
        final end = x + (run >>> 8);
        for (var column = x; column < end; column++) {
          var source = solid;
          if (sampler != null) {
            final local = inverse!.transformPoint(
              Offset2D(column + .5, y + .5),
            );
            final sample = sampler.sample(local.dx, local.dy);
            source = filterVectorPixel(
              SwarBlender.scalePremul255(sample, opacity),
              filter,
            );
          }
          final p = y * stride + column;
          dst[p] = blendCovered(source, dst[p], mode, factor);
        }
      }
    } finally {
      if (clip != null) spans.dispose();
    }
  }

  void _fillGradient(
    PixelBufferSurface target,
    RleSpans spans,
    SoftwareGradientSampler sampler,
    Affine2D m,
    int opacity,
  ) {
    if (opacity == 0 || spans.spanCount == 0) return;
    final g = sampler.gradient;
    final start = g.start;
    // Span kernels encode a centered radial gradient as two endpoints.
    final ex = g.end?.dx ?? start.dx + g.radius!;
    final ey = g.end?.dy ?? start.dy;
    final radial = g.radius != null;
    final dst = target.buffer;
    final stride = target.rowStride;
    if (workspace.preferNative && isNativeGradientSupported) {
      // Keep a single upload buffer per backend. A Wasm allocation may grow
      // memory, so fetch typed views only after allocating it.
      final lut = _nativeLut ??= NativePixelBuffer(1024);
      if (!identical(g, _lastGradient)) {
        lut.typedList.setAll(0, sampler.lut);
        _lastGradient = g;
      }
      if (nativeGradientSpans(
        dst,
        0,
        0,
        stride,
        spans.buffer,
        spans.spanCount,
        lut,
        opacity,
        0,
        radial,
        m.a,
        m.b,
        m.c,
        m.d,
        m.tx,
        m.ty,
        start.dx,
        start.dy,
        ex,
        ey,
      )) {
        return;
      }
    }
    final fill = radial
        ? SwarBlender.fillRadialGradientSpans
        : SwarBlender.fillLinearGradientSpans;
    fill(
      dst.typedList,
      0,
      0,
      stride,
      spans,
      sampler.lut,
      opacity,
      m.a,
      m.b,
      m.c,
      m.d,
      m.tx,
      m.ty,
      start.dx,
      start.dy,
      ex,
      ey,
    );
  }

  RleSpans _thresholdGeometry() {
    _binarySpans.clear();
    var words = _spans.data;
    for (var i = 0; i < _spans.spanCount * 2; i += 2) {
      final xy = words[i], run = words[i + 1];
      if ((run & 255) >= 127 &&
          _binarySpans.addSpan(xy >>> 16, xy & 65535, run >>> 8, 256)) {
        words = _spans.data;
      }
    }
    return _binarySpans;
  }

  /// Releases backend scratch. Finish drawing and dispose its canvases first.
  void dispose() {
    if (_disposed) return;
    _disposed = true;
    _nativeLut?.dispose();
    _nativeLut = null;
    _lastGradient = null;
    workspace.dispose();
    _spans.dispose();
    _binarySpans.dispose();
  }
}

/// A raster command target. Finish saved layers with restore and dispose the
/// canvas before releasing its backend or surface.
final class SoftwareVectorCanvas
    with VectorCanvasEffects
    implements VectorCanvas {
  SoftwareVectorCanvas._(this._backend, this._target);

  final SoftwareVectorBackend _backend;
  PixelBufferSurface _target;
  final _stack = <_SavedCanvas>[];
  _SoftwareClip? _clip;
  Affine2D _transform = Affine2D.identity;
  bool _disposed = false;

  @override
  VectorBackendCapabilities get capabilities => _backend.capabilities;

  @override
  VectorPathFactory get paths => const DartVectorPathFactory();

  @override
  void save() {
    _checkAlive();
    _stack.add(_SavedCanvas(_transform, _clip));
  }

  void _checkAlive() {
    if (_disposed) throw StateError('SoftwareVectorCanvas has been disposed');
    _backend._checkAlive();
  }

  @override
  void saveLayer(Rect2D? bounds, VectorPaint paint) =>
      _saveLayer(bounds, paint);

  @override
  void saveBlurLayer(Rect2D? bounds, double sigmaX, double sigmaY) {
    if (!sigmaX.isFinite || sigmaX < 0 || !sigmaY.isFinite || sigmaY < 0) {
      throw ArgumentError('Blur requires finite nonnegative sigmas');
    }
    final ax = _transform.a * sigmaX, bx = _transform.b * sigmaX;
    final cy = _transform.c * sigmaY, dy = _transform.d * sigmaY;
    final deviceSigmaX = math.sqrt(ax * ax + cy * cy);
    final deviceSigmaY = math.sqrt(bx * bx + dy * dy);
    _saveLayer(bounds, VectorPaint(), (deviceSigmaX, deviceSigmaY));
  }

  void _saveLayer(Rect2D? bounds, VectorPaint paint, [(double, double)? blur]) {
    _checkAlive();
    final layer = _SoftwareLayer(
      _target,
      _layerRegion(bounds),
      paint.copy(),
      blur,
    );
    final buffer = PixelBufferSurface(_target.width, _target.height);
    _stack.add(_SavedCanvas(_transform, _clip, layer));
    _target = buffer;
    // Apply the inherited coverage once, when the isolated layer is restored.
    _clip = null;
  }

  @override
  void restore() {
    if (_stack.isEmpty) return;
    final state = _stack.removeLast();
    if (!identical(_clip, state.clip)) _clip?.release();
    _clip = state.clip;
    _transform = state.transform;
    final layer = state.layer;
    if (layer == null) return;
    final source = _target;
    _target = layer.parent;
    try {
      _compositeLayer(source, layer);
    } finally {
      source.dispose();
    }
  }

  @override
  void translate(double dx, double dy) =>
      transform(Affine2D(1, 0, 0, 1, dx, dy));

  @override
  void transform(Affine2D transform) {
    _checkAlive();
    _transform = identical(_transform, Affine2D.identity)
        ? transform
        : _transform * transform;
  }

  @override
  void clipRect(Rect2D rect) {
    final path = DartVectorPath();
    if (!rect.isEmpty) path.addRect(rect);
    clipPath(path);
  }

  @override
  void clipPath(VectorPath path) {
    _checkAlive();
    final outline = _asDartPath(path).flatten(transform: _transform);
    // Native coverage retries by doubling the buffer on overflow.
    final spans = RleSpans(initialSpans: 16);
    _backend.workspace.rasterize(
      outline,
      path.fillType == FillRule2D.evenOdd,
      spans,
      0,
      0,
      _target.width,
      _target.height,
    );
    _SoftwareClip? parent = _clip;
    if (parent != null) {
      final intersection = RleSpans(initialSpans: 0);
      RleSpans.intersect(parent.spans, spans, intersection);
      spans.dispose();
      if (_stack.isEmpty ||
          !identical(parent, _stack.last.clip) ||
          _stack.last.layer != null) {
        parent.release();
      }
      _clip = _SoftwareClip(intersection);
    } else {
      _clip = _SoftwareClip(spans);
    }
  }

  @override
  void drawRect(Rect2D rect, VectorPaint paint) {
    if (rect.isEmpty) return;
    drawBezierPath(DartVectorPath()..addRect(rect), paint);
  }

  @override
  void drawRoundedRect(Rect2D rect, double radius, VectorPaint paint) {
    if (rect.isEmpty) return;
    final r = radius.clamp(0.0, math.min(rect.width, rect.height) * .5);
    if (r == 0) {
      drawRect(rect, paint);
      return;
    }
    final l = rect.left, t = rect.top, b = rect.bottom, x = rect.right;
    const quarter = math.pi / 2;
    final path = DartVectorPath()
      ..arcTo(
        Rect2D.fromLTWH(x - 2 * r, t, 2 * r, 2 * r),
        -quarter,
        quarter,
        true,
      )
      ..arcTo(
        Rect2D.fromLTWH(x - 2 * r, b - 2 * r, 2 * r, 2 * r),
        0,
        quarter,
        false,
      )
      ..arcTo(
        Rect2D.fromLTWH(l, b - 2 * r, 2 * r, 2 * r),
        quarter,
        quarter,
        false,
      )
      ..arcTo(Rect2D.fromLTWH(l, t, 2 * r, 2 * r), math.pi, quarter, false)
      ..close();
    drawBezierPath(path, paint);
  }

  @override
  void drawBezierPath(VectorPath path, VectorPaint paint) {
    _checkAlive();
    final dartPath = _asDartPath(path);
    if (paint.style == VectorStyle.stroke) {
      // Expand the stroke in local coordinates, with enough subdivision for
      // the scale of the destination.
      final a = _transform.a, b = _transform.b;
      final c = _transform.c, d = _transform.d;
      final scale = math.sqrt(a * a + b * b + c * c + d * d);
      final outline = dartPath.flatten(tolerance: .15 / math.max(1.0, scale));
      drawPolyPath(outline, paint, fillRule: path.fillType);
      return;
    }
    final outline = dartPath.flatten(transform: _transform);
    _backend._draw(
      _target,
      outline,
      paint,
      path.fillType,
      _transform,
      _clip?.spans,
      pathInDeviceSpace: true,
    );
  }

  @override
  void drawPolyPath(
    PolyPath path,
    VectorPaint paint, {
    FillRule2D fillRule = FillRule2D.nonZero,
  }) {
    _checkAlive();
    _backend._draw(_target, path, paint, fillRule, _transform, _clip?.spans);
  }

  /// Discards pending layers and releases canvas-owned scratch.
  @override
  void dispose() {
    if (_disposed) return;
    _disposed = true;
    while (_stack.isNotEmpty) {
      final state = _stack.removeLast();
      if (!identical(_clip, state.clip)) _clip?.release();
      _clip = state.clip;
      if (state.layer case final layer?) {
        _target.dispose();
        _target = layer.parent;
      }
    }
    _clip?.release();
    _clip = null;
  }

  (int, int, int, int) _layerRegion(Rect2D? bounds) {
    final width = _target.width, height = _target.height;
    if (bounds == null) return (0, 0, width, height);
    if (bounds.isEmpty) return (0, 0, 0, 0);
    final m = _transform;
    final a = m.transformPoint(Offset2D(bounds.left, bounds.top));
    final b = m.transformPoint(Offset2D(bounds.right, bounds.top));
    final c = m.transformPoint(Offset2D(bounds.left, bounds.bottom));
    final d = m.transformPoint(Offset2D(bounds.right, bounds.bottom));
    return (
      math
          .min(math.min(a.dx, b.dx), math.min(c.dx, d.dx))
          .clamp(0, width)
          .floor(),
      math
          .min(math.min(a.dy, b.dy), math.min(c.dy, d.dy))
          .clamp(0, height)
          .floor(),
      math
          .max(math.max(a.dx, b.dx), math.max(c.dx, d.dx))
          .clamp(0, width)
          .ceil(),
      math
          .max(math.max(a.dy, b.dy), math.max(c.dy, d.dy))
          .clamp(0, height)
          .ceil(),
    );
  }

  void _compositeLayer(PixelBufferSurface source, _SoftwareLayer layer) {
    final (x0, y0, x1, y1) = layer.region;
    if (x1 <= x0 || y1 <= y0) return;
    if (layer.blur case (final x, final y)) blurSurface(source, x, y);
    final src = source.buffer.typedList;
    final dst = _target.buffer.typedList;
    final mode = layer.paint.blendMode;
    final filter = layer.paint.colorFilter;
    final opacity = layer.paint.color.argb >>> 24;
    void drawRun(int y, int left, int right, int coverage) {
      final sourceRow = y * source.rowStride,
          destinationRow = y * _target.rowStride;
      for (var x = left; x < right; x++) {
        final i = destinationRow + x;
        final filtered = filterVectorPixel(src[sourceRow + x], filter);
        final pixel = SwarBlender.scalePremul255(filtered, opacity);
        dst[i] = blendCovered(pixel, dst[i], mode, coverage);
      }
    }

    final clip = _clip?.spans;
    if (clip == null) {
      for (var y = y0; y < y1; y++) {
        drawRun(y, x0, x1, 256);
      }
    } else {
      final words = clip.data;
      for (var i = 0; i < clip.spanCount * 2; i += 2) {
        final xy = words[i], run = words[i + 1];
        final y = xy >>> 16, x = xy & 65535;
        if (y < y0) continue;
        if (y >= y1) break;
        drawRun(
          y,
          math.max(x0, x),
          math.min(x1, x + (run >>> 8)),
          (run & 255) + 1,
        );
      }
    }
  }
}

DartVectorPath _asDartPath(VectorPath path) {
  if (path is DartVectorPath) return path;
  throw ArgumentError.value(
    path,
    'path',
    'Use a DartVectorPath for a software canvas',
  );
}

final class _SoftwareClip {
  _SoftwareClip(this.spans);
  final RleSpans spans;
  void release() => spans.dispose();
}

final class _SavedCanvas {
  _SavedCanvas(this.transform, this.clip, [this.layer]);
  final Affine2D transform;
  final _SoftwareClip? clip;
  final _SoftwareLayer? layer;
}

final class _SoftwareLayer {
  _SoftwareLayer(this.parent, this.region, this.paint, this.blur);
  final PixelBufferSurface parent;
  final (int, int, int, int) region;
  final VectorPaint paint;
  final (double, double)? blur;
}
