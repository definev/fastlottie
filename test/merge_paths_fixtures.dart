import 'path_fixtures.dart';

Map<String, dynamic> rectShape({
  required double x,
  required double y,
  required double w,
  required double h,
}) => {
  'ty': 'rc',
  'p': constant([x, y]),
  's': constant([w, h]),
  'r': constant(0),
};

Map<String, dynamic> circleShape({
  required double x,
  required double y,
  required double r,
}) => {
  'ty': 'el',
  'p': constant([x, y]),
  's': constant([r * 2, r * 2]),
};

Map<String, dynamic> mergeOp(int mode, {bool hidden = false}) => {
  'ty': 'mm',
  'mm': mode,
  'hd': hidden,
};

Map<String, dynamic> mergeScene({
  required List<Map<String, dynamic>> items,
  int width = 256,
  int height = 256,
}) => {
  'v': '5.5.2',
  'fr': 60,
  'ip': 0,
  'op': 60,
  'w': width,
  'h': height,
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
      'shapes': [
        {
          'ty': 'gr',
          'it': [
            ...items,
            fill(const [1, 0, 0]),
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
