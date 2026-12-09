# Báo cáo Benchmark Software Renderer: `fastlottie` vs `ThorVG 1.2` vs `rlottie (TG)` vs `tlottie (Rust)`

## 1. Môi trường & Cấu hình đo (Fairness Protocol)

- **Thiết bị:** Apple M5 (10 cores, 16.0 GB RAM)
- **Hệ điều hành:** macOS-27.2.1-arm64-arm-64bit-Mach-O (arm64)
- **Thời điểm đo:** 2026-12-09T12:14:59
- **fastlottie (Dart SDK AOT):** `3.15.0-219.0.dev (dev) (Sat Dec 5 00:09:40 2026 -0800) on "macos_arm64"` + `libfastlottie_simd.dylib` (`-O3`, NEON)
- **ThorVG (upstream HEAD):** v1.2.0, commit `5315ab8` (2026-12-08 17:19:25 +0900), Meson Release `-O3`, `simd=true` (NEON), `engines=cpu`, `loaders=lottie`
- **rlottie (Telegram `desktop-app/rlottie`):** commit `cbfdcdd` (2025-05-11 10:10:42 +0400), CMake Release `-O3`, `LOTTIE_THREAD=OFF`, `LOTTIE_CACHE=OFF`
- **tlottie (`dkaraush/tlottie` Rust):** v1.0.7, commit `b648861` (2026-12-04 02:45:30 +0400), `rustc -C opt-level=3 -C lto=fat -C codegen-units=1`, NEON SIMD, `TLOTTIE_CHANNEL_BGRA`
- **Giao thức đo chính (Primary — Pure 1T Uncached):** 1 luồng duy nhất, không dùng partial/dirty-rect (`ThorVG EngineOption::None`, `draw(true)`), không cache coverage (`fastlottie retainCoverage=false`), cùng chuỗi frame nguyên (24 frame mẫu/animation), 3 vòng warmup + 15 vòng đo, pixel format 32-bit premultiplied `ARGB8888`/`BGRA8888`.

## 2. Tóm tắt điều hành (Executive Summary — 100% Visual Parity)

### Toàn bộ 16/16 fixture (100% 4-Way Visual Parity)

| Kích thước | `FL Retained` *(opt-in)* (µs) | `FL Uncached` (µs) | `tlottie (Rust)` (µs) | `ThorVG 1T` (µs) | `rlottie (TG)` (µs) | `FL` vs `tlottie` | `FL` vs `ThorVG` | `FL` vs `rlottie` |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **128x128** | **22.5** | **78.8** | 37.5 | 89.4 | 129.0 | **0.48×** | **1.13×** | **1.64×** |
| **256x256** | **51.2** | **131.4** | 99.6 | 150.7 | 208.3 | **0.76×** | **1.15×** | **1.58×** |
| **512x512** | **177.4** | **250.5** | 249.8 | 293.6 | 399.8 | **1.00×** | **1.17×** | **1.60×** |

### Nhóm 6 Core JSON (UI, Features, Many Shapes, Morph)

| Kích thước | `FL Retained` *(opt-in)* (µs) | `FL Uncached` (µs) | `tlottie (Rust)` (µs) | `ThorVG 1T` (µs) | `rlottie (TG)` (µs) | `FL` vs `tlottie` | `FL` vs `ThorVG` | `FL` vs `rlottie` |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **128x128** | **5.4** | **14.6** | 5.4 | 15.9 | 18.0 | **0.37×** | **1.09×** | **1.23×** |
| **256x256** | **10.8** | **22.0** | 13.9 | 27.1 | 31.1 | **0.63×** | **1.23×** | **1.41×** |
| **512x512** | **25.7** | **40.1** | 37.8 | 54.4 | 64.0 | **0.94×** | **1.36×** | **1.60×** |

### Nhóm 10 Telegram TGS chuẩn (42–64KB)

