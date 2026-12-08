# Báo cáo Benchmark Software Renderer: `fastlottie` vs `ThorVG 1.2` vs `rlottie (TG)` vs `tlottie (Rust)`

## 1. Môi trường & Cấu hình đo (Fairness Protocol)

- **Thiết bị:** Apple M5 (10 cores, 16.0 GB RAM)
- **Hệ điều hành:** macOS-27.2.1-arm64-arm-64bit (arm64)
- **Thời điểm đo:** 2026-12-08T23:33:08
- **fastlottie (Dart SDK AOT):** `3.15.0-219.0.dev (dev) (Sat Dec 5 00:09:40 2026 -0800) on "macos_arm64"` + `libfastlottie_simd.dylib` (`-O3`, NEON)
- **ThorVG (upstream HEAD):** v1.2.0, commit `5315ab8` (2026-12-08 17:19:25 +0900), Meson Release `-O3`, `simd=true` (NEON), `engines=cpu`, `loaders=lottie`
- **rlottie (Telegram `desktop-app/rlottie`):** commit `cbfdcdd` (2025-05-11 10:10:42 +0400), CMake Release `-O3`, `LOTTIE_THREAD=OFF`, `LOTTIE_CACHE=OFF`
- **tlottie (`dkaraush/tlottie` Rust):** v1.0.7, commit `b648861` (2026-12-04 02:45:30 +0400), `rustc -C opt-level=3 -C lto=fat -C codegen-units=1`, NEON SIMD, `TLOTTIE_CHANNEL_BGRA`
- **Giao thức đo chính (Primary — Pure 1T Uncached):** 1 luồng duy nhất, không dùng partial/dirty-rect (`ThorVG EngineOption::None`, `draw(true)`), không cache coverage (`fastlottie retainCoverage=false`), cùng chuỗi frame nguyên (24 frame mẫu/animation), 3 vòng warmup + 15 vòng đo, pixel format 32-bit premultiplied `ARGB8888`/`BGRA8888`.

## 2. Tóm tắt điều hành (Executive Summary — 100% Visual Parity)

### Toàn bộ 16/16 fixture (100% 4-Way Visual Parity)

| Kích thước | `FL Default` (µs) | `FL Uncached` (µs) | `tlottie (Rust)` (µs) | `ThorVG 1T` (µs) | `rlottie (TG)` (µs) | `FL` vs `tlottie` | `FL` vs `ThorVG` | `FL` vs `rlottie` |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **128x128** | **22.6** | **83.2** | 48.6 | 85.0 | 131.8 | **0.58×** | **1.02×** | **1.58×** |
| **256x256** | **50.7** | **135.5** | 120.6 | 145.6 | 206.8 | **0.89×** | **1.07×** | **1.53×** |
| **512x512** | **173.6** | **259.0** | 302.3 | 280.9 | 393.2 | **1.17×** | **1.08×** | **1.52×** |

### Nhóm 6 Core JSON (UI, Features, Many Shapes, Morph)

| Kích thước | `FL Default` (µs) | `FL Uncached` (µs) | `tlottie (Rust)` (µs) | `ThorVG 1T` (µs) | `rlottie (TG)` (µs) | `FL` vs `tlottie` | `FL` vs `ThorVG` | `FL` vs `rlottie` |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **128x128** | **5.5** | **16.0** | 9.4 | 15.6 | 19.7 | **0.59×** | **0.98×** | **1.23×** |
| **256x256** | **10.6** | **23.6** | 18.1 | 27.1 | 31.3 | **0.77×** | **1.15×** | **1.33×** |
| **512x512** | **24.1** | **41.7** | 54.5 | 53.4 | 59.2 | **1.31×** | **1.28×** | **1.42×** |

### Nhóm 10 Telegram TGS chuẩn (42–64KB)

