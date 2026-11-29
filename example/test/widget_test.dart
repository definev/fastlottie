import 'package:fastlottie/fastlottie.dart';
import 'package:fastlottie_example/main.dart';
import 'package:fastlottie_example/models/sample_catalog.dart';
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

      await tester.ensureVisible(find.text('Tier C · Direct Vector'));
      await tester.tap(find.text('Tier C · Direct Vector'));
      await tester.pump(const Duration(milliseconds: 50));
      expect(find.textContaining('Vector PictureCache'), findsOneWidget);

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
}
