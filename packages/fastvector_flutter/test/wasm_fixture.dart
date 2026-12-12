import 'dart:js_interop';
import 'dart:typed_data';

import 'package:fastvector_flutter/fastvector_flutter.dart';
import 'package:flutter_test/flutter_test.dart';

@JS('fetch')
external JSPromise<_Response> _fetch(JSString url);

extension type _Response(JSObject _) implements JSObject {
  external bool get ok;
  external JSPromise<JSArrayBuffer> arrayBuffer();
}

Future<ByteData> loadTestWasm() async {
  // The Chrome test runner serves package files directly from lib/.
  final path = bundledFastVectorWasmAsset.replaceFirst('/lib/', '/');
  final response = await _fetch('/$path'.toJS).toDart;
  expect(response.ok, isTrue);
  return (await response.arrayBuffer().toDart).toDart.asByteData();
}