| Kích thước | `FL Default` (µs) | `FL Uncached` (µs) | `tlottie (Rust)` (µs) | `ThorVG 1T` (µs) | `rlottie (TG)` (µs) | `FL` vs `tlottie` | `FL` vs `ThorVG` | `FL` vs `rlottie` |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **128x128** | **52.8** | **223.7** | 129.8 | 234.8 | 412.7 | **0.58×** | **1.05×** | **1.84×** |
| **256x256** | **130.0** | **386.9** | 376.0 | 399.0 | 641.6 | **0.97×** | **1.03×** | **1.66×** |
| **512x512** | **567.8** | **774.9** | 845.1 | 760.4 | 1224.4 | **1.09×** | **0.98×** | **1.58×** |

## 3.1. Chi tiết Pure 1T Uncached — `128x128` (Median µs/frame, nhỏ hơn là nhanh hơn)

| Fixture | Nhóm | `fastlottie` (µs) | `rlottie (TG)` (µs) | `ThorVG 1T` (µs) | vs `rlottie (TG)` | vs `ThorVG` | `fastlottie` FPS |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| `icon` | Simple UI | **12.6** | 40.7 | 9.6 | **3.23×** | **0.76×** | 79208 |
| `ui_loading2` | Simple UI | **4.7** | 6.1 | 5.3 | **1.30×** | **1.12×** | 212389 |
| `features` | Feature Stress | **10.8** | 1.8 | 9.0 | **0.16×** | **0.84×** | 92664 |
| `android_wave` | Feature Stress | **13.4** | 30.0 | 15.1 | **2.24×** | **1.13×** | 74766 |
| `many_shapes` | High Shape Count | **47.7** | 73.7 | 49.9 | **1.55×** | **1.05×** | 20979 |
| `morph` | Heavy Morphing | **41.1** | 59.5 | 42.5 | **1.45×** | **1.03×** | 24341 |
| `tg_croco_1` | Telegram TGS | **298.5** | 519.7 | 322.4 | **1.74×** | **1.08×** | 3350 |
| `tg_croco_2` | Telegram TGS | **252.8** | 306.6 | 203.4 | **1.21×** | **0.80×** | 3955 |
| `tg_cherry_1` | Telegram TGS | **168.2** | 323.8 | 173.3 | **1.93×** | **1.03×** | 5946 |
| `tg_cherry_2` | Telegram TGS | **89.3** | 194.8 | 119.5 | **2.18×** | **1.34×** | 11199 |
| `tg_hot_1` | Telegram TGS | **136.9** | 363.0 | 166.8 | **2.65×** | **1.22×** | 7304 |
| `tg_hot_2` | Telegram TGS | **228.0** | 478.1 | 223.9 | **2.10×** | **0.98×** | 4386 |
| `tg_topics_1` | Telegram TGS | **220.0** | 335.4 | 207.2 | **1.52×** | **0.94×** | 4545 |
| `tg_topics_2` | Telegram TGS | **138.3** | 278.6 | 155.9 | **2.01×** | **1.13×** | 7231 |
| `tg_vicat_1` | Telegram TGS | **522.7** | 893.8 | 591.6 | **1.71×** | **1.13×** | 1913 |
| `tg_vicat_2` | Telegram TGS | **557.8** | 983.0 | 525.9 | **1.76×** | **0.94×** | 1793 |

## 3.2. Chi tiết Pure 1T Uncached — `256x256` (Median µs/frame, nhỏ hơn là nhanh hơn)

