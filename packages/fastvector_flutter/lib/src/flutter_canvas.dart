import 'dart:typed_data';
import 'dart:ui' as ui;

import 'package:fastvector/fastvector.dart';

/// A caller-owned Flutter canvas, including canvases that record a picture.
final class FlutterCanvasSurface implements VectorSurface {
  const FlutterCanvasSurface(this.canvas);

  final ui.Canvas canvas;
}

final class FlutterVectorBackend
    implements VectorBackend<FlutterCanvasSurface> {
  const FlutterVectorBackend();

  @override
  VectorBackendCapabilities get capabilities => _flutterCapabilities;

  @override
  FlutterVectorCanvas openCanvas(FlutterCanvasSurface surface) =>
      FlutterVectorCanvas(surface.canvas);
}

const _flutterCapabilities = VectorBackendCapabilities(
  supportsNativeBezier: true,
  supportsBlendModes: true,
);

/// Draws vector commands directly into a Flutter canvas or picture recorder.
final class FlutterVectorCanvas
    with VectorCanvasEffects
    implements VectorCanvas {
  FlutterVectorCanvas(this.canvas);

  final ui.Canvas canvas;
  Float64List? _matrix;

  @override
  VectorPathFactory get paths => const _FlutterPaths();

  @override
  VectorBackendCapabilities get capabilities => _flutterCapabilities;

  @override
  void save() => canvas.save();

  @override
  void restore() => canvas.restore();

  @override
  void clipRect(Rect2D rect) => canvas.clipRect(_rect(rect));

  @override
  void clipPath(VectorPath path) => canvas.clipPath(_path(path));

  @override
  void saveLayer(Rect2D? bounds, VectorPaint paint) =>
      canvas.saveLayer(bounds == null ? null : _rect(bounds), _paint(paint));

  @override
  void translate(double dx, double dy) => canvas.translate(dx, dy);

  @override
  void transform(Affine2D transform) {
    final matrix = _matrix ??= Float64List(16);
    transform.writeMatrix4(matrix);
    canvas.transform(matrix);
  }

  @override
  void drawRect(Rect2D rect, VectorPaint paint) =>
      canvas.drawRect(_rect(rect), _paint(paint));

  @override
  void drawRoundedRect(Rect2D rect, double radius, VectorPaint paint) =>
      canvas.drawRRect(
        ui.RRect.fromRectAndRadius(_rect(rect), ui.Radius.circular(radius)),
        _paint(paint),
      );

  @override
  void drawBezierPath(VectorPath path, VectorPaint paint) =>
      canvas.drawPath(_path(path), _paint(paint));

  @override
  void saveBlurLayer(Rect2D? bounds, double sigmaX, double sigmaY) {
    canvas.saveLayer(
      bounds == null ? null : _rect(bounds),
      ui.Paint()
        ..imageFilter = ui.ImageFilter.blur(sigmaX: sigmaX, sigmaY: sigmaY),
    );
  }

  @override
  void dispose() => _matrix = null;

  @override
  void drawPolyPath(
    PolyPath path,
    VectorPaint paint, {
    FillRule2D fillRule = FillRule2D.nonZero,
  }) {
    final target = ui.Path()..fillType = ui.PathFillType.values[fillRule.index];
    for (var contour = 0; contour < path.contourCount; contour++) {
      final start = path.contourStart[contour];
      final end = path.contourEnd[contour];
      if (start == end) continue;
      target.moveTo(path.vx[start], path.vy[start]);
      for (var i = start + 1; i < end; i++) {
        target.lineTo(path.vx[i], path.vy[i]);
      }
      if (path.contourClosed[contour] != 0) target.close();
    }
    canvas.drawPath(target, _paint(paint));
  }
}

ui.Rect _rect(Rect2D rect) =>
    ui.Rect.fromLTRB(rect.left, rect.top, rect.right, rect.bottom);

ui.Offset _offset(Offset2D point) => ui.Offset(point.dx, point.dy);

ui.Path _path(VectorPath path) => (path as _FlutterPath).path;

final class _FlutterPaths implements VectorPathFactory {
  const _FlutterPaths();

  @override
  VectorPath create() => _FlutterPath(ui.Path());

  @override
  VectorPath combine(PathOp2D op, VectorPath a, VectorPath b) {
    final operation = switch (op) {
      PathOp2D.union => ui.PathOperation.union,
      PathOp2D.difference => ui.PathOperation.difference,
      PathOp2D.reverseDifference => ui.PathOperation.reverseDifference,
      PathOp2D.intersect => ui.PathOperation.intersect,
      PathOp2D.xor => ui.PathOperation.xor,
    };
    return _FlutterPath(ui.Path.combine(operation, _path(a), _path(b)));
  }
}

final class _FlutterPath implements VectorPath {
  _FlutterPath(this.path);