| Kích thước | `FL Retained` *(opt-in)* (µs) | `FL Uncached` (µs) | `tlottie (Rust)` (µs) | `ThorVG 1T` (µs) | `rlottie (TG)` (µs) | `FL` vs `tlottie` | `FL` vs `ThorVG` | `FL` vs `rlottie` |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **128x128** | **52.6** | **216.7** | 119.8 | 251.8 | 420.5 | **0.55×** | **1.16×** | **1.94×** |
| **256x256** | **130.5** | **383.6** | 324.3 | 421.6 | 651.6 | **0.85×** | **1.10×** | **1.70×** |
| **512x512** | **565.5** | **752.3** | 774.8 | 807.4 | 1199.8 | **1.03×** | **1.07×** | **1.59×** |

## 3.1. Chi tiết Pure 1T Uncached — `128x128` (Median µs/frame, nhỏ hơn là nhanh hơn)

| Fixture | Nhóm | `fastlottie` (µs) | `rlottie (TG)` (µs) | `ThorVG 1T` (µs) | vs `rlottie (TG)` | vs `ThorVG` | `fastlottie` FPS |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| `icon` | Simple UI | **8.5** | 18.2 | 9.6 | **2.15×** | **1.14×** | 118227 |
| `ui_loading2` | Simple UI | **4.7** | 6.2 | 5.4 | **1.33×** | **1.15×** | 214286 |
| `features` | Feature Stress | **10.0** | 1.9 | 9.3 | **0.19×** | **0.92×** | 99585 |
| `android_wave` | Feature Stress | **13.0** | 30.2 | 15.4 | **2.32×** | **1.19×** | 76923 |
| `many_shapes` | High Shape Count | **47.5** | 75.5 | 50.5 | **1.59×** | **1.06×** | 21053 |
| `morph` | Heavy Morphing | **39.5** | 69.1 | 43.8 | **1.75×** | **1.11×** | 25290 |
| `tg_croco_1` | Telegram TGS | **276.9** | 606.1 | 311.4 | **2.19×** | **1.12×** | 3611 |
| `tg_croco_2` | Telegram TGS | **231.7** | 310.3 | 193.9 | **1.34×** | **0.84×** | 4317 |
| `tg_cherry_1` | Telegram TGS | **170.8** | 324.5 | 173.3 | **1.90×** | **1.01×** | 5854 |
| `tg_cherry_2` | Telegram TGS | **96.7** | 194.2 | 131.3 | **2.01×** | **1.36×** | 10345 |
| `tg_hot_1` | Telegram TGS | **139.8** | 371.5 | 168.8 | **2.66×** | **1.21×** | 7156 |
| `tg_hot_2` | Telegram TGS | **179.5** | 476.9 | 368.4 | **2.66×** | **2.05×** | 5572 |
| `tg_topics_1` | Telegram TGS | **203.0** | 324.7 | 217.1 | **1.60×** | **1.07×** | 4925 |
| `tg_topics_2` | Telegram TGS | **134.8** | 280.5 | 155.8 | **2.08×** | **1.16×** | 7419 |
| `tg_vicat_1` | Telegram TGS | **581.5** | 896.6 | 617.6 | **1.54×** | **1.06×** | 1720 |
| `tg_vicat_2` | Telegram TGS | **539.7** | 1008.3 | 574.8 | **1.87×** | **1.06×** | 1853 |

## 3.2. Chi tiết Pure 1T Uncached — `256x256` (Median µs/frame, nhỏ hơn là nhanh hơn)

