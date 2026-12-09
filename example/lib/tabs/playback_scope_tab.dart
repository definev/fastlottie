import 'dart:async';
import 'dart:math' as math;

import 'package:fastlottie/fastlottie.dart';
import 'package:material_ui/material_ui.dart';

import '../models/sample_catalog.dart';

enum _ScopeOverride {
  auto('Auto Viewport'),
  active('All Active'),
  prewarm('All Prewarm'),
  hidden('All Hidden');

  const _ScopeOverride(this.label);
  final String label;
}

/// Demonstrates owner-driven visibility lifecycle using `FastLottiePlaybackScope`
/// (`active`, `prewarm`, `hidden`) over pre-compiled shared compositions.
class PlaybackScopeTab extends StatefulWidget {
  const PlaybackScopeTab({super.key});

  @override
  State<PlaybackScopeTab> createState() => _PlaybackScopeTabState();
}

class _PlaybackScopeTabState extends State<PlaybackScopeTab> {
  static const _itemExtent = 86.0;
  static const _feedLength = 36;

  static final List<SampleAnimation> _feedSeeds = [
    for (final id in const [
      'emoji_1f600',
      'emoji_1f680',
      'emoji_1f389',
      'emoji_1f525',
      'emoji_1f98a',
      'emoji_1f496',
      'ua_heart',
      'ua_notification',
      'ua_download',
      'ua_loading2',
      'airbnb_android_wave',
      'fastlottie_features',
    ])
      sampleAnimations.firstWhere((s) => s.id == id),
  ];

  final ScrollController _scrollController = ScrollController();
  late final FastLottieRasterCache _cache = FastLottieRasterCache(
    maximumBytes: 12 * 1024 * 1024,
  );
  final Map<String, FastLottieComposition> _compositions = {};
  bool _loading = true;
  bool _disposed = false;
  _ScopeOverride _override = _ScopeOverride.auto;

  @override
  void initState() {
    super.initState();
    _scrollController.addListener(_onScrollChanged);
    unawaited(_preloadCompositions());
  }

  Future<void> _preloadCompositions() async {
    final loaded = await Future.wait([
      for (final sample in _feedSeeds)
        FastLottieComposition.loadAsset(sample.assetPath)
            .then((comp) => MapEntry(sample.id, comp)),
    ]);
    if (!mounted || _disposed) return;
    setState(() {
      _compositions.addEntries(loaded);
      _loading = false;
    });
  }

  void _onScrollChanged() {
    if (_override == _ScopeOverride.auto && mounted) {
      setState(() {});
    }
  }

  @override
  void dispose() {
    _disposed = true;
    _scrollController.removeListener(_onScrollChanged);
    _scrollController.dispose();
    _cache.dispose();
    super.dispose();
  }

