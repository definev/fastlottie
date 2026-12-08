Choose between the default off-UI raster pipeline, poster mode, vector
playback, upfront loop prewarming, and direct `Canvas` rendering without
changing your animation assets.

---

## Quick Decision Matrix

| Use Case | Recommended Setup | Memory Profile | Key Characteristics |
| :--- | :--- | :--- | :--- |
| **General UI, feeds, chat, sticker grids** *(default)* | `FastLottie(...)` or `mode: FastLottieRenderMode.raster()` | Bounded GPU cache (default `32 MiB`) plus compressed RAM and optional disk cache | Renders off the UI thread and deduplicates identical assets. |
| **Static grid thumbnails that animate on focus** | `mode: FastLottieRenderMode.poster()` | 1 image per visible poster | Holds the first source frame. Switch to `.raster()` when focused. |
| **Hero / zoomed / crisp resizing, or subframe scrubbing** | `mode: FastLottieRenderMode.vector()` | Vector display lists (`ui.Picture`), zero pixel buffers | Resolution-independent at any scale. Supports `useFrameRate: false` for arbitrary subframes. |
| **Tight, fixed-size short loops with zero per-frame draw latency** | `FastLottiePlayer.prepareRaster(...)` + `FastLottieView` | Upfront uncompressed RGBA frames (`w × h × frames × 4`) | Pre-renders all frames once; highest RAM usage at high DPR if unscaled. |
| **Custom `CustomPainter`, overlays, or game canvases** | `FastLottiePlayer.draw(...)` | Vector or attached `rasterCache` | Full control over `Canvas`, rect, `BoxFit`, `FilterQuality`, and `devicePixelRatio`. |

---

## Mode Details & Trade-offs

Pass `mode` to `FastLottie`, `FastLottie.asset`, `FastLottie.bytes`, or
`FastLottie.network`. An explicit mode supplies the renderer and its cache
settings. Widgets that omit `mode` continue to use the existing individual
options. Raster and poster sample authored frames, and vector mode follows
`useFrameRate`.

### 1. Shared Raster Pipeline (`FastLottieRenderMode.raster`)

Best for almost every UI workload—especially multiple simultaneous animations,
chat reactions, and scrolling lists.

- **Why choose it:** Frame rasterization runs off the UI thread (background isolates on native, Web Workers on Web). The Flutter UI thread only draws cached images, keeping frame times flat even with complex animations.
- **Automatic deduplication:** Multiple `FastLottie` widgets showing the same animation at the same size share cached textures automatically.
- **Tuning knobs:**
  - `resolutionScale` (`<= 1.0`): Lower to `0.5`–`0.75` on small thumbnails to cut pixel budget quadratically (`0.5` scale = `0.25×` pixels).
  - `maximumFrameRate`: Cap sampling rate (e.g. `24` or `30`) for dense grids without slowing playback speed.
  - `rasterCache`: Supply a dedicated `FastLottieRasterCache` to isolate a dense picker's `maximumBytes` budget or attach a `diskCacheDirectory`.
- **When to switch away:** When the widget resizes continuously (e.g. interactive pinch-to-zoom) or renders at very large screen sizes where pixel upload cost exceeds vector drawing cost.

---

### 2. Poster Mode (`FastLottieRenderMode.poster`)

Best for dense sticker keyboards, search results, or list items where only the
selected/centered item should animate.

```dart
FastLottie(
  composition: composition,
  width: 64,
  height: 64,
  mode: isSelected
      ? FastLottieRenderMode.raster(rasterCache: pickerCache)
      : FastLottieRenderMode.poster(rasterCache: pickerCache),
);
```

- Renders and caches only frame 0 for inactive tiles, saving worker work and GPU memory.
- For viewport-level control across scrolling lists, pair with `FastLottiePlaybackScope` (`FastLottiePlayback.prewarm` also displays a frame-0 poster while `FastLottiePlayback.hidden` releases the cache lease completely).

---

### 3. Vector Playback (`FastLottieRenderMode.vector`)

Best for hero graphics, crisp scaling at arbitrary display sizes, or scrubbable
progress bars where you want smooth intermediate motion between authored frames.

```dart
// Option A: Per-player bounded vector cache (good for single widgets)
FastLottie(
  composition: composition,
  mode: const FastLottieRenderMode.vector(),
  width: 280,
  height: 280,
);

// Option B: Shared vector display-list cache across scroll lifecycles
final sharedPictures = FastLottiePictureCache();
// ...
FastLottie(
  composition: composition,
  mode: FastLottieRenderMode.vector(pictureCache: sharedPictures),
  width: 160,
  height: 160,
);
```

