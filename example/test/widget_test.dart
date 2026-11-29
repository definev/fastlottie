import 'dart:async';

import 'package:fastlottie/fastlottie.dart';
import 'package:fastlottie_example/main.dart';
import 'package:fastlottie_example/models/sample_catalog.dart';
import 'package:fastlottie_example/tabs/render_tiers_tab.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';

Future<void> _pumpUntilFound(WidgetTester tester, Finder finder) async {
  for (var i = 0; i < 80; i++) {
    if (finder.evaluate().isNotEmpty) return;
    await tester.runAsync(
      () => Future<void>.delayed(const Duration(milliseconds: 25)),
    );
    await tester.pump(const Duration(milliseconds: 25));
  }
}

void main() {
  test('all 230 bundled example assets decode and compile cleanly', () async {
    TestWidgetsFlutterBinding.ensureInitialized();
    expect(sampleAnimations, hasLength(230));
    for (final sample in sampleAnimations) {
      final comp = await FastLottieComposition.loadAsset(sample.assetPath);
      expect(comp.width, greaterThan(0), reason: sample.assetPath);
      expect(comp.height, greaterThan(0), reason: sample.assetPath);
    }
  });

  testWidgets(
    'showcase tabs, credits, pipeline modes, and error diagnostics work cleanly',
    (tester) async {
      await tester.pumpWidget(const FastLottieExampleApp());
      await _pumpUntilFound(tester, find.text('Grinning Face'));

      // Tab 1: Sticker & UI Grid renders controls, filters, and author credits.
      expect(find.text('Showing 230 of 230 bundled assets.'), findsOneWidget);
      expect(find.text('Credits'), findsOneWidget);

      await tester.tap(find.text('Poster'));
      await tester.pump(const Duration(milliseconds: 50));
      await tester.tap(find.text('0.5×'));
      await tester.pump(const Duration(milliseconds: 50));
      await tester.tap(find.text('Clear Cache'));
      await tester.pump(const Duration(milliseconds: 50));

      // Open Author Credits sheet and check upstream authors & licenses.
      await tester.tap(find.text('Credits'));
      for (var i = 0; i < 8; i++) {
        await tester.pump(const Duration(milliseconds: 50));
      }
      expect(find.text('Asset Credits & Open-Source Licenses'), findsOneWidget);
      expect(find.textContaining('Google LLC'), findsOneWidget);
      expect(find.textContaining('useAnimations'), findsWidgets);
      expect(find.textContaining('Airbnb'), findsOneWidget);
      await tester.tap(find.text('Close'));
      for (var i = 0; i < 8; i++) {
        await tester.pump(const Duration(milliseconds: 50));
      }

      // Tab 2: Render Tiers, Frame Scrubber, and UnsupportedLottieException demo.
      await tester.tap(
        find.descendant(
          of: find.byType(NavigationBar),
          matching: find.text('Render Tiers'),
        ),
      );
      await _pumpUntilFound(tester, find.text('Play Once'));
      expect(find.text('Tier B · Shared Raster'), findsOneWidget);
      expect(find.text('Active: Tier B · Shared Raster'), findsOneWidget);

      // Toggling useFrameRate off bypasses Tier B raster cache and must report
      // the actual uncached vector renderer.
      await tester.ensureVisible(find.text('Quantize FPS (useFrameRate)'));
      await tester.tap(find.text('Quantize FPS (useFrameRate)'));
      await tester.pump(const Duration(milliseconds: 50));
      expect(
        find.text('Active: Tier C · Uncached Vector (subframe)'),
        findsOneWidget,
      );
      expect(
        find.textContaining('bypassing Tier B raster cache'),
        findsOneWidget,
      );
      await tester.tap(find.text('Quantize FPS (useFrameRate)'));
      await tester.pump(const Duration(milliseconds: 50));
      expect(find.text('Active: Tier B · Shared Raster'), findsOneWidget);

      await tester.ensureVisible(find.text('Tier C · Direct Vector'));
      await tester.tap(find.text('Tier C · Direct Vector'));
      await tester.pump(const Duration(milliseconds: 50));
      expect(find.text('Active: Tier C · Direct Vector'), findsOneWidget);
      expect(find.textContaining('Vector PictureCache'), findsOneWidget);

      // Switch to Tier A and verify prepared frames + subframe fallback label.
      await tester.ensureVisible(find.text('Tier A · Prepared View'));
      await tester.tap(find.text('Tier A · Prepared View'));
      await _pumpUntilFound(tester, find.text('Active: Tier A · Prepared View'));
      expect(find.textContaining('Prepared:'), findsOneWidget);
      await tester.ensureVisible(find.text('Quantize FPS (useFrameRate)'));
      await tester.tap(find.text('Quantize FPS (useFrameRate)'));
      await tester.pump(const Duration(milliseconds: 50));
      expect(
        find.text('Active: Tier C · Uncached Vector (subframe)'),
        findsOneWidget,
      );
      expect(
        find.textContaining('bypassing Tier A prepared frames'),
        findsOneWidget,
      );
      await tester.tap(find.text('Quantize FPS (useFrameRate)'));
      await tester.pump(const Duration(milliseconds: 50));
      expect(find.text('Active: Tier A · Prepared View'), findsOneWidget);

      await tester.ensureVisible(find.text('Test Unsupported Feature'));
      await tester.pump();
      await tester.tap(find.text('Test Unsupported Feature'));
      await _pumpUntilFound(
        tester,
        find.textContaining(r'$.layers[0].shapes[1].ty'),
      );
      await tester.ensureVisible(find.text('Recover & Retry'));
      await tester.pump();
      expect(find.textContaining(r'$.layers[0].shapes[1].ty'), findsOneWidget);
      await tester.tap(find.text('Recover & Retry'));
      for (var i = 0; i < 8; i++) {
        await tester.runAsync(
          () => Future<void>.delayed(const Duration(milliseconds: 25)),
        );
        await tester.pump(const Duration(milliseconds: 25));
      }
      expect(find.text('Recover & Retry'), findsNothing);

      // Tab 3: Playback Scope lifecycle feed.
      await tester.tap(
        find.descendant(
          of: find.byType(NavigationBar),
          matching: find.text('Playback Scope'),
        ),
      );
      await _pumpUntilFound(tester, find.text('#1 · Grinning Face'));
      expect(find.text('All Hidden'), findsOneWidget);
      await tester.tap(find.text('All Hidden'));
      await tester.pump(const Duration(milliseconds: 50));
      expect(find.text('Hidden: 36'), findsOneWidget);

      // Dispose cleanly so workers and repeating timers tear down cleanly.
      await tester.pumpWidget(const SizedBox.shrink());
      await tester.pump();
    },
  );

  testWidgets(
    'RenderTiersTab ignores stale sample when switching to Tier A mid-load',
    (tester) async {
      final sample0 = workbenchSamples[0];
      final sample1 = workbenchSamples[1];
      late final FastLottieComposition comp0;
      late final FastLottieComposition comp1;
      await tester.runAsync(() async {
        comp0 = await FastLottieComposition.loadAsset(sample0.assetPath);
        comp1 = await FastLottieComposition.loadAsset(sample1.assetPath);
      });

      final sample1Gate = Completer<FastLottieComposition>();
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: RenderTiersTab(
              compositionLoader: (path) {
                if (path == sample0.assetPath) {
                  return Future<FastLottieComposition>.value(comp0);
                }
                if (path == sample1.assetPath) {
                  return sample1Gate.future;
                }
                return FastLottieComposition.loadAsset(path);
              },
            ),
          ),
        ),
      );
      await _pumpUntilFound(tester, find.text('Active: Tier B · Shared Raster'));

      // Switch to sample1 (held open on sample1Gate), then immediately choose
      // Tier A while sample1 is still loading.
      await tester.tap(find.text(sample1.title));
      await tester.pump();
      expect(find.byType(FastLottieView), findsNothing);

      await tester.ensureVisible(find.text('Tier A · Prepared View'));
      await tester.tap(find.text('Tier A · Prepared View'));
      await tester.pump();

      // Must not start preparing stale sample0 while sample1 is loading.
      expect(find.byType(FastLottieView), findsNothing);
      expect(find.text('Preparing full-loop GPU frames...'), findsNothing);

      // Complete sample1 load and verify Tier A prepares and displays sample1.
      sample1Gate.complete(comp1);
      await _pumpUntilFound(tester, find.text('Active: Tier A · Prepared View'));
      final view = tester.widget<FastLottieView>(find.byType(FastLottieView));
      expect(identical(view.player.composition, comp1), isTrue);

      await tester.pumpWidget(const SizedBox.shrink());
      await tester.pump();
    },
  );
}
