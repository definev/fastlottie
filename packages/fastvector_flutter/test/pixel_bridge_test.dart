import 'dart:ui' as ui;

import 'package:fastvector/fastvector.dart';
import 'package:fastvector_flutter/fastvector_flutter.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  test(
    'Flutter image bridge preserves premultiplied BGRA and padding',
    () async {
      final surface = PixelBufferSurface(1, 2, rowStride: 2);
      addTearDown(surface.dispose);
      surface.buffer.typedList.setAll(0, [
        0x80332211,
        0xffffffff,
        0xff162738,
        0xffffffff,
      ]);
      final image = await FlutterPixelBridge.toImage(surface);
      addTearDown(image.dispose);

      final rgba = await image.toByteData(format: ui.ImageByteFormat.rawRgba);
      expect(rgba!.buffer.asUint8List(), [
        0x33,
        0x22,
        0x11,
        0x80,
        0x16,
        0x27,
        0x38,
        0xff,
      ]);
      final decoded = await FlutterPixelBridge.fromImage(image);
      addTearDown(decoded.dispose);
      expect(decoded.buffer.typedList, [0x80332211, 0xff162738]);
    },
  );
}
