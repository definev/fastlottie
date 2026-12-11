import 'dart:ui' as ui;

import 'package:fastvector/fastvector.dart';
import 'package:fastvector_flutter/fastvector_flutter.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  test('vector recording snapshots the paint and path before replay', () async {
    final pictureRecorder = ui.PictureRecorder();
    final target = FlutterVectorCanvas(ui.Canvas(pictureRecorder));
    final commands = VectorCommandRecorder(
      target.paths,
      capabilities: target.capabilities,
    );
    final shape = target.paths.create()
      ..addRect(const Rect2D.fromLTWH(0, 0, 1, 1));
    final paint = VectorPaint()..color = const Color32(0xffff0000);
    commands.drawBezierPath(shape, paint);

    shape.reset();
    paint.color = const Color32(0xff0000ff);
    commands.replay(target);

    final picture = pictureRecorder.endRecording();
    addTearDown(picture.dispose);
    final image = await picture.toImage(1, 1);
    addTearDown(image.dispose);
    final pixels = await image.toByteData(format: ui.ImageByteFormat.rawRgba);
    expect(pixels!.buffer.asUint8List(), [255, 0, 0, 255]);
  });

  test(
    'portable commands preserve a target save and replay on both backends',
    () async {
      final recorder = ui.PictureRecorder();
      final flutter = const FlutterVectorBackend().openCanvas(
        FlutterCanvasSurface(ui.Canvas(recorder)),
      );
      final software = SoftwareVectorBackend(preferNative: false);
      final surface = PixelBufferSurface(3, 1);
      final cpu = software.openCanvas(surface);
      final commands = VectorCommandRecorder.portable();
      addTearDown(software.dispose);
      addTearDown(surface.dispose);
      addTearDown(cpu.dispose);
      addTearDown(flutter.dispose);
      addTearDown(commands.dispose);

      commands.restore(); // An empty source stack must not pop a target save.
      commands.save();
      expect(() => commands.replay(cpu), throwsStateError);
      final path = commands.paths.create()
        ..addRect(const Rect2D.fromLTWH(0, 0, 2, 1));
      commands.clipRect(const Rect2D.fromLTWH(0, 0, 1, 1));
      commands.drawBezierPath(
        path,
        VectorPaint()..color = const Color32(0xffff0000),
      );
      commands.restore();
      for (final target in [cpu, flutter]) {
        target.save();
        target.translate(1, 0);
        commands.replay(target);
        target.restore();
      }
      final picture = recorder.endRecording();
      addTearDown(picture.dispose);
      final image = await picture.toImage(3, 1);
      addTearDown(image.dispose);
      final actual = await FlutterPixelBridge.fromImage(image);
      addTearDown(actual.dispose);
      expect(surface.buffer.typedList, [0, 0xffff0000, 0]);
      expect(actual.buffer.typedList, surface.buffer.typedList);
    },
  );
}
