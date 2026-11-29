import 'package:fastlottie/fastlottie.dart';
import 'package:material_ui/material_ui.dart';

import '../models/sample_catalog.dart';

enum _GridCategoryFilter {
  all('All'),
  tgs('Noto Emoji .tgs'),
  ui('useAnimations .json'),
  showcase('Showcase & Stress');

  const _GridCategoryFilter(this.label);
  final String label;
}

/// Demonstrates composition & texture deduplication, LoD overrides, and cache
/// controls across 230 real `.tgs` and `.json` assets.
class StickerGridTab extends StatefulWidget {
  const StickerGridTab({super.key});

  @override
  State<StickerGridTab> createState() => _StickerGridTabState();
}

class _StickerGridTabState extends State<StickerGridTab> {
  late final FastLottieRasterCache _rasterCache = FastLottieRasterCache(
    maximumBytes: 64 * 1024 * 1024,
    maximumCompressedMemoryBytes: 24 * 1024 * 1024,
  );

  _GridCategoryFilter _filter = _GridCategoryFilter.all;
  bool _dedupPackMode = false;
  double _resolutionScale = 1.0;
  double? _maxFrameRate;
  FastLottieRasterMode _rasterMode = FastLottieRasterMode.animation;

  @override
  void dispose() {
    _rasterCache.dispose();
    super.dispose();
  }

  List<SampleAnimation> get _visibleItems {
    if (_dedupPackMode) {
      // Repeat 8 representative items across 24 grid cells so composition and
      // raster cache deduplication apply across shared stickers.
      final seeds = sampleAnimations.take(8).toList(growable: false);
      return List<SampleAnimation>.generate(
        24,
        (index) => seeds[index % seeds.length],
        growable: false,
      );
    }
    return switch (_filter) {
      _GridCategoryFilter.all => sampleAnimations,
      _GridCategoryFilter.tgs =>
        sampleAnimations
            .where((s) => s.category == SampleCategory.tgsStickers)
            .toList(growable: false),
      _GridCategoryFilter.ui =>
        sampleAnimations
            .where((s) => s.category == SampleCategory.uiIcons)
            .toList(growable: false),
      _GridCategoryFilter.showcase =>
        sampleAnimations
            .where((s) => s.category == SampleCategory.showcase)
            .toList(growable: false),
    };
  }

  @override
  Widget build(BuildContext context) {
    final items = _visibleItems;
    final theme = Theme.of(context);

    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(12, 8, 12, 4),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Wrap(
                spacing: 6,
                runSpacing: 6,
                crossAxisAlignment: WrapCrossAlignment.center,
                children: [
                  FilterChip(
                    label: const Text('Dedup Pack (24)'),
                    visualDensity: VisualDensity.compact,
                    selected: _dedupPackMode,
                    onSelected: (selected) {
                      setState(() => _dedupPackMode = selected);
                    },
                  ),
                  if (!_dedupPackMode)
                    for (final filter in _GridCategoryFilter.values)
                      ChoiceChip(
                        label: Text(filter.label),
                        visualDensity: VisualDensity.compact,
                        selected: _filter == filter,
                        onSelected: (_) => setState(() => _filter = filter),
                      ),
                ],
              ),
              const SizedBox(height: 6),
              Wrap(
                spacing: 10,
                runSpacing: 6,
                crossAxisAlignment: WrapCrossAlignment.center,
                children: [
                  _LabeledSegmentedControl<double>(
                    label: 'Scale',
                    selected: _resolutionScale,
                    segments: const [
                      ButtonSegment(value: 0.5, label: Text('0.5×')),
                      ButtonSegment(value: 0.75, label: Text('0.75×')),
                      ButtonSegment(value: 1.0, label: Text('1.0×')),
                    ],
                    onSelected: (value) {
                      setState(() => _resolutionScale = value);
                    },
                  ),
                  _LabeledSegmentedControl<double?>(
                    label: 'Rate',
                    selected: _maxFrameRate,
                    segments: const [
                      ButtonSegment(value: 24.0, label: Text('24 fps')),
                      ButtonSegment(value: 30.0, label: Text('30 fps')),
                      ButtonSegment(value: null, label: Text('Source')),
                    ],
                    onSelected: (value) {
                      setState(() => _maxFrameRate = value);
                    },
                  ),
                  _LabeledSegmentedControl<FastLottieRasterMode>(
                    label: 'Mode',
                    selected: _rasterMode,
                    segments: const [
                      ButtonSegment(
                        value: FastLottieRasterMode.animation,
                        label: Text('Animate'),
                      ),
                      ButtonSegment(
                        value: FastLottieRasterMode.poster,
                        label: Text('Poster'),
                      ),
                    ],
                    onSelected: (value) {
                      setState(() => _rasterMode = value);
                    },
                  ),
                  TextButton.icon(
                    style: TextButton.styleFrom(
                      visualDensity: VisualDensity.compact,
                    ),
                    onPressed: _rasterCache.evictUnpinned,
                    icon: const Icon(
                      Icons.cleaning_services_outlined,
                      size: 16,
                    ),
                    label: const Text('Evict Unpinned'),
                  ),
                  FilledButton.tonalIcon(
                    style: FilledButton.styleFrom(
                      visualDensity: VisualDensity.compact,
                    ),
                    onPressed: _rasterCache.clear,
                    icon: const Icon(Icons.delete_sweep_outlined, size: 16),
                    label: const Text('Clear Cache'),
                  ),
                ],
              ),
              const SizedBox(height: 4),
              Text(
                _dedupPackMode
                    ? '24 tiles backed by 8 compositions (shared GPU images & LZ4 cache).'
                    : 'Showing ${items.length} of ${sampleAnimations.length} bundled assets.',
                style: theme.textTheme.bodySmall?.copyWith(
                  color: theme.colorScheme.onSurfaceVariant,
                ),
              ),
            ],
          ),
        ),
        Expanded(
          child: GridView.builder(
            padding: const EdgeInsets.fromLTRB(12, 4, 12, 16),
            gridDelegate: const SliverGridDelegateWithMaxCrossAxisExtent(
              maxCrossAxisExtent: 150,
              mainAxisSpacing: 4,
              crossAxisSpacing: 4,
              childAspectRatio: 0.80,
            ),
            itemCount: items.length,
            itemBuilder: (context, index) {
              final sample = items[index];
              return _GridTileCard(
                key: ValueKey('${sample.id}_$index'),
                sample: sample,
                rasterCache: _rasterCache,
                resolutionScale: _resolutionScale,
                maximumFrameRate: _maxFrameRate,
                rasterMode: _rasterMode,
              );
            },
          ),
        ),
      ],
    );
  }
}

