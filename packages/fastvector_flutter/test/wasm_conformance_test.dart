@TestOn('browser')
library;

import 'dart:typed_data';

import 'package:fastvector/fastvector.dart';
import 'package:fastvector/wasm.dart';
import 'package:flutter_test/flutter_test.dart';

import 'conformance.dart';
import 'wasm_fixture.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  setUpAll(() async {
    await initializeWasmKernels(Uint8List.sublistView(await loadTestWasm()));
    expect(isSimdSupported, isTrue);
  });
  group('Wasm', () => conformanceTests(native: true));
}
