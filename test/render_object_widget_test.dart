import 'dart:ui' as ui;

import 'package:fastlottie/fastlottie.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';

import 'fastlottie_test.dart' show fixture;
import 'raster_cache_test.dart' show drain;

Widget _host(Widget child, {double dpr = 1.0}) => MediaQuery(
  data: MediaQueryData(devicePixelRatio: dpr),
  child: Directionality(
    textDirection: TextDirection.ltr,
    child: Center(child: child),
  ),
);

void main() {
  testWidgets('render mode chooses vector, raster, and a fixed poster', (
    tester,
  ) async {
    final composition = FastLottieComposition.fromJson(fixture('icon'));
    final raster = FastLottieRasterCache(workerCount: 1, framesPerStrip: 1);
    final pictures = FastLottiePictureCache();
    final progress = AnimationController(vsync: tester, value: 0.5);
    addTearDown(raster.dispose);
    addTearDown(pictures.dispose);
    addTearDown(progress.dispose);

    Widget view(FastLottieRenderMode mode, {bool frameRate = true}) => _host(
      FastLottie(
        composition: composition,
        controller: progress,
        mode: mode,
        rasterCache: raster,
        useFrameRate: frameRate,
        width: 64,
      ),
    );

    await tester.pumpWidget(
      view(FastLottieRenderMode.vector(pictureCache: pictures)),
    );
    expect(raster.workerDispatches, 0);
    expect(pictures.cachedFrames, greaterThan(0));

    await tester.pumpWidget(
      view(
        FastLottieRenderMode.raster(rasterCache: raster, maximumFrameRate: 15),
        frameRate: false,
      ),
    );
    expect(raster.workerDispatches, 1);
    await drain(tester, raster);

    await tester.pumpWidget(
      view(FastLottieRenderMode.poster(rasterCache: raster)),
    );
    await drain(tester, raster);
    final jobs = raster.workerDispatches;
    final hits = raster.hits;
    expect(jobs, 2);
    progress.value = 0.9;
    await tester.pump();
    expect(raster.workerDispatches, jobs);
    expect(raster.hits, hits);
    await tester.pumpWidget(const SizedBox.shrink());
  });

  testWidgets(
    'offscreen FastLottie and FastLottieView do not implicitly prewarm workers or allocate textures',
    (tester) async {
      final comp = FastLottieComposition.fromJson(fixture('icon'));
      final cache = FastLottieRasterCache(
        workerCount: 1,
        maximumDiskBytes: 0,
        framesPerStrip: 2,
      );
      final viewPlayer = FastLottiePlayer(comp, rasterCache: cache);
      addTearDown(() {
        viewPlayer.dispose();
        cache.dispose();
      });

      await tester.pumpWidget(
        _host(
          IndexedStack(
            index: 0,
            children: [
              const SizedBox(width: 200, height: 200),
              Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  SizedBox(
                    width: 120,
                    height: 80,
                    child: Row(
                      children: [
                        const SizedBox(width: 40),
                        Expanded(
                          child: FastLottie(
                            composition: comp,
                            rasterCache: cache,
                            animate: false,
                          ),
                        ),
                      ],
                    ),
                  ),
                  SizedBox(
                    width: 96,
                    height: 96,
                    child: FastLottie(
                      composition: comp,
                      width: double.infinity,
                      height: double.infinity,
                      rasterCache: cache,
                      animate: false,
                    ),
                  ),
                  SizedBox(
                    width: 72,
                    height: 72,
                    child: FastLottieView(
                      player: viewPlayer,
                      progress: const AlwaysStoppedAnimation<double>(0),
                    ),
                  ),
                ],
              ),
            ],
          ),
        ),
      );
      await tester.pump();
      expect(cache.workerDispatches, 0);
      expect(cache.pendingFrames, 0);
      await tester.pumpWidget(const SizedBox.shrink());
    },
  );

  testWidgets(
    'visible FastLottie lays out cleanly for Expanded, double.infinity, and GridView and dispatches once at actual progress',
    (tester) async {
      final comp = FastLottieComposition.fromJson(fixture('features'));
      final cache = FastLottieRasterCache(
        workerCount: 1,
        maximumDiskBytes: 0,
        framesPerStrip: 2,
      );
      addTearDown(cache.dispose);

      // 1. Expanded with live non-zero controller progress dispatches once in
      //    paint() (no layout-phase frame-0 double-dispatch).
      await tester.pumpWidget(
        _host(
          SizedBox(
            width: 120,
            height: 80,
            child: Row(
              children: [
                const SizedBox(width: 40),
                Expanded(
                  child: FastLottie(
                    composition: comp,
                    controller: const AlwaysStoppedAnimation<double>(0.6),
                    rasterCache: cache,
                  ),
                ),
              ],
            ),
          ),
          dpr: 2.0,
        ),
      );
      expect(tester.getSize(find.byType(FastLottie)), const Size(80, 80));
      expect(cache.workerDispatches, 1);
      await drain(tester, cache);
      await tester.pump();
      expect(cache.hits, greaterThan(0));

      // 2. double.infinity constrained by parent box paints cleanly without
      //    hitting !target.isFinite.
      final cache2 = FastLottieRasterCache(
        workerCount: 1,
        maximumDiskBytes: 0,
        framesPerStrip: 2,
      );
      addTearDown(cache2.dispose);
      await tester.pumpWidget(
        _host(
          SizedBox(
            width: 96,
            height: 96,
            child: FastLottie(
              composition: comp,
              width: double.infinity,
              height: double.infinity,
              rasterCache: cache2,
              animate: false,
            ),
          ),
        ),
      );
      expect(tester.getSize(find.byType(FastLottie)), const Size(96, 96));
      expect(cache2.workerDispatches, 1);
      await drain(tester, cache2);

      // 3. GridView cell without explicit width/height sizes and paints once.
      final cache3 = FastLottieRasterCache(
        workerCount: 1,
        maximumDiskBytes: 0,
        framesPerStrip: 2,
      );
      addTearDown(cache3.dispose);
      await tester.pumpWidget(
        _host(
          SizedBox(
            width: 200,
            height: 200,
            child: GridView.count(
              crossAxisCount: 2,
              children: [
                FastLottie(
                  composition: comp,
                  controller: const AlwaysStoppedAnimation<double>(0.4),
                  rasterCache: cache3,
                ),
              ],
            ),
          ),
        ),
      );
      expect(tester.getSize(find.byType(FastLottie)), const Size(100, 100));
      expect(cache3.workerDispatches, 1);
      await drain(tester, cache3);
      await tester.pumpWidget(const SizedBox.shrink());
    },
  );

  testWidgets('explicit player.prewarmCache warms texture before first paint', (
    tester,
  ) async {
    final comp = FastLottieComposition.fromJson(fixture('icon'));
    final cache = FastLottieRasterCache(
      workerCount: 1,
      maximumDiskBytes: 0,
      framesPerStrip: 2,
    );
    final player = FastLottiePlayer(comp, rasterCache: cache);
    addTearDown(() {
      player.dispose();
      cache.dispose();
    });

    await tester.runAsync(
      () => player.prewarmCache(destinationSize: const Size(72, 72)),
    );
    expect(cache.workerDispatches, 1);
    final missesBeforePaint = cache.misses;

    await tester.pumpWidget(
      _host(
        SizedBox(
          width: 72,
          height: 72,
          child: FastLottieView(
            player: player,
            progress: const AlwaysStoppedAnimation<double>(0),
          ),
        ),
      ),
    );
    expect(cache.hits, greaterThan(0));
    expect(cache.misses, missesBeforePaint);
    await tester.pumpWidget(const SizedBox.shrink());
  });

  testWidgets(
    'isRepaintBoundary toggles directly on leaf RenderBox without RepaintBoundary widget',
    (tester) async {
      final comp = FastLottieComposition.fromJson(fixture('static'));
      Widget buildTree(bool boundary) => _host(
        Center(
          child: FastLottie(
            composition: comp,
            width: 48,
            height: 48,
            usePipeline: false,
            repaintBoundary: boundary,
          ),
        ),
      );

      await tester.pumpWidget(buildTree(false));
      final leafFinder = find.descendant(
        of: find.byType(FastLottie),
        matching: find.byWidgetPredicate((w) => w is LeafRenderObjectWidget),
      );
      final ro = tester.renderObject(leafFinder);
      expect(ro.isRepaintBoundary, isFalse);
      expect(
        find.descendant(
          of: find.byType(FastLottie),
          matching: find.byType(RepaintBoundary),
        ),
        findsNothing,
      );

      await tester.pumpWidget(buildTree(true));
      expect(tester.renderObject(leafFinder), same(ro));
      expect(ro.isRepaintBoundary, isTrue);
      expect(
        find.descendant(
          of: find.byType(FastLottie),
          matching: find.byType(RepaintBoundary),
        ),
        findsNothing,
      );

      await tester.pumpWidget(buildTree(false));
      expect(tester.renderObject(leafFinder), same(ro));
      expect(ro.isRepaintBoundary, isFalse);
      await tester.pumpWidget(const SizedBox.shrink());
    },
  );

  testWidgets(
    'non-zero offset painting matches shifted FastLottiePlayer.draw for both raster and vector',
    (tester) async {
      final comp = FastLottieComposition.fromJson(fixture('features'));
      final cache = FastLottieRasterCache(
        workerCount: 1,
        maximumDiskBytes: 0,
        framesPerStrip: 2,
      );
      addTearDown(cache.dispose);

      // Verify direct draw parity when destination.topLeft shifts (scroll-like).
      Future<List<int>> snapshot(
        FastLottiePlayer player,
        Rect dest,
        BoxFit fit,
      ) async {
        final rec = ui.PictureRecorder();
        final canvas = Canvas(rec);
        player.draw(canvas, dest, 0.3, fit: fit, alignment: Alignment.center);
        final pic = rec.endRecording();
        final img = await pic.toImage(128, 128);
        pic.dispose();
        final bd = await img.toByteData(format: ui.ImageByteFormat.rawRgba);
        img.dispose();
        return bd!.buffer.asUint8List();
      }

      // 1. Vector path with BoxFit.cover at two different offsets.
      final vecPlayer = FastLottiePlayer(comp, cache: FastLottieCache.none);
      addTearDown(vecPlayer.dispose);
      final vec1 = await tester.runAsync(
        () => snapshot(
          vecPlayer,
          const Rect.fromLTWH(0, 0, 64, 48),
          BoxFit.cover,
        ),
      );
      final vec2 = await tester.runAsync(
        () => snapshot(
          vecPlayer,
          const Rect.fromLTWH(19, 27, 64, 48),
          BoxFit.cover,
        ),
      );
      // Shifted crop region in vec2[27..75, 19..83] must match vec1[0..48, 0..64].
      for (var y = 0; y < 48; y++) {
        for (var x = 0; x < 64; x++) {
          final i1 = (y * 128 + x) * 4;
          final i2 = ((y + 27) * 128 + (x + 19)) * 4;
          expect(vec2![i2], vec1![i1]);
          expect(vec2[i2 + 1], vec1[i1 + 1]);
          expect(vec2[i2 + 2], vec1[i1 + 2]);
          expect(vec2[i2 + 3], vec1[i1 + 3]);
        }
      }

      // 2. Raster pipeline path at non-zero offset inside Padding widget.
      final boundaryKey = GlobalKey();
      await tester.pumpWidget(
        _host(
          RepaintBoundary(
            key: boundaryKey,
            child: SizedBox(
              width: 128,
              height: 128,
              child: Align(
                alignment: Alignment.topLeft,
                child: Padding(
                  padding: const EdgeInsets.only(left: 19, top: 27),
                  child: FastLottie(
                    composition: comp,
                    controller: const AlwaysStoppedAnimation<double>(0.3),
                    width: 64,
                    height: 48,
                    fit: BoxFit.cover,
                    rasterCache: cache,
                  ),
                ),
              ),
            ),
          ),
        ),
      );
      await drain(tester, cache);
      await tester.pump();

      final ro =
          boundaryKey.currentContext!.findRenderObject()!
              as RenderRepaintBoundary;
      final widgetBytes = await tester.runAsync(() async {
        final img = await ro.toImage();
        final bd = await img.toByteData(format: ui.ImageByteFormat.rawRgba);
        img.dispose();
        return bd!.buffer.asUint8List();
      });

      // Verify nothing leaked outside [19..83) x [27..75) and pixels were drawn inside.
      var insideNonZero = 0;
      for (var y = 0; y < 128; y++) {
        for (var x = 0; x < 128; x++) {
          final a = widgetBytes![(y * 128 + x) * 4 + 3];
          final inside = x >= 19 && x < 83 && y >= 27 && y < 75;
          if (!inside) {
            expect(a, 0, reason: 'Pixel leaked outside offset rect at ($x,$y)');
          } else if (a > 0) {
            insideNonZero++;
          }
        }
      }
      expect(insideNonZero, greaterThan(100));
      await tester.pumpWidget(const SizedBox.shrink());
    },
  );
}
