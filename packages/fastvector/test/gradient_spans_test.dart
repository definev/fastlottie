import 'dart:typed_data';

import 'package:fastvector/fastvector.dart';
import 'package:test/test.dart';

const _width = 41, _height = 26, _stride = 47;
const _guard = 0xff45230f;
const _colors = [Color32(0x770077ff), Color32(0xffcc3322), Color32(0xdd00aa11)];
const _stops = [0.0, .45, 1.0];

Uint32List _render(
  SoftwareVectorBackend backend,
  VectorGradient gradient, {
  bool reference = false,
  int alpha = 173,
  bool aa = true,
}) {
  final surface = PixelBufferSurface(_width, _height, rowStride: _stride);
  final canvas = backend.openCanvas(surface);
  try {
    surface.buffer.typedList.fillRange(0, _stride * _height, _guard);
    canvas.clipRect(const Rect2D.fromLTWH(1.25, 1.5, 38, 22));
    canvas.transform(const Affine2D(1.25, .15, -.22, .82, 4.2, 1.4));
    final paint = VectorPaint()
      ..shader = gradient
      ..isAntiAlias = aa
      ..color = Color32.fromARGB(alpha, 0, 0, 0);
    // Transparent dstOut preserves every premultiplied channel and forces
    // the original scalar sampler, including the same geometric coverage.
    if (reference) {
      paint.colorFilter = const VectorColorFilter.mode(
        Color32(0),
        BlendMode2D.dstOut,
      );
    }
    canvas.drawRoundedRect(const Rect2D.fromLTWH(-1, 0, 33, 26), 4, paint);
    return Uint32List.fromList(surface.buffer.typedList);
  } finally {
    canvas.dispose();
    surface.dispose();
  }
}

void main() {
  test('Dart fused solid preserves padded translucent edge coverage', () {
    final backend = SoftwareVectorBackend(preferNative: false);
    addTearDown(backend.dispose);
    Uint32List render(bool reference) {
      final surface = PixelBufferSurface(17, 13, rowStride: 21);
      final canvas = backend.openCanvas(surface);
      try {
        final pixels = surface.buffer.typedList..fillRange(0, 21 * 13, _guard);
        final paint = VectorPaint()..color = const Color32(0x82aa40ca);
        if (reference) {
          paint.colorFilter = const VectorColorFilter.mode(
            Color32(0),
            BlendMode2D.dstOut,
          );
        }
        canvas.drawRoundedRect(
          const Rect2D.fromLTWH(.5, .25, 15, 11),
          3,
          paint,
        );
        return Uint32List.fromList(pixels);
      } finally {
        canvas.dispose();
        surface.dispose();
      }
    }

    expect(render(false), orderedEquals(render(true)));
  });

  for (final native in [false, true]) {
    test(
      'repeated and clamped runs preserve the background (native=$native)',
      () {
        final backend = SoftwareVectorBackend(preferNative: native);
        addTearDown(backend.dispose);
        final surface = PixelBufferSurface(_width, _height, rowStride: _stride);
        addTearDown(surface.dispose);
        final canvas = backend.openCanvas(surface);
        addTearDown(canvas.dispose);
        // Partial rows above and below a set of identical, odd-length runs.
        canvas.clipRect(const Rect2D.fromLTWH(3, 1.25, 35, 23.5));
        Uint32List draw(VectorPaint paint) {
          final pixels = surface.buffer.typedList;
          for (var i = 0; i < pixels.length; i++) {
            pixels[i] = 0xff000000 | ((i * 0x13579) & 0xffffff);
          }
          canvas.drawRect(
            Rect2D.fromLTWH(0, 0, _width.toDouble(), _height.toDouble()),
            paint,
          );
          return Uint32List.fromList(surface.buffer.typedList);
        }

        const opaque = [Color32(0xff0088ff), Color32(0xffff8800)];
        const translucent = [
          Color32(0xff0088ff),
          Color32(0x5500ff00),
          Color32(0xffff8800),
        ];
        const center = Offset2D(19, 13);
        for (final gradient in [
          VectorGradient.linear(
            const Offset2D(36, 0),
            const Offset2D(4, 0),
            opaque,
            [0, 1],
          ),
          VectorGradient.linear(
            Offset2D.zero,
            const Offset2D(32, 0),
            translucent,
            _stops,
          ),
          VectorGradient.linear(
            Offset2D.zero,
            const Offset2D(0, 16),
            _colors,
            _stops,
          ),
          VectorGradient.radial(center, 8, _colors, _stops),
          VectorGradient.radial(
            center,
            8,
            const [Color32(0xff0088ff), Color32(0)],
            [0, 1],
          ),
        ]) {
          for (final alpha in [255, 173]) {
            final paint = VectorPaint()
              ..color = Color32.fromARGB(alpha, 0, 0, 0)
              ..shader = gradient;
            final actual = draw(paint);
            paint.colorFilter = const VectorColorFilter.mode(
              Color32(0),
              BlendMode2D.dstOut,
            );
            expect(actual, orderedEquals(draw(paint)));
          }
        }
      },
    );

    test(
      'gradient spans respect affine, opacity, clip, padding and LUT changes (native=$native)',
      () {
        final backend = SoftwareVectorBackend(preferNative: native);
        addTearDown(backend.dispose);
        final line = VectorGradient.linear(
          const Offset2D(3, 5),
          const Offset2D(22, 18),
          _colors,
          _stops,
        );
        final circle = VectorGradient.radial(
          const Offset2D(14, 11),
          10,
          _colors,
          _stops,
        );
        for (final gradient in [line, circle, line]) {
          for (final a in [0, 173, 255]) {
            for (final aa in [true, false]) {
              final pixels = _render(backend, gradient, alpha: a, aa: aa);
              final expected = _render(
                backend,
                gradient,
                reference: true,
                alpha: a,
                aa: aa,
              );
              expect(pixels, orderedEquals(expected));
              for (var y = 0; y < _height; y++) {
                expect(
                  pixels.getRange(y * _stride + _width, (y + 1) * _stride),
                  everyElement(_guard),
                );
              }
            }
          }
        }
      },
    );

    test(
      'non-clamp, focal, hard stops and tiny gradients keep scalar semantics (native=$native)',
      () {
        final backend = SoftwareVectorBackend(preferNative: native);
        addTearDown(backend.dispose);
        const center = Offset2D(12, 10);
        for (final g in [
          for (final tile in [
            TileMode2D.decal,
            TileMode2D.mirror,
            TileMode2D.repeat,
          ])
            VectorGradient.linear(
              Offset2D.zero,
              center,
              _colors,
              _stops,
              tileMode: tile,
            ),
          VectorGradient.radial(
            center,
            10,
            _colors,
            _stops,
            focal: const Offset2D(7, 9),
          ),
          VectorGradient.linear(center, center, _colors, _stops),
          VectorGradient.linear(
            center,
            const Offset2D(12.0000001, 10),
            _colors,
            _stops,
          ),
          VectorGradient.radial(center, .0001, _colors, _stops),
          VectorGradient.linear(Offset2D.zero, center, _colors, [0, .5, .5]),
        ]) {
          expect(
            _render(backend, g),
            orderedEquals(_render(backend, g, reference: true)),
          );
        }
      },
    );
  }
}
