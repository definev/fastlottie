import '../core/paint.dart';
import '../core/primitives.dart';
import '../geometry/raster_geometry.dart';

/// Rendering features and acceleration available through a command target.
final class VectorBackendCapabilities {
  const VectorBackendCapabilities({
    this.supportsNativeBezier = false,
    this.supportsTemporalTiles = false,
    this.supportsBlendModes = false,
  });

  /// The target consumes curves directly instead of flattening them in Dart.
  final bool supportsNativeBezier;

  /// The target can reuse unchanged pixel tiles between frames.
  final bool supportsTemporalTiles;

  /// The target implements the [BlendMode2D] operations.
  final bool supportsBlendModes;
}

abstract interface class VectorBackend<S extends VectorSurface> {
  VectorBackendCapabilities get capabilities;

  /// Opens a command target. Dispose the canvas when done with it. The caller
  /// retains ownership of [surface].
  VectorCanvas openCanvas(S surface);
}

/// Destination for drawing. The creator retains ownership of its storage.
abstract interface class VectorSurface {}

/// Paths created by a backend can be reused across its canvases.
abstract interface class VectorPath {
  FillRule2D get fillType;
  set fillType(FillRule2D value);

  void addRect(Rect2D rect);
  void addPath(VectorPath path, Offset2D offset, {Affine2D? transform});
  void arcTo(Rect2D rect, double start, double sweep, bool forceMoveTo);
  void moveTo(double x, double y);
  void lineTo(double x, double y);
  void cubicTo(
    double x1,
    double y1,
    double x2,
    double y2,
    double x3,
    double y3,
  );
  void close();
  void reset();
  Iterable<VectorPathMetric> computeMetrics();
}

abstract interface class VectorPathMetric {
  double get length;
  bool get isClosed;
  VectorPath extractPath(double start, double end);
}

/// Implementations must use a stable factory identity across compatible canvases.
abstract interface class VectorPathFactory {
  VectorPath create();
  VectorPath combine(PathOp2D op, VectorPath a, VectorPath b);
}

/// Stateful 2D command target. Save/restore scopes transform, clip and layers.
/// Mattes, masks, and shadows can be composed with layers and paint filters.
/// Pass paths from [paths] or a compatible factory. Drawing methods read
/// caller-owned paint and geometry synchronously.
abstract interface class VectorCanvas {
  VectorBackendCapabilities get capabilities;
  VectorPathFactory get paths;

  void save();
  void restore();
  void clipRect(Rect2D rect);
  void clipPath(VectorPath path);
  void saveLayer(Rect2D? bounds, VectorPaint paint);
  void translate(double dx, double dy);
  void transform(Affine2D transform);
  void drawRect(Rect2D rect, VectorPaint paint);
  void drawRoundedRect(Rect2D rect, double radius, VectorPaint paint);
  void drawBezierPath(VectorPath path, VectorPaint paint);
  void drawPolyPath(
    PolyPath path,
    VectorPaint paint, {
    FillRule2D fillRule = FillRule2D.nonZero,
  });

  /// Draws the path using [gradient] with the remaining properties of [paint].
  void drawGradient(
    VectorPath path,
    VectorGradient gradient,
    VectorPaint paint,
  );

  /// Draws [content] into an isolated layer and masks it with [matte].
  void compositeMatte(
    Rect2D bounds, {
    required VectorDraw content,
    required VectorDraw matte,
    MatteMode2D mode = MatteMode2D.alpha,
    VectorPaint? paint,
    bool isolateMatte = false,
  });

  /// Draws content with a sharp inner shadow at [offset], in local coordinates.
  /// [content] can be called twice and must draw the same geometry each time.
  void applyInnerShadow(
    Rect2D bounds,
    Offset2D offset,
    Color32 color,
    VectorDraw content, {
    VectorPaint? paint,
  });