  FastLottiePlayback _policyForIndex(int index) {
    switch (_override) {
      case _ScopeOverride.active:
        return FastLottiePlayback.active;
      case _ScopeOverride.prewarm:
        return FastLottiePlayback.prewarm;
      case _ScopeOverride.hidden:
        return FastLottiePlayback.hidden;
      case _ScopeOverride.auto:
        if (!_scrollController.hasClients ||
            !_scrollController.position.hasViewportDimension) {
          return index < 8
              ? FastLottiePlayback.active
              : index < 14
              ? FastLottiePlayback.prewarm
              : FastLottiePlayback.hidden;
        }
        final offset = _scrollController.offset;
        final viewport = _scrollController.position.viewportDimension;
        final itemTop = index * _itemExtent;
        final itemBottom = itemTop + _itemExtent;
        final activeTop = math.max(0.0, offset - _itemExtent * 0.5);
        final activeBottom = offset + viewport + _itemExtent * 0.5;
        if (itemBottom >= activeTop && itemTop <= activeBottom) {
          return FastLottiePlayback.active;
        }
        final prewarmTop = math.max(0.0, offset - _itemExtent * 4);
        final prewarmBottom = offset + viewport + _itemExtent * 4;
        if (itemBottom >= prewarmTop && itemTop <= prewarmBottom) {
          return FastLottiePlayback.prewarm;
        }
        return FastLottiePlayback.hidden;
    }
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    var activeCount = 0;
    var prewarmCount = 0;
    var hiddenCount = 0;
    for (var i = 0; i < _feedLength; i++) {
      switch (_policyForIndex(i)) {
        case FastLottiePlayback.active:
          activeCount++;
        case FastLottiePlayback.prewarm:
          prewarmCount++;
        case FastLottiePlayback.hidden:
          hiddenCount++;
      }
    }

    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(16, 12, 16, 8),
          child: Card(
            elevation: 0,
            color: theme.colorScheme.surfaceContainerHighest.withValues(
              alpha: 0.6,
            ),
            child: Padding(
              padding: const EdgeInsets.all(12),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  SingleChildScrollView(
                    scrollDirection: Axis.horizontal,
                    child: SegmentedButton<_ScopeOverride>(
                      showSelectedIcon: false,
                      segments: [
                        for (final mode in _ScopeOverride.values)
                          ButtonSegment(value: mode, label: Text(mode.label)),
                      ],
                      selected: {_override},
                      onSelectionChanged: (values) {
                        setState(() => _override = values.first);
                      },
                    ),
                  ),
                  const SizedBox(height: 8),
                  Wrap(
                    spacing: 12,
                    runSpacing: 6,
                    children: [
                      Text(
                        'Active: $activeCount',
                        style: theme.textTheme.labelMedium,
                      ),
                      Text(
                        'Prewarm: $prewarmCount',
                        style: theme.textTheme.labelMedium,
                      ),
                      Text(
                        'Hidden: $hiddenCount',
                        style: theme.textTheme.labelMedium,
                      ),
                      Text(
                        'Cache entries: ${_cache.entries}',
                        style: theme.textTheme.labelMedium,
                      ),
                      Text(
                        'GPU: ${formatBytes(_cache.gpuBytes)}',
                        style: theme.textTheme.labelMedium,
                      ),
                      Text(
                        'RAM: ${formatBytes(_cache.compressedRamBytes)}',
                        style: theme.textTheme.labelMedium,
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),
        ),
        Expanded(
          child: _loading
              ? const Center(child: CircularProgressIndicator())
              : ListView.builder(
                  controller: _scrollController,
                  itemExtent: _itemExtent,
                  itemCount: _feedLength,
                  padding: const EdgeInsets.symmetric(
                    horizontal: 16,
                    vertical: 4,
                  ),
                  itemBuilder: (context, index) {
                    final seed = _feedSeeds[index % _feedSeeds.length];
                    final comp = _compositions[seed.id]!;
                    final policy = _policyForIndex(index);
                    final badgeColor = switch (policy) {
                      FastLottiePlayback.active =>
                        theme.colorScheme.primaryContainer,
                      FastLottiePlayback.prewarm =>
                        theme.colorScheme.tertiaryContainer,
                      FastLottiePlayback.hidden =>
                        theme.colorScheme.surfaceContainerHighest,
                    };

                    return FastLottiePlaybackScope(
                      playback: policy,
                      child: Card(
                        margin: const EdgeInsets.symmetric(vertical: 4),
                        child: Padding(
                          padding: const EdgeInsets.symmetric(horizontal: 12),
                          child: Row(
                            children: [
                              Container(
                                width: 58,
                                height: 58,
                                decoration: BoxDecoration(
                                  color: seed.isMonochromeDarkInk
                                      ? const Color(0xFFF4F6FA)
                                      : theme.colorScheme.surfaceContainerLow,
                                  borderRadius: BorderRadius.circular(10),
                                ),
                                alignment: Alignment.center,
                                child: FastLottie(
                                  composition: comp,
                                  width: 48,
                                  height: 48,
                                  mode: FastLottieRenderMode.raster(
                                    cache: _cache,
                                  ),
                                  semanticLabel: '${seed.title} item $index',
                                ),
                              ),
                              const SizedBox(width: 12),
                              Expanded(
                                child: Column(
                                  mainAxisAlignment: MainAxisAlignment.center,
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text(
                                      '#${index + 1} · ${seed.title}',
                                      style: theme.textTheme.titleSmall,
                                    ),
                                    Text(
                                      '${seed.source.shortAuthor} (${seed.source.license}) · shared composition',
                                      maxLines: 1,
                                      overflow: TextOverflow.ellipsis,
                                      style: theme.textTheme.bodySmall
                                          ?.copyWith(
                                            color: theme
                                                .colorScheme
                                                .onSurfaceVariant,
                                          ),
                                    ),
                                  ],
                                ),
                              ),
                              Container(
                                padding: const EdgeInsets.symmetric(
                                  horizontal: 10,
                                  vertical: 4,
                                ),
                                decoration: BoxDecoration(
                                  color: badgeColor,
                                  borderRadius: BorderRadius.circular(999),
                                ),
                                child: Text(
                                  policy.name.toUpperCase(),
                                  style: theme.textTheme.labelSmall?.copyWith(
                                    fontWeight: FontWeight.w700,
                                  ),
                                ),
                              ),
                            ],
                          ),
                        ),
                      ),
                    );
                  },
                ),
        ),
      ],
    );
  }
}
