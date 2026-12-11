import 'path_fixtures.dart';

Map<String, dynamic> polyStarShape({
  required int sy,
  dynamic pt,
  dynamic p,
  dynamic r,
  dynamic or,
  dynamic os,
  dynamic ir,
  dynamic isR,
  int d = 1,
}) => {
  'ty': 'sr',
  'sy': sy,
  'd': d,
  'pt': pt ?? constant(5),
  'p': p ?? constant([0, 0]),
  'r': r ?? constant(0),
  'or': or ?? constant(100),
  'os': os ?? constant(0),
  if (sy == 1) 'ir': ir ?? constant(50),
  if (sy == 1) 'is': isR ?? constant(0),
};

Map<String, dynamic> starScene({
  required Map<String, dynamic> star,
  Map<String, dynamic>? paint,
  List<double> position = const [128, 128],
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
        'p': constant([position[0], position[1], 0]),
        'a': constant([0, 0, 0]),
        's': constant([100, 100, 100]),
      },
      'shapes': [
        {
          'ty': 'gr',
          'it': [
            star,
            paint ?? fill([1, 0.5, 0]),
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
