@TestOn('browser')
library;

import 'dart:convert';
import 'dart:js_interop';
import 'dart:typed_data';

import 'package:fastvector/fastvector.dart';
import 'package:fastvector/wasm.dart';
import 'package:fastvector_flutter/fastvector_flutter.dart';
import 'package:flutter_test/flutter_test.dart';

@JS('fetch')
external JSPromise<_Response> _fetch(JSString url);

extension type _Response(JSObject _) implements JSObject {
  external bool get ok;
  external JSPromise<JSArrayBuffer> arrayBuffer();
}

void main() {
  final binding = TestWidgetsFlutterBinding.ensureInitialized();
  Future<void> ensureReady() =>
      ensureFastVectorWasmReady(enableOnDartWasm: true);

  test(
    'Wasm initialization coalesces, retries and preserves live buffers',
    () async {
      // The Chrome test runner serves package files directly from lib/.
      final path = bundledFastVectorWasmAsset.replaceFirst('/lib/', '/');
      final response = await _fetch('/$path'.toJS).toDart;
      expect(response.ok, isTrue);
      final wasm = (await response.arrayBuffer().toDart).toDart.asByteData();
      final bytes = Uint8List.sublistView(wasm);
      final first = initializeWasmKernels(Uint8List(0));
      expect(initializeWasmKernels(bytes), same(first));
      await expectLater(first, throwsA(anything));
      expect(isSimdSupported, isFalse);

      final messenger = binding.defaultBinaryMessenger;
      var loads = 0;
      messenger.setMockMessageHandler('flutter/assets', (message) async {
        expect(
          utf8.decode(Uint8List.sublistView(message!)),
          bundledFastVectorWasmAsset,
        );
        loads++;
        return loads == 1 ? null : wasm;
      });
      addTearDown(
        () => messenger.setMockMessageHandler('flutter/assets', null),
      );

      await Future.wait([ensureReady(), ensureReady()]);
      expect(loads, 1);
      expect(isSimdSupported, isFalse);

      await Future.wait([ensureReady(), ensureReady()]);
      expect(loads, 2);
      expect(isSimdSupported, isTrue);

      final buffer = NativePixelBuffer(1);
      addTearDown(buffer.dispose);
      const sentinel = 0x12345678;
      buffer.typedList[0] = sentinel;
      await initializeWasmKernels(bytes);
      await initializeWasmKernels(Uint8List(0));
      await ensureReady();
      expect(buffer.typedList[0], sentinel);
      expect(loads, 2);
    },
    skip:
        const bool.fromEnvironment('dart.tool.dart2wasm') &&
        !const bool.fromEnvironment('FASTLOTTIE_DART2WASM_C_KERNELS'),
  );
}
