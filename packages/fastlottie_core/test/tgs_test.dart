import 'package:archive/archive.dart';
import 'package:fastlottie_core/fastlottie_core.dart';
import 'package:test/test.dart';

import '../../../test/fixture_support.dart' show bytes, fixture;

void main() {
  test(
    'gzip is detected by magic, verified, and bounded before JSON parsing',
    () {
      final raw = bytes(fixture('icon'));
      final compressed = const GZipEncoder().encode(raw);
      expect(decodeLottieBytes(compressed), raw);
      final scene = LottieScene.fromBytes(compressed);
      addTearDown(scene.dispose);
      expect((scene.width, scene.height), (256, 256));
      expect(
        () => decodeLottieBytes(compressed, maximumBytes: raw.length - 1),
        throwsException,
      );
      expect(
        () => decodeLottieBytes(raw, maximumBytes: raw.length - 1),
        throwsFormatException,
      );
      final corrupt = compressed.toList();
      corrupt[corrupt.length - 8] ^=
          1; // Damage gzip CRC, leaving its JSON intact.
      expect(() => decodeLottieBytes(corrupt), throwsException);
      expect(
        () => decodeLottieBytes(compressed.sublist(0, 10)),
        throwsException,
      );
      expect(
        () => decodeLottieBytes(compressed.sublist(0, compressed.length - 5)),
        throwsException,
      );
    },
  );
  test('multi-member RFC 1952 gzip payloads fail fast on native', () {
    final raw = bytes(fixture('icon'));
    final split = raw.length ~/ 2;
    final multiMember = <int>[
      ...const GZipEncoder().encode(raw.sublist(0, split)),
      ...const GZipEncoder().encode(raw.sublist(split)),
    ];
    expect(() => decodeLottieBytes(multiMember), throwsFormatException);
  });
  test('background compilation preserves unsupported-op JSON paths', () async {
    final raw = fixture('icon');
    raw['layers'][0]['shapes'].add({'ty': 'zz'});
    await expectLater(
      LottieScene.fromBytesAsync(bytes(raw)),
      throwsA(
        isA<UnsupportedLottieException>().having(
          (e) => e.jsonPath,
          'path',
          contains('.ty'),
        ),
      ),
    );
  });
}
