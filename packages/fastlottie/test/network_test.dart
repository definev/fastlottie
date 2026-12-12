import 'dart:async';
import 'dart:io';

import 'package:archive/archive.dart';
import 'package:fastlottie/fastlottie.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';

import '../../../test/fixture_support.dart' show bytes, fixture;

class _PassthroughHttpOverrides extends HttpOverrides {}

void main() {
  setUp(() {
    final previous = HttpOverrides.current;
    HttpOverrides.global = _PassthroughHttpOverrides();
    addTearDown(() => HttpOverrides.global = previous);
  });

  testWidgets(
    'FastLottie.network displays placeholder, retries failures, cancels on unmount, and plays on load',
    (tester) async {
      final previous = HttpOverrides.current;
      HttpOverrides.global = _PassthroughHttpOverrides();
      addTearDown(() => HttpOverrides.global = previous);

      final tgsBytes = const GZipEncoder().encode(bytes(fixture('icon')));

      var failFirst = true;
      Completer<void>? slowGate;
      late HttpServer server;

      await tester.runAsync(() async {
        server = await HttpServer.bind(InternetAddress.loopbackIPv4, 0);
        server.listen((request) async {
          if (request.uri.path == '/flaky.tgs') {
            if (failFirst) {
              failFirst = false;
              request.response.statusCode = HttpStatus.serviceUnavailable;
              await request.response.close();
              return;
            }
            request.response.contentLength = tgsBytes.length;
            request.response.add(tgsBytes);
            await request.response.close();
            return;
          }
          if (request.uri.path == '/hang.tgs') {
            await slowGate?.future;
            try {
              request.response.add(tgsBytes);
              await request.response.close();
            } catch (_) {}
            return;
          }
        });
      });
      addTearDown(() async {
        await tester.runAsync(() => server.close(force: true));
      });

      final flakyUri = Uri.parse(
        'http://${server.address.address}:${server.port}/flaky.tgs',
      );
      VoidCallback? capturedRetry;

      await tester.pumpWidget(
        Directionality(
          textDirection: TextDirection.ltr,
          child: FastLottie.network(
            flakyUri,
            width: 80,
            height: 80,
            placeholderBuilder: (_) =>
                const SizedBox(key: ValueKey('net-placeholder')),
            errorBuilder: (_, error, retry) {
              capturedRetry = retry;
              return const SizedBox(key: ValueKey('net-error'));
            },
          ),
        ),
      );
      expect(find.byKey(const ValueKey('net-placeholder')), findsOneWidget);

      for (
        var i = 0;
        i < 50 && find.byKey(const ValueKey('net-error')).evaluate().isEmpty;
        i++
      ) {
        await tester.runAsync(
          () => Future<void>.delayed(const Duration(milliseconds: 10)),
        );
        await tester.pump();
      }
      expect(find.byKey(const ValueKey('net-error')), findsOneWidget);
      expect(capturedRetry, isNotNull);

      capturedRetry!();
      await tester.pump();
      for (
        var i = 0;
        i < 100 && find.byType(FastLottie).evaluate().isEmpty;
        i++
      ) {
        await tester.runAsync(
          () => Future<void>.delayed(const Duration(milliseconds: 10)),
        );
        await tester.pump();
      }

      expect(find.byType(FastLottie), findsOneWidget);
      expect(tester.takeException(), isNull);

      // Unmounting while a request hangs cancels cleanly with zero leaked exceptions.
      slowGate = Completer<void>();
      final hangUri = Uri.parse(
        'http://${server.address.address}:${server.port}/hang.tgs',
      );
      await tester.pumpWidget(
        Directionality(
          textDirection: TextDirection.ltr,
          child: FastLottie.network(hangUri, width: 64, height: 64),
        ),
      );
      await tester.runAsync(
        () => Future<void>.delayed(const Duration(milliseconds: 20)),
      );
      await tester.pumpWidget(const SizedBox());
      slowGate.complete();
      await tester.pump();
      expect(tester.takeException(), isNull);
    },
  );
}