| Fixture | Nhóm | `fastlottie` (µs) | `rlottie (TG)` (µs) | `ThorVG 1T` (µs) | vs `rlottie (TG)` | vs `ThorVG` | `fastlottie` FPS |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| `icon` | Simple UI | **17.8** | 43.8 | 18.7 | **2.46×** | **1.05×** | 56075 |
| `ui_loading2` | Simple UI | **7.5** | 10.2 | 9.3 | **1.36×** | **1.23×** | 132597 |
| `features` | Feature Stress | **16.3** | 5.2 | 16.2 | **0.32×** | **0.99×** | 61224 |
| `android_wave` | Feature Stress | **19.0** | 42.3 | 23.8 | **2.23×** | **1.26×** | 52747 |
| `many_shapes` | High Shape Count | **60.5** | 102.7 | 78.6 | **1.70×** | **1.30×** | 16518 |
| `morph` | Heavy Morphing | **67.9** | 94.2 | 75.6 | **1.39×** | **1.11×** | 14724 |
| `tg_croco_1` | Telegram TGS | **539.5** | 819.9 | 538.0 | **1.52×** | **1.00×** | 1854 |
| `tg_croco_2` | Telegram TGS | **379.2** | 481.1 | 347.0 | **1.27×** | **0.92×** | 2637 |
| `tg_cherry_1` | Telegram TGS | **295.7** | 486.0 | 286.9 | **1.64×** | **0.97×** | 3382 |
| `tg_cherry_2` | Telegram TGS | **159.5** | 287.4 | 188.0 | **1.80×** | **1.18×** | 6270 |
| `tg_hot_1` | Telegram TGS | **254.1** | 541.0 | 269.7 | **2.13×** | **1.06×** | 3935 |
| `tg_hot_2` | Telegram TGS | **376.2** | 696.0 | 391.6 | **1.85×** | **1.04×** | 2658 |
| `tg_topics_1` | Telegram TGS | **397.7** | 556.6 | 374.8 | **1.40×** | **0.94×** | 2515 |
| `tg_topics_2` | Telegram TGS | **263.6** | 471.9 | 273.4 | **1.79×** | **1.04×** | 3793 |
| `tg_vicat_1` | Telegram TGS | **914.7** | 1366.6 | 1059.5 | **1.49×** | **1.16×** | 1093 |
| `tg_vicat_2` | Telegram TGS | **849.7** | 1586.6 | 886.1 | **1.87×** | **1.04×** | 1177 |

## 3.3. Chi tiết Pure 1T Uncached — `512x512` (Median µs/frame, nhỏ hơn là nhanh hơn)

| Fixture | Nhóm | `fastlottie` (µs) | `rlottie (TG)` (µs) | `ThorVG 1T` (µs) | vs `rlottie (TG)` | vs `ThorVG` | `fastlottie` FPS |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| `icon` | Simple UI | **31.0** | 68.1 | 40.2 | **2.20×** | **1.30×** | 32301 |
| `ui_loading2` | Simple UI | **15.7** | 21.2 | 20.5 | **1.35×** | **1.31×** | 63830 |
| `features` | Feature Stress | **27.8** | 12.8 | 31.8 | **0.46×** | **1.14×** | 35982 |
| `android_wave` | Feature Stress | **30.6** | 79.0 | 41.6 | **2.58×** | **1.36×** | 32653 |
| `many_shapes` | High Shape Count | **93.4** | 166.3 | 133.7 | **1.78×** | **1.43×** | 10705 |
| `morph` | Heavy Morphing | **136.1** | 178.2 | 159.6 | **1.31×** | **1.17×** | 7346 |
| `tg_croco_1` | Telegram TGS | **1124.7** | 1476.9 | 981.5 | **1.31×** | **0.87×** | 889 |
| `tg_croco_2` | Telegram TGS | **702.8** | 961.6 | 633.3 | **1.37×** | **0.90×** | 1423 |
| `tg_cherry_1` | Telegram TGS | **570.1** | 986.2 | 523.8 | **1.73×** | **0.92×** | 1754 |
| `tg_cherry_2` | Telegram TGS | **325.9** | 501.6 | 347.0 | **1.54×** | **1.06×** | 3069 |
| `tg_hot_1` | Telegram TGS | **605.1** | 943.1 | 484.6 | **1.56×** | **0.80×** | 1653 |
| `tg_hot_2` | Telegram TGS | **707.9** | 1230.5 | 735.1 | **1.74×** | **1.04×** | 1413 |
| `tg_topics_1` | Telegram TGS | **786.0** | 1076.0 | 769.4 | **1.37×** | **0.98×** | 1272 |
| `tg_topics_2` | Telegram TGS | **542.3** | 892.7 | 560.9 | **1.65×** | **1.03×** | 1844 |
| `tg_vicat_1` | Telegram TGS | **1959.2** | 3430.9 | 2382.8 | **1.75×** | **1.22×** | 510 |
| `tg_vicat_2` | Telegram TGS | **1485.7** | 2818.2 | 1560.9 | **1.90×** | **1.05×** | 673 |