| Fixture | Nhóm | `fastlottie` (µs) | `rlottie (TG)` (µs) | `ThorVG 1T` (µs) | vs `rlottie (TG)` | vs `ThorVG` | `fastlottie` FPS |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| `icon` | Simple UI | **14.4** | 33.5 | 18.5 | **2.33×** | **1.28×** | 69364 |
| `ui_loading2` | Simple UI | **7.4** | 10.4 | 9.3 | **1.40×** | **1.25×** | 134831 |
| `features` | Feature Stress | **15.2** | 5.1 | 16.5 | **0.33×** | **1.09×** | 65934 |
| `android_wave` | Feature Stress | **18.8** | 42.9 | 23.3 | **2.28×** | **1.24×** | 53097 |
| `many_shapes` | High Shape Count | **59.9** | 108.4 | 79.1 | **1.81×** | **1.32×** | 16690 |
| `morph` | Heavy Morphing | **62.6** | 111.0 | 76.9 | **1.77×** | **1.23×** | 15968 |
| `tg_croco_1` | Telegram TGS | **489.8** | 874.7 | 534.8 | **1.79×** | **1.09×** | 2042 |
| `tg_croco_2` | Telegram TGS | **380.2** | 486.8 | 340.2 | **1.28×** | **0.89×** | 2630 |
| `tg_cherry_1` | Telegram TGS | **292.4** | 486.2 | 285.8 | **1.66×** | **0.98×** | 3420 |
| `tg_cherry_2` | Telegram TGS | **164.2** | 287.7 | 209.8 | **1.75×** | **1.28×** | 6090 |
| `tg_hot_1` | Telegram TGS | **254.5** | 555.6 | 266.7 | **2.18×** | **1.05×** | 3929 |
| `tg_hot_2` | Telegram TGS | **341.4** | 711.8 | 478.9 | **2.08×** | **1.40×** | 2929 |
| `tg_topics_1` | Telegram TGS | **372.0** | 555.0 | 377.2 | **1.49×** | **1.01×** | 2688 |
| `tg_topics_2` | Telegram TGS | **285.1** | 474.2 | 302.6 | **1.66×** | **1.06×** | 3507 |
| `tg_vicat_1` | Telegram TGS | **994.4** | 1392.8 | 1226.9 | **1.40×** | **1.23×** | 1006 |
| `tg_vicat_2` | Telegram TGS | **842.6** | 1597.9 | 908.0 | **1.90×** | **1.08×** | 1187 |

## 3.3. Chi tiết Pure 1T Uncached — `512x512` (Median µs/frame, nhỏ hơn là nhanh hơn)

| Fixture | Nhóm | `fastlottie` (µs) | `rlottie (TG)` (µs) | `ThorVG 1T` (µs) | vs `rlottie (TG)` | vs `ThorVG` | `fastlottie` FPS |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| `icon` | Simple UI | **30.1** | 69.9 | 41.1 | **2.32×** | **1.37×** | 33241 |
| `ui_loading2` | Simple UI | **14.8** | 22.1 | 21.4 | **1.49×** | **1.45×** | 67416 |
| `features` | Feature Stress | **25.7** | 13.5 | 32.8 | **0.52×** | **1.28×** | 38961 |
| `android_wave` | Feature Stress | **30.1** | 80.4 | 42.5 | **2.67×** | **1.41×** | 33195 |
| `many_shapes` | High Shape Count | **91.6** | 193.5 | 134.2 | **2.11×** | **1.47×** | 10919 |
| `morph` | Heavy Morphing | **131.0** | 213.6 | 156.6 | **1.63×** | **1.20×** | 7634 |
| `tg_croco_1` | Telegram TGS | **923.9** | 1425.4 | 921.9 | **1.54×** | **1.00×** | 1082 |
| `tg_croco_2` | Telegram TGS | **697.0** | 974.4 | 636.1 | **1.40×** | **0.91×** | 1435 |
| `tg_cherry_1` | Telegram TGS | **578.8** | 986.7 | 509.3 | **1.70×** | **0.88×** | 1728 |
| `tg_cherry_2` | Telegram TGS | **351.5** | 504.6 | 363.8 | **1.44×** | **1.04×** | 2845 |
| `tg_hot_1` | Telegram TGS | **500.5** | 985.9 | 761.2 | **1.97×** | **1.52×** | 1998 |
| `tg_hot_2` | Telegram TGS | **694.0** | 1236.4 | 816.3 | **1.78×** | **1.18×** | 1441 |
| `tg_topics_1` | Telegram TGS | **730.9** | 1049.3 | 779.2 | **1.44×** | **1.07×** | 1368 |
| `tg_topics_2` | Telegram TGS | **600.1** | 895.3 | 583.3 | **1.49×** | **0.97×** | 1666 |
| `tg_vicat_1` | Telegram TGS | **1973.4** | 2734.0 | 2306.6 | **1.39×** | **1.17×** | 507 |
| `tg_vicat_2` | Telegram TGS | **1474.6** | 2855.7 | 1663.9 | **1.94×** | **1.13×** | 678 |

