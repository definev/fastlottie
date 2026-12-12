import 'path_fixtures.dart';

Map<String, dynamic> maskPathRect(
  double x,
  double y,
  double w,
  double h, {
  bool closed = true,
}) => {
  'c': closed,
  'v': [
    [x, y],
    [x + w, y],
    [x + w, y + h],
    [x, y + h],
  ],
  'i': [
    [0, 0],
    [0, 0],
    [0, 0],
    [0, 0],
  ],
  'o': [
    [0, 0],
    [0, 0],
    [0, 0],
    [0, 0],
  ],
};

Map<String, dynamic> maskObject({
  required Map<String, dynamic> pt,
  String mode = 'a',
  bool inv = false,
  dynamic o,
  dynamic x,
}) => {'inv': inv, 'mode': mode, 'pt': pt, 'o': o ?? constant(100), 'x': ?x};

Map<String, dynamic> solidSceneWithMask({
  required List<Map<String, dynamic>> masks,
  double sw = 256,
  double sh = 256,
  String sc = '#FF0000',
}) => {
  'v': '5.5.2',
  'fr': 60,
  'ip': 0,
  'op': 60,
  'w': 256,
  'h': 256,
  'layers': [
    {
      'ty': 1,
      'sw': sw,
      'sh': sh,
      'sc': sc,
      'ip': 0,
      'op': 60,
      'st': 0,
      'ks': {
        'o': constant(100),
        'r': constant(0),
        'p': constant([0, 0, 0]),
        'a': constant([0, 0, 0]),
        's': constant([100, 100, 100]),
      },
      'hasMask': masks.isNotEmpty,
      'masksProperties': masks,
    },
  ],
};

Map<String, dynamic> shapeSceneWithMask({
  required List<Map<String, dynamic>> masks,
  required Map<String, dynamic> shape,
  required Map<String, dynamic> paint,
}) => {
  'v': '5.5.2',
  'fr': 60,
  'ip': 0,
  'op': 60,
  'w': 256,
  'h': 256,
  'layers': [
    {
      'ty': 4,
      'ip': 0,
      'op': 60,
      'st': 0,
      'ks': {
        'o': constant(100),
        'r': constant(0),
        'p': constant([0, 0, 0]),
        'a': constant([0, 0, 0]),
        's': constant([100, 100, 100]),
      },
      'hasMask': masks.isNotEmpty,
      'masksProperties': masks,
      'shapes': [
        {
          'ty': 'gr',
          'it': [
            shape,
            paint,
            {
              'ty': 'tr',
              'p': constant([0, 0]),
              'a': constant([0, 0]),
              's': constant([100, 100]),
              'r': constant(0),
              'o': constant(100),
            },
          ],
        },
      ],
    },
  ],
};