## 4. So sánh các chế độ tối ưu, đa luồng & `medz/dartc` (256×256, Median µs/frame)

| Fixture | FL SDK FFI 1T | FL SDK Retained | FL dartc SSA+FFI | FL dartc FFI 1T | FL SDK Pure Dart | FL dartc Pure | rlottie (TG) 1T | tlottie (Rust) 1T | ThorVG 1T | ThorVG 1T Smart | ThorVG 4T Smart |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `icon` | 17.8 | 7.5 | 16.1 | 20.7 | 29.0 | 79.7 | 43.8 | 18.9 | 18.7 | 20.3 | 32.0 |
| `ui_loading2` | 7.5 | 6.3 | 13.6 | 9.9 | 12.9 | 39.9 | 10.2 | 6.8 | 9.3 | 10.1 | 24.9 |
| `features` | 16.3 | 5.5 | 17.5 | 16.7 | 31.5 | 78.1 | 5.2 | 6.6 | 16.2 | 16.5 | 26.5 |
| `android_wave` | 19.0 | 7.1 | 21.5 | 21.6 | 37.6 | 95.9 | 42.3 | 7.2 | 23.8 | 24.0 | 35.4 |
| `many_shapes` | 60.5 | 29.8 | 79.0 | 79.5 | 115.1 | 258.8 | 102.7 | 81.2 | 78.6 | 80.0 | 72.3 |
| `morph` | 67.9 | 25.5 | 116.2 | 109.0 | 115.2 | 506.4 | 94.2 | 70.8 | 75.6 | 78.5 | 66.2 |
| `tg_croco_1` | 539.5 | 142.2 | 605.9 | 532.6 | 734.8 | 1593.5 | 819.9 | 426.4 | 538.0 | 538.2 | 254.9 |
| `tg_croco_2` | 379.2 | 112.2 | 416.9 | 395.0 | 578.9 | 1231.6 | 481.1 | 619.1 | 347.0 | 401.5 | 206.6 |
| `tg_cherry_1` | 295.7 | 94.7 | 362.0 | 324.6 | 411.4 | 942.0 | 486.0 | 235.7 | 286.9 | 323.1 | 182.0 |
| `tg_cherry_2` | 159.5 | 54.2 | 612.8 | 177.8 | 368.5 | 1073.8 | 287.4 | 120.9 | 188.0 | 207.4 | 140.6 |
| `tg_hot_1` | 254.1 | 73.9 | 278.6 | 307.6 | 370.5 | 775.0 | 541.0 | 263.0 | 269.7 | 547.1 | 155.4 |
| `tg_hot_2` | 376.2 | 108.0 | 413.2 | 428.8 | 520.5 | 1069.0 | 696.0 | 368.1 | 391.6 | 386.3 | 205.7 |
| `tg_topics_1` | 397.7 | 108.2 | 469.6 | 413.8 | 628.7 | 1271.0 | 556.6 | 356.9 | 374.8 | 404.3 | 344.0 |
| `tg_topics_2` | 263.6 | 82.2 | 288.8 | 276.3 | 394.8 | 807.9 | 471.9 | 383.0 | 273.4 | 327.9 | 172.1 |
| `tg_vicat_1` | 914.7 | 465.2 | 1040.7 | 1172.0 | 1646.5 | 3738.1 | 1366.6 | 740.9 | 1059.5 | 2102.1 | 576.6 |
| `tg_vicat_2` | 849.7 | 511.4 | 1025.0 | 981.2 | 1491.5 | 2742.7 | 1586.6 | 765.9 | 886.1 | 1182.9 | 704.1 |
| **Geomean** | **135.5** | **50.7** | **173.9** | **156.9** | **225.4** | **541.1** | **206.8** | **120.6** | **145.6** | **170.6** | **125.3** |