class _LabeledSegmentedControl<T> extends StatelessWidget {
  const _LabeledSegmentedControl({
    required this.label,
    required this.selected,
    required this.segments,
    required this.onSelected,
  });

  final String label;
  final T selected;
  final List<ButtonSegment<T>> segments;
  final ValueChanged<T> onSelected;

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Text('$label:', style: Theme.of(context).textTheme.labelMedium),
        const SizedBox(width: 6),
        SegmentedButton<T>(
          showSelectedIcon: false,
          style: const ButtonStyle(
            visualDensity: VisualDensity.compact,
            tapTargetSize: MaterialTapTargetSize.shrinkWrap,
          ),
          segments: segments,
          selected: {selected},
          onSelectionChanged: (values) => onSelected(values.first),
        ),
      ],
    );
  }
}

class _GridTileCard extends StatelessWidget {
  const _GridTileCard({
    super.key,
    required this.sample,
    required this.rasterCache,
    required this.resolutionScale,
    required this.maximumFrameRate,
    required this.rasterMode,
  });

  final SampleAnimation sample;
  final FastLottieRasterCache rasterCache;
  final double resolutionScale;
  final double? maximumFrameRate;
  final FastLottieRasterMode rasterMode;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Card(
      clipBehavior: Clip.antiAlias,
      child: Padding(
        padding: const EdgeInsets.all(8),
        child: Column(
          children: [
            Expanded(
              child: Container(
                width: double.infinity,
                decoration: BoxDecoration(
                  color: sample.isMonochromeDarkInk
                      ? const Color(0xFFF4F6FA)
                      : theme.colorScheme.surfaceContainerLow,
                  borderRadius: BorderRadius.circular(10),
                ),
                alignment: Alignment.center,
                child: FastLottie.asset(
                  sample.assetPath,
                  width: 84,
                  height: 84,
                  rasterCache: rasterCache,
                  resolutionScale: resolutionScale,
                  maximumFrameRate: maximumFrameRate,
                  rasterMode: rasterMode,
                  semanticLabel: sample.title,
                ),
              ),
            ),
            const SizedBox(height: 6),
            Text(
              sample.title,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: theme.textTheme.labelMedium?.copyWith(
                fontWeight: FontWeight.w600,
              ),
            ),
            Text(
              '${sample.source.shortAuthor} · ${sample.source.license}',
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: theme.textTheme.labelSmall?.copyWith(
                color: theme.colorScheme.onSurfaceVariant,
                fontSize: 10,
              ),
            ),
          ],
        ),
      ),
    );
  }
}
