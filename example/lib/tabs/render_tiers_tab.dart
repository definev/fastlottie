import 'dart:async';
import 'dart:convert';
import 'dart:math' as math;

import 'package:fastlottie/fastlottie.dart';
import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';

import '../models/sample_catalog.dart';

enum RenderTierSelection {
  sharedRaster('Tier B · Shared Raster'),
  directVector('Tier C · Direct Vector'),
  prewarmedView('Tier A · Prepared View');

  const RenderTierSelection(this.label);
  final String label;
}

/// Interactive workbench comparing all three FastLottie rendering tiers, manual
/// frame scrubbing, `useFrameRate` subframe interpolation, and fail-fast error handling.
class RenderTiersTab extends StatefulWidget {
  const RenderTiersTab({
    super.key,
    @visibleForTesting this.compositionLoader,
  });

  /// Optional test hook overriding [FastLottieComposition.loadAsset].
  final Future<FastLottieComposition> Function(String assetPath)?
  compositionLoader;

  @override
  State<RenderTiersTab> createState() => _RenderTiersTabState();
}

class _RenderTiersTabState extends State<RenderTiersTab>
    with SingleTickerProviderStateMixin {
  static final Uint8List _invalidLottieBytes = Uint8List.fromList(
    utf8.encode(
      jsonEncode({
        'v': '5.7.0',
        'fr': 30,
        'ip': 0,
        'op': 30,
        'w': 64,
        'h': 64,
        'layers': [
          {
            'ty': 4,
            'ind': 1,
            'ip': 0,
            'op': 30,
            'st': 0,
            'ks': {},
            'shapes': [
              {
                'ty': 'rc',
                'p': {'a': 0, 'k': [32, 32]},
                's': {'a': 0, 'k': [24, 24]},
                'r': {'a': 0, 'k': 4},
              },
              {'ty': 'zz', 'nm': 'UnsupportedCustomOp'},
            ],
          },
        ],
      }),
    ),
  );

  static final Uint8List _validRecoveryBytes = Uint8List.fromList(
    utf8.encode(
      jsonEncode({
        'v': '5.7.0',
        'fr': 30,
        'ip': 0,
        'op': 60,
        'w': 64,
        'h': 64,
        'layers': [
          {
            'ty': 4,
            'ind': 1,
            'ip': 0,
            'op': 60,
            'st': 0,
            'ks': {
              'r': {
                'a': 1,
                'k': [
                  {
                    't': 0,
                    's': [0],
                  },
                  {
                    't': 60,
                    's': [360],
                  },
                ],
              },
            },
            'shapes': [
              {
                'ty': 'rc',
                'p': {'a': 0, 'k': [0, 0]},
                's': {'a': 0, 'k': [28, 28]},
                'r': {'a': 0, 'k': 6},
              },
              {
                'ty': 'fl',
                'c': {'a': 0, 'k': [0.1, 0.55, 0.95]},
                'o': {'a': 0, 'k': 100},
                'r': 1,
              },
            ],
          },
        ],
      }),
    ),
  );

  late final AnimationController _controller = AnimationController(
    vsync: this,
    duration: const Duration(seconds: 2),
  );
  late final FastLottiePictureCache _pictureCache = FastLottiePictureCache();

  SampleAnimation _selected = workbenchSamples.first;
  SampleAnimation? _loadedSample;
  RenderTierSelection _tier = RenderTierSelection.sharedRaster;
  FastLottieComposition? _composition;
  FastLottiePlayer? _preparedPlayer;
  bool _preparing = false;
  String? _loadError;
  bool _playing = true;
  bool _useFrameRate = true;
  double _speed = 1.0;
  int _loadGeneration = 0;
  int _prepareGeneration = 0;

  bool _showDiagnosticsDemo = false;
  bool _recoveredDiagnostics = false;

  @override
  void initState() {
    super.initState();
    unawaited(_loadSample(_selected));
  }

  @override
  void dispose() {
    _loadGeneration++;
    _prepareGeneration++;
    _preparedPlayer?.dispose();
    _preparedPlayer = null;
    _pictureCache.dispose();
    _controller.dispose();
    super.dispose();
  }

  Duration _scaledDuration(FastLottieComposition composition) {
    final micros = (composition.duration.inMicroseconds / _speed).round();
    return Duration(microseconds: math.max(1000, micros));
  }

  Future<void> _loadSample(SampleAnimation sample) async {
    final loadGen = ++_loadGeneration;
    _prepareGeneration++;
    _preparedPlayer?.dispose();
    _preparedPlayer = null;
    _controller.stop();
    setState(() {
      _selected = sample;
      _loadedSample = null;
      _composition = null;
      _loadError = null;
      _preparing = false;
    });
    try {
      final loader =
          widget.compositionLoader ?? FastLottieComposition.loadAsset;
      final comp = await loader(sample.assetPath);
      if (!mounted || loadGen != _loadGeneration) return;
      _controller.duration = _scaledDuration(comp);
      setState(() {
        _composition = comp;
        _loadedSample = sample;
      });
      _syncControllerPlayback();
      if (_tier == RenderTierSelection.prewarmedView) {
        await _prepareTierA(sample, comp, loadGen);
      }
    } catch (error) {
      if (!mounted || loadGen != _loadGeneration) return;
      setState(() => _loadError = error.toString());
    }
  }

  Future<void> _prepareTierA(
    SampleAnimation sample,
    FastLottieComposition comp,
    int loadGen,
  ) async {
    final prepareGen = ++_prepareGeneration;
    final prev = _preparedPlayer;
    _preparedPlayer = null;
    prev?.dispose();

    final player = FastLottiePlayer(comp);
    setState(() => _preparing = true);
    final dpr = MediaQuery.maybeDevicePixelRatioOf(context) ?? 1.0;
    try {
      await player.prepareRaster(
        width: 240,
        height: 240,
        devicePixelRatio: dpr,
        maximumBytes: 16 * 1024 * 1024,
        fitBudget: true,
      );
      if (!mounted ||
          loadGen != _loadGeneration ||
          prepareGen != _prepareGeneration ||
          _loadedSample?.id != sample.id ||
          !identical(_composition, comp) ||
          _tier != RenderTierSelection.prewarmedView) {
        player.dispose();
        return;
      }
      final stale = _preparedPlayer;
      _preparedPlayer = null;
      stale?.dispose();
      setState(() {
        _preparedPlayer = player;
        _preparing = false;
      });
    } catch (error) {
      player.dispose();
      if (!mounted ||
          loadGen != _loadGeneration ||
          prepareGen != _prepareGeneration) {
        return;
      }
      setState(() {
        _preparing = false;
        _loadError = error.toString();
      });
    }
  }

  void _syncControllerPlayback() {
    final comp = _composition;
    if (comp == null || comp.isStatic) {
      _controller.stop();
      return;
    }
    _controller.duration = _scaledDuration(comp);
    if (_playing) {
      unawaited(_controller.repeat());
    } else {
      _controller.stop();
    }
  }

  void _onTierChanged(RenderTierSelection next) {
    if (next != RenderTierSelection.prewarmedView && _preparing) {
      // Cancel any in-flight Tier A prepare when leaving Tier A.
      _prepareGeneration++;
    }
    setState(() {
      _tier = next;
      if (next != RenderTierSelection.prewarmedView) {
        _preparing = false;
      }
    });
    final comp = _composition;
    final loadedSample = _loadedSample;
    if (next == RenderTierSelection.prewarmedView &&
        comp != null &&
        loadedSample != null &&
        loadedSample.id == _selected.id &&
        _preparedPlayer == null &&
        !_preparing) {
      unawaited(_prepareTierA(loadedSample, comp, _loadGeneration));
    }
  }

  String get _activeRendererLabel {
    if (!_useFrameRate) {
      return 'Active: Tier C · Uncached Vector (subframe)';
    }
    return switch (_tier) {
      RenderTierSelection.sharedRaster => 'Active: Tier B · Shared Raster',
      RenderTierSelection.directVector => 'Active: Tier C · Direct Vector',
      RenderTierSelection.prewarmedView =>
        _preparing || _preparedPlayer == null
            ? 'Active: Tier A · Preparing...'
            : 'Active: Tier A · Prepared View',
    };
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final comp = _composition;

    return SingleChildScrollView(
      padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Wrap(
            spacing: 8,
            runSpacing: 8,
            children: [
              for (final sample in workbenchSamples)
                ChoiceChip(
                  label: Text(sample.title),
                  selected: sample.id == _selected.id,
                  onSelected: (_) => unawaited(_loadSample(sample)),
                ),
            ],
          ),
          const SizedBox(height: 12),
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: SegmentedButton<RenderTierSelection>(
              segments: [
                for (final tier in RenderTierSelection.values)
                  ButtonSegment(value: tier, label: Text(tier.label)),
              ],
              selected: {_tier},
              onSelectionChanged: (set) => _onTierChanged(set.first),
            ),
          ),
          const SizedBox(height: 12),
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                children: [
                  Container(
                    height: 240,
                    width: double.infinity,
                    decoration: BoxDecoration(
                      color: _selected.isMonochromeDarkInk
                          ? const Color(0xFFF4F6FA)
                          : theme.colorScheme.surfaceContainerLow,
                      borderRadius: BorderRadius.circular(14),
                    ),
                    alignment: Alignment.center,
                    child: _buildStage(comp),
                  ),
                  const SizedBox(height: 12),
                  if (comp != null) _buildMetadataRow(theme, comp),
                  const SizedBox(height: 10),
                  if (comp != null) _buildTimelineControls(theme, comp),
                ],
              ),
            ),
          ),
          const SizedBox(height: 12),
          _buildDiagnosticsCard(theme),
        ],
      ),
    );
  }

  Widget _buildStage(FastLottieComposition? comp) {
    if (_loadError != null) {
      return Padding(
        padding: const EdgeInsets.all(16),
        child: Text(_loadError!, style: TextStyle(color: Theme.of(context).colorScheme.error)),
      );
    }
    if (comp == null) {
      return const CircularProgressIndicator();
    }
    return switch (_tier) {
      RenderTierSelection.sharedRaster => FastLottie(
        composition: comp,
        controller: _controller,
        width: 220,
        height: 220,
        usePipeline: true,
        useFrameRate: _useFrameRate,
      ),
      RenderTierSelection.directVector => FastLottie(
        composition: comp,
        controller: _controller,
        width: 220,
        height: 220,
        usePipeline: false,
        useFrameRate: _useFrameRate,
        pictureCache: _pictureCache,
      ),
      RenderTierSelection.prewarmedView =>
        _preparing || _preparedPlayer == null
            ? const Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  CircularProgressIndicator(),
                  SizedBox(height: 8),
                  Text('Preparing full-loop GPU frames...'),
                ],
              )
            : FastLottieView(
                player: _preparedPlayer!,
                progress: _controller,
                width: 220,
                height: 220,
                useFrameRate: _useFrameRate,
              ),
    };
  }

  Widget _buildMetadataRow(ThemeData theme, FastLottieComposition comp) {
    final shortKey = comp.contentKey.length > 10
        ? '${comp.contentKey.substring(0, 10)}…'
        : comp.contentKey;
    final tierExtra = !_useFrameRate
        ? switch (_tier) {
            RenderTierSelection.sharedRaster =>
              'useFrameRate is off — bypassing Tier B raster cache; rendering live subframe vectors on Canvas',
            RenderTierSelection.directVector =>
              'useFrameRate is off — bypassing Vector PictureCache; rendering live subframe vectors on Canvas',
            RenderTierSelection.prewarmedView => _preparedPlayer == null
                ? 'useFrameRate is off — preparing frames (Tier A will remain bypassed while subframe mode is active)'
                : 'useFrameRate is off — bypassing Tier A prepared frames (${formatBytes(_preparedPlayer!.rasterBytes)}); rendering live subframe vectors on Canvas',
          }
        : switch (_tier) {
            RenderTierSelection.sharedRaster =>
              'Off-UI worker Mini-Strips + LZ4',
            RenderTierSelection.directVector =>
              'Vector PictureCache: ${_pictureCache.cachedFrames} frames · ${_pictureCache.hits} hits / ${_pictureCache.misses} misses',
            RenderTierSelection.prewarmedView => _preparedPlayer == null
                ? 'Preparing...'
                : 'Prepared: ${formatBytes(_preparedPlayer!.rasterBytes)} (${_preparedPlayer!.rasterSize?.width.round() ?? 0}×${_preparedPlayer!.rasterSize?.height.round() ?? 0})',
          };

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Wrap(
          spacing: 8,
          runSpacing: 6,
          children: [
            Chip(
              avatar: Icon(
                _useFrameRate ? Icons.layers_outlined : Icons.warning_amber_outlined,
                size: 16,
              ),
              label: Text(_activeRendererLabel),
              visualDensity: VisualDensity.compact,
            ),
            Chip(
              label: Text(
                '${comp.width.round()}×${comp.height.round()} · ${comp.frameRate.toStringAsFixed(0)} fps · ${comp.frameCount} frames',
              ),
              visualDensity: VisualDensity.compact,
            ),
            Chip(
              label: Text(
                comp.isStatic
                    ? 'Static'
                    : '${comp.duration.inMilliseconds} ms · key $shortKey',
              ),
              visualDensity: VisualDensity.compact,
            ),
            Chip(
              avatar: const Icon(Icons.verified_outlined, size: 16),
              label: Text('${_selected.source.shortAuthor} · ${_selected.source.license}'),
              visualDensity: VisualDensity.compact,
            ),
          ],
        ),
        const SizedBox(height: 6),
        Text(
          tierExtra,
          style: theme.textTheme.bodySmall?.copyWith(
            color: theme.colorScheme.onSurfaceVariant,
          ),
        ),
      ],
    );
  }

  Widget _buildTimelineControls(ThemeData theme, FastLottieComposition comp) {
    final maxFrame = math.max(1, comp.frameCount - 1);
    return Column(
      children: [
        AnimatedBuilder(
          animation: _controller,
          builder: (context, _) {
            final currentFrame = (_controller.value * maxFrame).clamp(
              0.0,
              maxFrame.toDouble(),
            );
            return Row(
              children: [
                Text(
                  'F${currentFrame.round().toString().padLeft(3, '0')}',
                  style: theme.textTheme.labelMedium,
                ),
                Expanded(
                  child: Slider(
                    min: 0,
                    max: maxFrame.toDouble(),
                    value: currentFrame,
                    onChanged: (frame) {
                      setState(() => _playing = false);
                      _controller.stop();
                      _controller.value = (frame / maxFrame).clamp(0.0, 1.0);
                    },
                  ),
                ),
                Text('F$maxFrame', style: theme.textTheme.labelMedium),
              ],
            );
          },
        ),
        Wrap(
          spacing: 10,
          runSpacing: 8,
          crossAxisAlignment: WrapCrossAlignment.center,
          children: [
            FilledButton.icon(
              onPressed: comp.isStatic
                  ? null
                  : () {
                      setState(() => _playing = !_playing);
                      _syncControllerPlayback();
                    },
              icon: Icon(_playing ? Icons.pause : Icons.play_arrow),
              label: Text(_playing ? 'Pause' : 'Play Loop'),
            ),
            OutlinedButton.icon(
              onPressed: comp.isStatic
                  ? null
                  : () {
                      setState(() => _playing = false);
                      _controller.duration = _scaledDuration(comp);
                      unawaited(_controller.forward(from: 0));
                    },
              icon: const Icon(Icons.replay_outlined),
              label: const Text('Play Once'),
            ),
            DropdownButton<double>(
              value: _speed,
              items: const [
                DropdownMenuItem(value: 0.5, child: Text('0.5×')),
                DropdownMenuItem(value: 1.0, child: Text('1.0×')),
                DropdownMenuItem(value: 2.0, child: Text('2.0×')),
              ],
              onChanged: (next) {
                if (next == null) return;
                setState(() => _speed = next);
                _syncControllerPlayback();
              },
            ),
            FilterChip(
              label: const Text('Quantize FPS (useFrameRate)'),
              selected: _useFrameRate,
              onSelected: (value) => setState(() => _useFrameRate = value),
            ),
          ],
        ),
      ],
    );
  }

  Widget _buildDiagnosticsCard(ThemeData theme) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Icon(Icons.bug_report_outlined, color: theme.colorScheme.secondary),
                const SizedBox(width: 8),
                Expanded(
                  child: Text(
                    'Fail-Fast Error Diagnostics (UnsupportedLottieException)',
                    style: theme.textTheme.titleSmall?.copyWith(
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ),
                FilledButton.tonal(
                  onPressed: () {
                    setState(() {
                      _showDiagnosticsDemo = true;
                      _recoveredDiagnostics = false;
                    });
                  },
                  child: const Text('Test Unsupported Feature'),
                ),
              ],
            ),
            const SizedBox(height: 6),
            Text(
              'Features outside FastLottie\'s 2D subset throw UnsupportedLottieException '
              'with the exact JSON path and support in-place recovery via retry.',
              style: theme.textTheme.bodySmall?.copyWith(
                color: theme.colorScheme.onSurfaceVariant,
              ),
            ),
            if (_showDiagnosticsDemo) ...[
              const SizedBox(height: 10),
              SizedBox(
                width: double.infinity,
                height: 76,
                child: FastLottie.bytes(
                  _recoveredDiagnostics
                      ? _validRecoveryBytes
                      : _invalidLottieBytes,
                  height: 76,
                  errorBuilder: (context, error, retry) {
                    final message = error is UnsupportedLottieException
                        ? 'jsonPath: ${error.jsonPath} — ${error.message}'
                        : error.toString();
                    return Row(
                      children: [
                        Icon(
                          Icons.error_outline,
                          color: theme.colorScheme.error,
                        ),
                        const SizedBox(width: 8),
                        Expanded(
                          child: Text(
                            message,
                            maxLines: 3,
                            overflow: TextOverflow.ellipsis,
                            style: theme.textTheme.bodySmall?.copyWith(
                              color: theme.colorScheme.error,
                              fontFamily: 'monospace',
                            ),
                          ),
                        ),
                        TextButton(
                          onPressed: () {
                            setState(() => _recoveredDiagnostics = true);
                            retry();
                          },
                          child: const Text('Recover & Retry'),
                        ),
                      ],
                    );
                  },
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }
}