  final ui.Path path;
  Float64List? _matrix;

  @override
  FillRule2D get fillType => FillRule2D.values[path.fillType.index];

  @override
  set fillType(FillRule2D value) {
    path.fillType = ui.PathFillType.values[value.index];
  }

  @override
  void addRect(Rect2D rect) => path.addRect(_rect(rect));

  @override
  void addPath(VectorPath other, Offset2D offset, {Affine2D? transform}) {
    Float64List? matrix;
    if (transform != null) {
      matrix = _matrix ??= Float64List(16);
      transform.writeMatrix4(matrix);
    }
    path.addPath(_path(other), _offset(offset), matrix4: matrix);
  }

  @override
  void arcTo(Rect2D rect, double start, double sweep, bool forceMoveTo) =>
      path.arcTo(_rect(rect), start, sweep, forceMoveTo);

  @override
  void moveTo(double x, double y) => path.moveTo(x, y);

  @override
  void lineTo(double x, double y) => path.lineTo(x, y);

  @override
  void cubicTo(
    double x1,
    double y1,
    double x2,
    double y2,
    double x3,
    double y3,
  ) => path.cubicTo(x1, y1, x2, y2, x3, y3);

  @override
  void close() => path.close();

  @override
  void reset() => path.reset();

  @override
  Iterable<VectorPathMetric> computeMetrics() =>
      path.computeMetrics().map(_FlutterPathMetric.new);
}

final class _FlutterPathMetric implements VectorPathMetric {
  const _FlutterPathMetric(this.metric);

  final ui.PathMetric metric;

  @override
  double get length => metric.length;

  @override
  bool get isClosed => metric.isClosed;

  @override
  VectorPath extractPath(double start, double end) =>
      _FlutterPath(metric.extractPath(start, end));
}

const _blendModes = [
  ui.BlendMode.srcOver,
  ui.BlendMode.srcIn,
  ui.BlendMode.dstOut,
  ui.BlendMode.dstIn,
  ui.BlendMode.modulate,
  ui.BlendMode.xor,
  ui.BlendMode.multiply,
  ui.BlendMode.screen,
  ui.BlendMode.overlay,
  ui.BlendMode.darken,
  ui.BlendMode.lighten,
  ui.BlendMode.colorDodge,
  ui.BlendMode.colorBurn,
  ui.BlendMode.hardLight,
  ui.BlendMode.softLight,
  ui.BlendMode.difference,
  ui.BlendMode.exclusion,
  ui.BlendMode.hue,
  ui.BlendMode.saturation,
  ui.BlendMode.color,
  ui.BlendMode.luminosity,
  ui.BlendMode.plus,
];

final _paints = Expando<_FlutterPaint>();
final _shaders = Expando<ui.Shader>();

final class _FlutterPaint {
  final paint = ui.Paint();
  int revision = -1;
}

ui.Paint _paint(VectorPaint source) {
  final cached = _paints[source] ??= _FlutterPaint();
  if (cached.revision == source.revision) return cached.paint;
  final paint = cached.paint
    ..blendMode = _blendModes[source.blendMode.index]
    ..colorFilter = switch (source.colorFilter) {
      null => null,
      VectorModeFilter(:final color, :final mode) => ui.ColorFilter.mode(
        ui.Color(color.argb),
        _blendModes[mode.index],
      ),
      VectorMatrixFilter(:final matrix) => ui.ColorFilter.matrix(matrix),
    }
    ..isAntiAlias = source.isAntiAlias
    ..style = source.style == VectorStyle.fill
        ? ui.PaintingStyle.fill
        : ui.PaintingStyle.stroke
    ..strokeCap = ui.StrokeCap.values[source.strokeCap.index]
    ..strokeJoin = ui.StrokeJoin.values[source.strokeJoin.index]
    ..strokeWidth = source.strokeWidth
    ..strokeMiterLimit = source.strokeMiterLimit
    ..color = ui.Color(source.color.argb)
    ..shader = switch (source.shader) {
      null => null,
      final gradient => _shaders[gradient] ??= _shader(gradient),
    };
  cached.revision = source.revision;
  return paint;
}

ui.Shader _shader(VectorGradient gradient) {
  final colors = [for (final color in gradient.colors) ui.Color(color.argb)];
  final tileMode = ui.TileMode.values[gradient.tileMode.index];
  final end = gradient.end;
  if (end != null) {
    return ui.Gradient.linear(
      _offset(gradient.start),
      _offset(end),
      colors,
      gradient.stops,
      tileMode,
    );
  }
  final focal = gradient.focal;
  return ui.Gradient.radial(
    _offset(gradient.start),
    gradient.radius!,
    colors,
    gradient.stops,
    tileMode,
    null,
    focal == null ? null : _offset(focal),
  );
}