  /// Draws [content] into an isolated Gaussian-blurred layer.
  /// Supply local content [bounds] before blurring, or null if unknown.
  /// The result may extend beyond those bounds. Use a clip to limit output.
  void applyBlur(
    Rect2D? bounds,
    double sigmaX,
    double sigmaY,
    VectorDraw content,
  );

  /// Saves a layer whose contents are Gaussian-blurred on restore.
  /// As in [applyBlur], [bounds] enclose the input, including stroke extents.
  void saveBlurLayer(Rect2D? bounds, double sigmaX, double sigmaY);

  /// Releases canvas-owned resources. Balance save and restore before calling
  /// this method to finish drawing pending layers. The surface remains owned
  /// by the caller.
  void dispose();
}

/// Draws into the canvas passed by the caller during the current operation.
typedef VectorDraw = void Function(VectorCanvas canvas);

enum MatteMode2D { alpha, invertedAlpha, luma, invertedLuma }

/// Implements complex operations in terms of the backend's layer primitives.
mixin VectorCanvasEffects implements VectorCanvas {
  @override
  void drawGradient(
    VectorPath path,
    VectorGradient gradient,
    VectorPaint paint,
  ) {
    if (identical(paint.shader, gradient)) {
      drawBezierPath(path, paint);
    } else {
      drawBezierPath(path, paint.copy()..shader = gradient);
    }
  }

  @override
  void compositeMatte(
    Rect2D bounds, {
    required VectorDraw content,
    required VectorDraw matte,
    MatteMode2D mode = MatteMode2D.alpha,
    VectorPaint? paint,
    bool isolateMatte = false,
  }) {
    final luma = mode == MatteMode2D.luma || mode == MatteMode2D.invertedLuma;
    final inverted =
        mode == MatteMode2D.invertedAlpha || mode == MatteMode2D.invertedLuma;
    final mattePaint = VectorPaint()
      ..blendMode = inverted ? BlendMode2D.dstOut : BlendMode2D.dstIn
      ..colorFilter = luma ? _lumaFilter : null;
    saveLayer(bounds, paint ?? _isolationPaint);
    try {
      content(this);
      saveLayer(bounds, mattePaint);
      try {
        if (luma) drawRect(bounds, _isolationPaint);
        if (luma && isolateMatte) saveLayer(bounds, _isolationPaint);
        try {
          matte(this);
        } finally {
          if (luma && isolateMatte) restore();
        }
      } finally {
        restore();
      }
    } finally {
      restore();
    }
  }

  @override
  void applyInnerShadow(
    Rect2D bounds,
    Offset2D offset,
    Color32 color,
    VectorDraw content, {
    VectorPaint? paint,
  }) {
    final argb = color.argb;
    final strength = argb >>> 24;
    int tint(int shift) =>
        255 - ((255 - ((argb >>> shift) & 255)) * strength + 127) ~/ 255;
    saveLayer(bounds, paint ?? _isolationPaint);
    try {
      content(this);
      saveLayer(bounds, _modulatePaint);
      try {
        drawRect(
          bounds,
          VectorPaint()
            ..color = Color32.fromARGB(255, tint(16), tint(8), tint(0)),
        );
        saveLayer(bounds, _silhouettePaint);
        try {
          translate(offset.dx, offset.dy);
          content(this);
        } finally {
          restore();
        }
      } finally {
        restore();
      }
    } finally {
      restore();
    }
  }

  @override
  void applyBlur(
    Rect2D? bounds,
    double sigmaX,
    double sigmaY,
    VectorDraw content,
  ) {
    saveBlurLayer(bounds, sigmaX, sigmaY);
    try {
      content(this);
    } finally {
      restore();
    }
  }
}

final _isolationPaint = VectorPaint();
final _modulatePaint = VectorPaint()..blendMode = BlendMode2D.modulate;
final _silhouettePaint = VectorPaint()
  ..colorFilter = const VectorColorFilter.mode(
    Color32(0xffffffff),
    BlendMode2D.srcIn,
  );
const _lumaFilter = VectorColorFilter.matrix([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  .299,
  .587,
  .114,
  0,
  0,
]);
