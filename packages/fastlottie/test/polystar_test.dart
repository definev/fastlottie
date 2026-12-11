import 'dart:convert';
import 'dart:ui' as ui;

import 'package:fastlottie/fastlottie.dart';
import 'package:flutter_test/flutter_test.dart';

import '../../../test/fixture_support.dart' show repositoryFile;
import '../../../test/path_fixtures.dart' show animated, constant, fill, stroke;
import '../../../test/polystar_fixtures.dart';
import 'fastlottie_test.dart' show compare, render;

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  test('static 5-point star matches baseline', () async {
    final json = starScene(
      star: polyStarShape(
        sy: 1,
        pt: constant(5),
        or: constant(80),
        ir: constant(40),
      ),
      paint: fill([0.2, 0.6, 1.0]),
    );
    await compare(json, [0]);
  });

  test('static regular polygon (hexagon) matches baseline', () async {
    final json = starScene(
      star: polyStarShape(sy: 2, pt: constant(6), or: constant(70)),
      paint: fill([0.8, 0.2, 0.4]),
    );
    await compare(json, [0]);
  });

  test('star with stroke and rotation matches baseline', () async {
    final json = starScene(
      star: polyStarShape(
        sy: 1,
        pt: constant(6),
        or: constant(75),
        ir: constant(35),
        r: constant(30),
      ),
      paint: stroke(),
    );
    await compare(json, [0]);
  });

  test('star with inner and outer roundness matches baseline', () async {
    final json = starScene(
      star: polyStarShape(
        sy: 1,
        pt: constant(5),
        or: constant(80),
        os: constant(20),
        ir: constant(40),
        isR: constant(30),
      ),
      paint: fill([1.0, 0.7, 0.1]),
    );
    await compare(json, [0]);
  });

  test('polygon with rounded corners matches baseline', () async {
    final json = starScene(
      star: polyStarShape(
        sy: 2,
        pt: constant(5),
        or: constant(70),
        os: constant(25),
      ),
      paint: fill([0.4, 0.4, 0.9]),
    );
    await compare(json, [0]);
  });

  test(
    'animated star (points, rotation, outerRadius) matches baseline',
    () async {
      final json = starScene(
        star: polyStarShape(
          sy: 1,
          pt: animated(5, 8),
          or: animated(50, 90),
          ir: animated(25, 45),
          r: animated(0, 180),
        ),
        paint: fill([0.9, 0.1, 0.5]),
      );
      await compare(json, [0, 15, 30, 45, 59]);
    },
  );

  test('polystar_anim fixture from rlottie matches baseline', () async {
    final file = repositoryFile(
      'rlottie-master/example/resource/polystar_anim.json',
    );
    if (file.existsSync()) {
      final json = jsonDecode(file.readAsStringSync()) as Map<String, dynamic>;
      final span = (json['op'] as num) - (json['ip'] as num);
      await compare(json, [0, span * 0.25, span * 0.5, span * 0.75, span - 1]);
    }
  });

  test(
    'polystar_line_clockwise_trim fixture from rlottie compiles and runs',
    () async {
      final file = repositoryFile(
        'rlottie-master/example/resource/polystar_line_clockwise_trim.json',
      );
      if (file.existsSync()) {
        final json =
            jsonDecode(file.readAsStringSync()) as Map<String, dynamic>;
        final comp = FastLottieComposition.fromJson(json);
        final player = FastLottiePlayer(
          comp,
          mode: const FastLottieRenderMode.vector(cache: FastLottieCache.none),
        );
        addTearDown(player.dispose);
        final rendered = await render(
          (canvas) => player.draw(
            canvas,
            const ui.Rect.fromLTWH(0, 0, 300, 300),
            0.5,
            useFrameRate: false,
          ),
          size: 300,
        );
        expect(rendered, isNotEmpty);
      }
    },
  );
}