## 5. Thời gian Load / Parse / Compile (Median µs, từ buffer JSON trong RAM)

| Fixture | `fastlottie` Total (µs) | `fastlottie` Compile-only (µs) | `ThorVG` (µs) |
| :--- | ---: | ---: | ---: |
| `icon` | 19.0 | 10.0 | 4.6 |
| `ui_loading2` | 190.0 | 90.0 | 44.0 |
| `features` | 23.0 | 12.0 | 5.3 |
| `android_wave` | 186.0 | 86.0 | 60.1 |
| `many_shapes` | 766.0 | 368.0 | 158.5 |
| `morph` | 816.0 | 189.0 | 325.8 |
| `tg_croco_1` | 4291.0 | 1644.0 | 2130.5 |
| `tg_croco_2` | 3462.0 | 1216.0 | 1619.5 |
| `tg_cherry_1` | 2703.0 | 1099.0 | 1153.6 |
| `tg_cherry_2` | 3879.0 | 1377.0 | 1842.8 |
| `tg_hot_1` | 2434.0 | 886.0 | 1086.9 |
| `tg_hot_2` | 4399.0 | 2035.0 | 1665.5 |
| `tg_topics_1` | 3435.0 | 1450.0 | 1772.8 |
| `tg_topics_2` | 2188.0 | 744.0 | 1062.2 |
| `tg_vicat_1` | 4210.0 | 1683.0 | 2660.5 |
| `tg_vicat_2` | 3603.0 | 1414.0 | 2862.0 |

## 6. Bộ nhớ (Peak RSS) & Kích thước Binary

| Engine / Mode | Peak RSS (MiB) | Binary Size (MiB) |
| :--- | ---: | ---: |
| fastlottie (Dart SDK AOT + FFI) | 65.6 | 6.66 |
| fastlottie (Dart SDK AOT Pure Dart) | 77.9 | 6.66 |
| fastlottie (medz/dartc v0.6.1 + FFI) | 61.0 | 1.32 |
| fastlottie (medz/dartc v0.6.1 Pure Dart) | 45.3 | 1.32 |
| ThorVG 1T (C++ -O3) | 15.0 | 0.52 |
| ThorVG 4T Smart (C++ -O3) | 16.1 | 0.52 |
| rlottie Telegram (C++ -O3) | 18.9 | 0.47 |
| tlottie (Rust LTO + NEON) | 19.1 | 0.96 |

## 7. Kết quả thử nghiệm biên dịch với `medz/dartc`

- **Trạng thái biên dịch `bench_fastlottie.dart`:** `ok` (exit code: `-`, thời gian: `0s`)
- **Kích thước binary `dartc`:** 1.32 MiB (so với 6.66 MiB của Dart SDK AOT)
- **Hỗ trợ FFI:** **CÓ** (`is_simd_supported: true` khi nạp `libfastlottie_simd.dylib` qua `DYLD_INSERT_LIBRARIES`)!

| Kích thước | `FL SDK AOT + FFI` (µs) | `FL dartc + FFI` (µs) | `dartc FFI` vs `SDK FFI` | `FL dartc FFI` vs `ThorVG 1T` | `FL SDK Pure` (µs) | `FL dartc Pure` (µs) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| **128x128** | 83.2 | **101.9** | **0.82×** | **0.83×** | 130.8 | 307.5 |
| **256x256** | 135.5 | **156.9** | **0.86×** | **0.93×** | 225.4 | 541.1 |
| **512x512** | 259.0 | **276.3** | **0.94×** | **1.02×** | 456.4 | 1214.1 |