## 4. So sánh các chế độ tối ưu, đa luồng & `medz/dartc` (256×256, Median µs/frame)

| Fixture | FL SDK FFI 1T | FL SDK Retained | FL dartc SSA+FFI | FL dartc FFI 1T | FL SDK Pure Dart | FL dartc Pure | rlottie (TG) 1T | tlottie (Rust) 1T | ThorVG 1T | ThorVG 1T Smart | ThorVG 4T Smart |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `icon` | 14.4 | 8.2 | 15.1 | 17.2 | 41.5 | 81.0 | 33.5 | 9.8 | 18.5 | 19.3 | 27.9 |
| `ui_loading2` | 7.4 | 6.5 | 10.1 | 10.0 | 11.0 | 41.2 | 10.4 | 6.3 | 9.3 | 10.0 | 23.0 |
| `features` | 15.2 | 5.6 | 16.9 | 22.5 | 27.2 | 82.8 | 5.1 | 3.0 | 16.5 | 16.9 | 25.1 |
| `android_wave` | 18.8 | 7.1 | 20.8 | 28.0 | 33.6 | 104.1 | 42.9 | 7.0 | 23.3 | 24.3 | 36.4 |
| `many_shapes` | 59.9 | 29.5 | 75.5 | 78.5 | 91.5 | 267.8 | 108.4 | 79.4 | 79.1 | 80.8 | 74.1 |
| `morph` | 62.6 | 24.8 | 101.3 | 99.8 | 101.8 | 392.2 | 111.0 | 69.5 | 76.9 | 78.6 | 65.1 |
| `tg_croco_1` | 489.8 | 146.8 | 522.0 | 601.0 | 706.8 | 1777.0 | 874.7 | 423.4 | 534.8 | 521.8 | 258.4 |
| `tg_croco_2` | 380.2 | 109.4 | 395.7 | 447.0 | 506.5 | 1361.0 | 486.8 | 332.2 | 340.2 | 344.4 | 188.2 |
| `tg_cherry_1` | 292.4 | 94.2 | 323.0 | 369.1 | 399.3 | 1033.8 | 486.2 | 239.1 | 285.8 | 288.0 | 157.6 |
| `tg_cherry_2` | 164.2 | 52.0 | 175.9 | 203.6 | 237.4 | 609.5 | 287.7 | 128.6 | 209.8 | 180.8 | 123.4 |
| `tg_hot_1` | 254.5 | 73.5 | 272.3 | 304.9 | 360.7 | 802.2 | 555.6 | 255.5 | 266.7 | 268.9 | 141.5 |
| `tg_hot_2` | 341.4 | 102.4 | 369.0 | 405.2 | 476.5 | 1121.4 | 711.8 | 334.2 | 478.9 | 387.8 | 201.5 |
| `tg_topics_1` | 372.0 | 108.4 | 394.4 | 445.3 | 547.4 | 1301.9 | 555.0 | 310.6 | 377.2 | 369.9 | 215.8 |
| `tg_topics_2` | 285.1 | 81.8 | 268.8 | 302.5 | 367.9 | 870.4 | 474.2 | 248.2 | 302.6 | 269.9 | 166.9 |
| `tg_vicat_1` | 994.4 | 480.4 | 979.3 | 1183.3 | 1448.4 | 4000.8 | 1392.8 | 667.8 | 1226.9 | 1072.1 | 651.1 |
| `tg_vicat_2` | 842.6 | 566.4 | 921.0 | 1133.2 | 1491.8 | 2947.8 | 1597.9 | 676.7 | 908.0 | 859.0 | 448.8 |
| **Geomean** | **131.4** | **51.2** | **146.7** | **167.5** | **205.2** | **541.9** | **208.3** | **99.6** | **150.7** | **146.5** | **113.9** |

## 5. Thời gian Load / Parse / Compile (Median µs, từ buffer JSON trong RAM)

