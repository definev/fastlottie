import 'package:code_assets/code_assets.dart';
import 'package:hooks/hooks.dart';

import 'c_library.dart';

void main(List<String> args) async {
  await link(args, (input, output) async {
    if (input.config.buildCodeAssets) {
      await cLibrary.link(input: input, output: output);
    }
  });
}
