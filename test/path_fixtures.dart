import 'fixture_support.dart';

Map<String, dynamic> constant(dynamic value) => {'a': 0, 'k': value};
Map<String, dynamic> animated(dynamic a, dynamic b) => {
  'a': 1,
  'k': [
    {
      't': 0,
      's': a is List ? a : [a],
      'i': {
        'x': [1],
        'y': [1],
      },
      'o': {
        'x': [0],
        'y': [0],
      },
    },
    {
      't': 59,
      's': b is List ? b : [b],
    },
  ],
};
Map<String, dynamic> line(double y, {double length = 180}) => {
  'ty': 'sh',
  'ks': constant({
    'v': [
      [30, y],
      [30 + length, y],
    ],
    'i': [
      [0, 0],
      [0, 0],
    ],
    'o': [
      [0, 0],
      [0, 0],
    ],
    'c': false,
  }),
};
Map<String, dynamic> stroke({bool gradient = false}) => {
  'ty': gradient ? 'gs' : 'st',
  'c': constant([.1, .6, .9]),
  'o': constant(100),
  'w': constant(7),
  'lc': 2,
  'lj': 2,
  if (gradient) ...{
    'g': {
      'p': 2,
      'k': constant([0, 1, 0, 0, 1, 0, 0, 1]),
    },
    's': constant([20, 60]),
    'e': constant([230, 160]),
    't': 1,
  },
};
Map<String, dynamic> trim(
  dynamic start,
  dynamic end,
  dynamic offset, {
  int mode = 1,
}) => {'ty': 'tm', 's': start, 'e': end, 'o': offset, 'm': mode};
Map<String, dynamic> scene(List<Map<String, dynamic>> shapes) {
  final json = fixture('static');
  json['layers'][0]['shapes'] = shapes;
  return json;
}

Map<String, dynamic> rectangle(double x, double y, double w, double h) => {
  'ty': 'rc',
  'p': constant([x, y]),
  's': constant([w, h]),
  'r': constant(0),
};
Map<String, dynamic> fill(List<double> color) => {
  'ty': 'fl',
  'c': constant(color),
  'o': constant(100),
  'r': 1,
};

Map<String, dynamic> matteScene(int type) {
  final json = scene([
    rectangle(128, 128, 180, 160),
    fill([.1, .7, .9]),
  ]);
  final target = json['layers'][0] as Map<String, dynamic>;
  target['tt'] = type;
  target['ind'] = 2;
  final source = fixture('static')['layers'][0] as Map<String, dynamic>;
  source['ind'] = 1;
  source['td'] = 1;
  source['shapes'] = [
    rectangle(100, 128, 100, 210),
    fill([1, 1, 1]),
  ];
  json['layers'] = [source, target];
  return json;
}