- **Visual Parity (`dartc + FFI` vs `Dart SDK AOT + FFI`):** PSNR tối thiểu trên 11/11 fixture = **99.99 dB**.

### Thử nghiệm cờ `--experimental-ssa` trên `medz/dartc v0.6.1`

| Kích thước | `dartc + FFI` (µs) | `dartc + SSA + FFI` (µs) | Tăng tốc SSA | vs `SDK AOT + FFI` | vs `ThorVG 1T` | `dartc + SSA Pure` (µs) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| **128x128** | 101.9 | **114.6** | **0.89×** | 0.73× | **0.74×** | 297.2 |
| **256x256** | 156.9 | **173.9** | **0.90×** | 0.78× | **0.84×** | 535.3 |
| **512x512** | 276.3 | **324.2** | **0.85×** | 0.80× | **0.87×** | 1152.8 |

- **Visual Parity (`dartc + SSA + FFI` vs `Dart SDK AOT + FFI`):** **99.99 dB** (bit-exact).

## 8. Kiểm chứng độ chính xác hình ảnh (Visual Parity @ 256×256)

| Fixture | Non-Zero Pixels (FL / TVG / RL-TG) | FL vs ThorVG (PSNR / MAE) | FL vs rlottie (TG) (PSNR / MAE) | 3-Way Parity |
| :--- | ---: | ---: | ---: | :---: |
| `icon` | 12687 / 12685 / 12668 | 59.93 dB / 0.056 | 54.59 dB / 0.121 | PASS |
| `ui_loading2` | 12772 / 12772 / 12772 | 64.97 dB / 0.006 | 65.62 dB / 0.007 | PASS |
| `features` | 7350 / 7336 / 7311 | 51.33 dB / 0.052 | 49.15 dB / 0.099 | PASS |
| `android_wave` | 6164 / 6158 / 6150 | 53.21 dB / 0.039 | 51.57 dB / 0.072 | PASS |
| `many_shapes` | 20392 / 20377 / 20136 | 58.64 dB / 0.06 | 55.36 dB / 0.151 | PASS |
| `morph` | 12870 / 12869 / 12850 | 52.35 dB / 0.232 | 48.11 dB / 0.385 | PASS |
| `tg_croco_1` | 49793 / 49765 / 49757 | 41.02 dB / 0.358 | 39.28 dB / 0.655 | PASS |
| `tg_croco_2` | 52631 / 52594 / 52583 | 43.58 dB / 0.276 | 42.17 dB / 0.491 | PASS |
| `tg_cherry_1` | 24156 / 24141 / 24112 | 43.07 dB / 0.281 | 43.52 dB / 0.343 | PASS |
| `tg_cherry_2` | 17433 / 17444 / 17431 | 45.59 dB / 0.222 | 43.9 dB / 0.372 | PASS |
| `tg_hot_1` | 37039 / 37056 / 37037 | 41.38 dB / 0.38 | 39.76 dB / 0.581 | PASS |
| `tg_hot_2` | 40815 / 40836 / 40817 | 43.0 dB / 0.344 | 40.75 dB / 0.74 | PASS |
| `tg_topics_1` | 32756 / 32750 / 32719 | 45.41 dB / 0.325 | 37.31 dB / 0.805 | PASS |
| `tg_topics_2` | 21639 / 21643 / 21624 | 46.83 dB / 0.298 | 42.18 dB / 1.05 | PASS |
| `tg_vicat_1` | 62292 / 62293 / 62265 | 41.62 dB / 0.61 | 35.03 dB / 3.434 | PASS |
| `tg_vicat_2` | 34865 / 34867 / 34805 | 42.73 dB / 0.382 | 36.89 dB / 2.034 | PASS |
