import 'dart:convert';
import 'dart:io';

final Directory repositoryRoot = _findRepositoryRoot();

Directory _findRepositoryRoot() {
  var dir = Directory.current.absolute;
  while (!Directory.fromUri(dir.uri.resolve('packages/fastlottie_core/'))
          .existsSync() ||
      !Directory.fromUri(dir.uri.resolve('test/fixtures/')).existsSync()) {
    final parent = dir.parent;
    if (parent.path == dir.path) {
      throw StateError('FastLottie fixtures not found');
    }
    dir = parent;
  }
  return dir;
}

File repositoryFile(String path) =>
    File.fromUri(repositoryRoot.uri.resolve(path));

Map<String, dynamic> fixture(String name) =>
    jsonDecode(repositoryFile('test/fixtures/$name.json').readAsStringSync())
        as Map<String, dynamic>;

List<int> bytes(Map<String, dynamic> json) => utf8.encode(jsonEncode(json));