Sub-options inside Vector Playback:

| Variant | Configuration | Behavior |
| :--- | :--- | :--- |
| **Per-player vector cache** *(default)* | `FastLottieRenderMode.vector()` | Caches recorded `ui.Picture` objects locally (up to `maximumFrames: 120`, `maximumCommands: 100000`). Discards on dispose. |
| **Shared `FastLottiePictureCache`** | `FastLottieRenderMode.vector(pictureCache: sharedPictures)` | Shares recorded `ui.Picture` frames across identical compositions and keeps them warm (LRU) across widget mount/unmount cycles. Owner must call `sharedPictures.dispose()`. |
| **Direct uncached vector** | `FastLottieRenderMode.vector(cache: FastLottieCache.none)` or `useFrameRate: false` with vector mode | Draws directly on each frame. Use `useFrameRate: false` with an `AnimationController` for subframe scrubbing. |

With the individual widget options, `cache: FastLottieCache.none` disables the
default raster pipeline when `rasterCache` is omitted.

---

### 4. Full-Loop Upfront Raster (`FastLottiePlayer.prepareRaster` + `FastLottieView`)

Best for **short, constant-size loops** where startup memory and decode time
can be traded for the simplest possible per-frame `drawImage` playback.

```dart
final player = FastLottiePlayer(composition);

await player.prepareRaster(
  width: 96,
  height: 96,
  devicePixelRatio: MediaQuery.devicePixelRatioOf(context),
  maximumBytes: 16 * 1024 * 1024,
  // Scales down proportionally on 3x DPR screens instead of throwing.
  fitBudget: true,
);

// Display inside build():
FastLottieView(
  player: player,
  progress: controller,
  width: 96,
  height: 96,
);

// Dispose both player and controller when finished:
player.dispose();
```

Watch the memory math before choosing `prepareRaster`:

```text
RGBA bytes = ceil(width × dpr) × ceil(height × dpr) × frameCount × 4
```

- At `256 × 256` logical pixels and `60` frames: `15 MiB` at DPR 1, `60 MiB` at DPR 2, `135 MiB` at DPR 3 (excluding GPU/engine overhead).
- If `prepareRaster` exceeds your budget without `fitBudget: true`, it throws `ArgumentError`.
- For large sizes or longer clips, prefer the shared `FastLottieRasterCache` (or call `await player.prewarmCache(...)` on a player attached to a `FastLottieRasterCache`) instead of pre-rendering the entire loop into uncompressed GPU textures.

---

### 5. Direct `Canvas` Rendering (`FastLottiePlayer.draw`)

Best when integrating into an existing `CustomPainter`, chart, game loop, or
custom `RenderBox`:

```dart
// Inside CustomPainter.paint(Canvas canvas, Size size):
player.draw(
  canvas,
  Offset.zero & size,
  progress,
  fit: BoxFit.contain,
  alignment: Alignment.center,
  devicePixelRatio: dpr,
  // Optional placeholder when using an attached FastLottieRasterCache whose
  // first frame has not arrived yet:
  coldFallback: (canvas, target) => ...,
);
```

- Attach `rasterCache` to `FastLottiePlayer(...)` if you want off-UI rasterization behind your custom canvas draw calls; omit `rasterCache` for direct vector/picture drawing.
- If using direct vector mode from a preloaded `FastLottieComposition`, pass `prepareForVector: true` when calling `loadAsset` / `fromBytesAsync`.
- `FastLottiePlayer` is stateful—never share one `FastLottiePlayer` instance across multiple simultaneous animations at different sizes or states, and always call `player.dispose()` when done.

---

## Parameter Reference Summary

| Parameter | Default | Role |
| :--- | :--- | :--- |
| `usePipeline` | `true` | Enables the default shared off-UI raster pipeline when `rasterCache` is omitted. |
| `rasterCache` | `null` | Supplies a custom `FastLottieRasterCache` (overrides default shared pipeline). |
| `rasterMode` | `animation` | Chooses full animation vs frame-0 `poster` in shared raster caches. |
| `resolutionScale` | `null` (`1.0`) | Scales raster pixel resolution relative to `logicalSize × devicePixelRatio`. |
| `maximumFrameRate` | `null` (source FPS) | Caps raster timeline sampling frequency without changing playback duration. |
| `pictureCache` | `null` | Shares vector `ui.Picture` frames across `usePipeline: false` players. |
| `cache` | `FastLottieCache()` | Sets per-player vector picture limits (`none` disables caching). |
| `useFrameRate` | `true` | Quantizes to authored FPS when `true`; enables subframe vector evaluation when `false`. |