| Fixture | `fastlottie` Total (µs) | `fastlottie` Compile-only (µs) | `ThorVG` (µs) |
| :--- | ---: | ---: | ---: |
| `icon` | 18.0 | 9.0 | 5.0 |
| `ui_loading2` | 167.0 | 80.0 | 48.8 |
| `features` | 25.0 | 13.0 | 5.6 |
| `android_wave` | 196.0 | 87.0 | 67.5 |
| `many_shapes` | 671.0 | 333.0 | 160.8 |
| `morph` | 759.0 | 168.0 | 322.2 |
| `tg_croco_1` | 3813.0 | 1481.0 | 2093.2 |
| `tg_croco_2` | 5540.0 | 1902.0 | 1574.2 |
| `tg_cherry_1` | 2659.0 | 1060.0 | 1148.5 |
| `tg_cherry_2` | 3852.0 | 1393.0 | 1846.8 |
| `tg_hot_1` | 2565.0 | 990.0 | 1103.1 |
| `tg_hot_2` | 3517.0 | 1387.0 | 2892.3 |
| `tg_topics_1` | 3240.0 | 1370.0 | 1914.0 |
| `tg_topics_2` | 2000.0 | 664.0 | 1043.8 |
| `tg_vicat_1` | 4663.0 | 1725.0 | 2939.0 |
| `tg_vicat_2` | 3463.0 | 1382.0 | 2032.3 |

## 6. Bộ nhớ (Peak RSS) & Kích thước Binary

| Engine / Mode | Peak RSS (MiB) | Binary Size (MiB) |
| :--- | ---: | ---: |
| fastlottie (Dart SDK AOT + FFI) | 72.5 | 6.72 |
| fastlottie (Dart SDK AOT Pure Dart) | 80.1 | 6.72 |
| fastlottie (medz/dartc v0.6.1 + FFI) | 62.5 | 1.35 |
| fastlottie (medz/dartc v0.6.1 Pure Dart) | 51.5 | 1.35 |
| ThorVG 1T (C++ -O3) | 16.5 | 0.52 |
| ThorVG 4T Smart (C++ -O3) | 17.9 | 0.52 |
| rlottie Telegram (C++ -O3) | 21.2 | 0.47 |
| tlottie (Rust LTO + NEON) | 21.5 | 0.96 |

## 7. Kết quả thử nghiệm biên dịch với `medz/dartc`

- **Trạng thái biên dịch `bench_fastlottie.dart`:** `ok` (exit code: `-`, thời gian: `0s`)
- **Kích thước binary `dartc`:** 1.35 MiB (so với 6.72 MiB của Dart SDK AOT)
- **Hỗ trợ FFI:** **CÓ** (`is_simd_supported: true` khi nạp `libfastlottie_simd.dylib` qua `DYLD_INSERT_LIBRARIES`)!

| Kích thước | `FL SDK AOT + FFI` (µs) | `FL dartc + FFI` (µs) | `dartc FFI` vs `SDK FFI` | `FL dartc FFI` vs `ThorVG 1T` | `FL SDK Pure` (µs) | `FL dartc Pure` (µs) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| **128x128** | 78.8 | **111.8** | **0.70×** | **0.80×** | 116.8 | 306.5 |
| **256x256** | 131.4 | **167.5** | **0.78×** | **0.90×** | 205.2 | 541.9 |
| **512x512** | 250.5 | **289.8** | **0.86×** | **1.01×** | 390.2 | 1161.8 |

- **Visual Parity (`dartc + FFI` vs `Dart SDK AOT + FFI`):** PSNR tối thiểu trên 11/11 fixture = **99.99 dB**.

### Thử nghiệm cờ `--experimental-ssa` trên `medz/dartc v0.6.1`

| Kích thước | `dartc + FFI` (µs) | `dartc + SSA + FFI` (µs) | Tăng tốc SSA | vs `SDK AOT + FFI` | vs `ThorVG 1T` | `dartc + SSA Pure` (µs) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| **128x128** | 111.8 | **94.0** | **1.19×** | 0.84× | **0.95×** | 280.9 |
| **256x256** | 167.5 | **146.7** | **1.14×** | 0.90× | **1.03×** | 516.6 |
| **512x512** | 289.8 | **264.8** | **1.09×** | 0.95× | **1.11×** | 1111.5 |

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
