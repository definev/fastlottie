import 'package:flutter/foundation.dart';
import 'package:flutter_test/flutter_test.dart';

import 'conformance.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  group(
    'Dart and Flutter',
    () => conformanceTests(native: false, flutter: true),
  );
  if (!kIsWeb) group('Native', () => conformanceTests(native: true));
}
