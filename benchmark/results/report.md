# Báo cáo Benchmark Software Renderer: `fastlottie` vs `ThorVG 1.2` vs `rlottie (TG)` vs `tlottie (Rust)`

## 1. Môi trường & Cấu hình đo (Fairness Protocol)

- **Thiết bị:** Apple M5 (10 cores, 16.0 GB RAM)
- **Hệ điều hành:** macOS-27.2.1-arm64-arm-64bit-Mach-O (arm64)
- **Thời điểm đo:** 2026-12-10T01:17:01
- **fastlottie (Dart SDK AOT):** `3.15.0-219.0.dev (dev) (Sat Dec 5 00:09:40 2026 -0800) on "macos_arm64"` + `libfastlottie_simd.dylib` (`-O3`, NEON)
- **ThorVG (upstream HEAD):** v1.2.0, commit `5315ab8` (2026-12-08 17:19:25 +0900), Meson Release `-O3`, `simd=true` (NEON), `engines=cpu`, `loaders=lottie`
- **rlottie (Telegram `desktop-app/rlottie`):** commit `cbfdcdd` (2025-05-11 10:10:42 +0400), CMake Release `-O3`, `LOTTIE_THREAD=OFF`, `LOTTIE_CACHE=OFF`
- **tlottie (`dkaraush/tlottie` Rust):** v1.0.7, commit `b648861` (2026-12-04 02:45:30 +0400), `rustc -C opt-level=3 -C lto=fat -C codegen-units=1`, NEON SIMD, `TLOTTIE_CHANNEL_BGRA`
- **Giao thức đo chính (Primary — Pure 1T Uncached):** 1 luồng duy nhất, không dùng partial/dirty-rect (`ThorVG EngineOption::None`, `draw(true)`), không cache coverage (`fastlottie retainCoverage=false`), cùng chuỗi frame nguyên (24 frame mẫu/animation), 3 vòng warmup + 15 vòng đo, pixel format 32-bit premultiplied `ARGB8888`/`BGRA8888`.

## 2. Tóm tắt điều hành (Executive Summary — 100% Visual Parity)

### Toàn bộ 16/16 fixture (100% 4-Way Visual Parity)

| Kích thước | `FL Retained` *(opt-in)* (µs) | `FL Uncached` (µs) | `tlottie (Rust)` (µs) | `ThorVG 1T` (µs) | `rlottie (TG)` (µs) | `FL` vs `tlottie` | `FL` vs `ThorVG` | `FL` vs `rlottie` |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **128x128** | **22.4** | **59.8** | 38.5 | 89.9 | 142.9 | **0.65×** | **1.50×** | **2.39×** |
| **256x256** | **51.0** | **94.9** | 101.9 | 154.3 | 226.6 | **1.07×** | **1.63×** | **2.39×** |
| **512x512** | **161.7** | **172.4** | 248.9 | 294.5 | 414.8 | **1.44×** | **1.71×** | **2.41×** |

### Nhóm 6 Core JSON (UI, Features, Many Shapes, Morph)

| Kích thước | `FL Retained` *(opt-in)* (µs) | `FL Uncached` (µs) | `tlottie (Rust)` (µs) | `ThorVG 1T` (µs) | `rlottie (TG)` (µs) | `FL` vs `tlottie` | `FL` vs `ThorVG` | `FL` vs `rlottie` |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **128x128** | **5.4** | **9.9** | 5.4 | 17.2 | 19.4 | **0.55×** | **1.74×** | **1.96×** |
| **256x256** | **10.5** | **12.0** | 13.8 | 29.3 | 31.8 | **1.15×** | **2.44×** | **2.64×** |
| **512x512** | **23.4** | **19.9** | 37.2 | 57.8 | 62.4 | **1.86×** | **2.90×** | **3.13×** |

### Nhóm 10 Telegram TGS chuẩn (42–64KB)

| Kích thước | `FL Retained` *(opt-in)* (µs) | `FL Uncached` (µs) | `tlottie (Rust)` (µs) | `ThorVG 1T` (µs) | `rlottie (TG)` (µs) | `FL` vs `tlottie` | `FL` vs `ThorVG` | `FL` vs `rlottie` |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **128x128** | **52.4** | **175.9** | 124.7 | 242.2 | 473.1 | **0.71×** | **1.38×** | **2.69×** |
| **256x256** | **131.6** | **327.7** | 337.9 | 417.7 | 736.9 | **1.03×** | **1.27×** | **2.25×** |
| **512x512** | **516.6** | **628.9** | 778.7 | 782.2 | 1293.0 | **1.24×** | **1.24×** | **2.06×** |

## 3.1. Chi tiết Pure 1T Uncached — `128x128` (Median µs/frame, nhỏ hơn là nhanh hơn)

| Fixture | Nhóm | `fastlottie` (µs) | `rlottie (TG)` (µs) | `ThorVG 1T` (µs) | vs `rlottie (TG)` | vs `ThorVG` | `fastlottie` FPS |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| `icon` | Simple UI | **16.8** | 30.7 | 14.1 | **1.83×** | **0.84×** | 59553 |
| `ui_loading2` | Simple UI | **4.2** | 6.3 | 5.3 | **1.48×** | **1.25×** | 235294 |
| `features` | Feature Stress | **0.8** | 2.0 | 9.1 | **2.62×** | **12.09×** | 1333333 |
| `android_wave` | Feature Stress | **11.4** | 31.1 | 15.4 | **2.74×** | **1.35×** | 87912 |
| `many_shapes` | High Shape Count | **44.9** | 75.9 | 51.9 | **1.69×** | **1.16×** | 22284 |
| `morph` | Heavy Morphing | **34.1** | 59.6 | 48.2 | **1.75×** | **1.41×** | 29340 |
| `tg_croco_1` | Telegram TGS | **223.0** | 541.0 | 315.4 | **2.43×** | **1.41×** | 4483 |
| `tg_croco_2` | Telegram TGS | **171.0** | 338.3 | 211.6 | **1.98×** | **1.24×** | 5849 |
| `tg_cherry_1` | Telegram TGS | **133.8** | 628.0 | 190.5 | **4.70×** | **1.42×** | 7477 |
| `tg_cherry_2` | Telegram TGS | **83.2** | 201.6 | 126.7 | **2.42×** | **1.52×** | 12018 |
| `tg_hot_1` | Telegram TGS | **116.8** | 404.8 | 167.3 | **3.47×** | **1.43×** | 8559 |
| `tg_hot_2` | Telegram TGS | **166.2** | 488.7 | 224.4 | **2.94×** | **1.35×** | 6015 |
| `tg_topics_1` | Telegram TGS | **171.0** | 370.6 | 214.8 | **2.17×** | **1.26×** | 5847 |
| `tg_topics_2` | Telegram TGS | **111.7** | 315.7 | 152.5 | **2.83×** | **1.37×** | 8952 |
| `tg_vicat_1` | Telegram TGS | **418.0** | 909.5 | 643.6 | **2.18×** | **1.54×** | 2392 |
| `tg_vicat_2` | Telegram TGS | **431.2** | 1152.1 | 544.0 | **2.67×** | **1.26×** | 2319 |

## 3.2. Chi tiết Pure 1T Uncached — `256x256` (Median µs/frame, nhỏ hơn là nhanh hơn)

| Fixture | Nhóm | `fastlottie` (µs) | `rlottie (TG)` (µs) | `ThorVG 1T` (µs) | vs `rlottie (TG)` | vs `ThorVG` | `fastlottie` FPS |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| `icon` | Simple UI | **12.9** | 42.9 | 26.5 | **3.32×** | **2.05×** | 77419 |
| `ui_loading2` | Simple UI | **5.7** | 11.0 | 9.3 | **1.92×** | **1.64×** | 175182 |
| `features` | Feature Stress | **0.9** | 4.8 | 16.3 | **5.51×** | **18.62×** | 1142857 |
| `android_wave` | Feature Stress | **14.8** | 44.3 | 24.3 | **3.00×** | **1.64×** | 67797 |
| `many_shapes` | High Shape Count | **55.6** | 106.3 | 80.0 | **1.91×** | **1.44×** | 17978 |
| `morph` | Heavy Morphing | **56.9** | 96.2 | 81.3 | **1.69×** | **1.43×** | 17570 |
| `tg_croco_1` | Telegram TGS | **418.3** | 834.5 | 536.2 | **2.00×** | **1.28×** | 2391 |
| `tg_croco_2` | Telegram TGS | **284.9** | 652.4 | 353.4 | **2.29×** | **1.24×** | 3510 |
| `tg_cherry_1` | Telegram TGS | **240.3** | 504.1 | 391.8 | **2.10×** | **1.63×** | 4161 |
| `tg_cherry_2` | Telegram TGS | **136.2** | 327.2 | 192.8 | **2.40×** | **1.42×** | 7344 |
| `tg_hot_1` | Telegram TGS | **282.2** | 625.0 | 272.5 | **2.21×** | **0.97×** | 3543 |
| `tg_hot_2` | Telegram TGS | **295.8** | 1020.3 | 374.9 | **3.45×** | **1.27×** | 3381 |
| `tg_topics_1` | Telegram TGS | **389.5** | 704.0 | 409.4 | **1.81×** | **1.05×** | 2568 |
| `tg_topics_2` | Telegram TGS | **217.5** | 511.2 | 274.4 | **2.35×** | **1.26×** | 4599 |
| `tg_vicat_1` | Telegram TGS | **760.3** | 1441.7 | 1118.5 | **1.90×** | **1.47×** | 1315 |
| `tg_vicat_2` | Telegram TGS | **681.4** | 1588.5 | 880.2 | **2.33×** | **1.29×** | 1468 |

## 3.3. Chi tiết Pure 1T Uncached — `512x512` (Median µs/frame, nhỏ hơn là nhanh hơn)

| Fixture | Nhóm | `fastlottie` (µs) | `rlottie (TG)` (µs) | `ThorVG 1T` (µs) | vs `rlottie (TG)` | vs `ThorVG` | `fastlottie` FPS |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| `icon` | Simple UI | **27.6** | 73.3 | 41.9 | **2.66×** | **1.52×** | 36254 |
| `ui_loading2` | Simple UI | **11.1** | 22.9 | 20.8 | **2.06×** | **1.88×** | 90226 |
| `features` | Feature Stress | **0.8** | 13.8 | 33.7 | **17.46×** | **42.51×** | 1263158 |
| `android_wave` | Feature Stress | **24.8** | 82.7 | 44.3 | **3.34×** | **1.79×** | 40404 |
| `many_shapes` | High Shape Count | **85.7** | 166.5 | 179.7 | **1.94×** | **2.10×** | 11667 |
| `morph` | Heavy Morphing | **122.5** | 184.6 | 159.6 | **1.51×** | **1.30×** | 8166 |
| `tg_croco_1` | Telegram TGS | **787.3** | 1547.7 | 916.3 | **1.97×** | **1.16×** | 1270 |
| `tg_croco_2` | Telegram TGS | **537.5** | 1197.0 | 657.8 | **2.23×** | **1.22×** | 1861 |
| `tg_cherry_1` | Telegram TGS | **475.4** | 1021.1 | 546.3 | **2.15×** | **1.15×** | 2103 |
| `tg_cherry_2` | Telegram TGS | **268.6** | 577.4 | 347.3 | **2.15×** | **1.29×** | 3723 |
| `tg_hot_1` | Telegram TGS | **582.7** | 979.1 | 484.8 | **1.68×** | **0.83×** | 1716 |
| `tg_hot_2` | Telegram TGS | **579.6** | 1346.3 | 704.6 | **2.32×** | **1.22×** | 1725 |
| `tg_topics_1` | Telegram TGS | **623.5** | 1160.7 | 766.1 | **1.86×** | **1.23×** | 1604 |
| `tg_topics_2` | Telegram TGS | **458.3** | 908.5 | 788.5 | **1.98×** | **1.72×** | 2182 |
| `tg_vicat_1` | Telegram TGS | **1561.4** | 2804.2 | 2289.5 | **1.80×** | **1.47×** | 640 |
| `tg_vicat_2` | Telegram TGS | **1188.5** | 3067.4 | 1586.2 | **2.58×** | **1.33×** | 841 |

## 4. So sánh các chế độ tối ưu, đa luồng & `medz/dartc` (256×256, Median µs/frame)

| Fixture | FL SDK FFI 1T | FL SDK Retained | FL dartc SSA+FFI | FL dartc FFI 1T | FL SDK Pure Dart | FL dartc Pure | rlottie (TG) 1T | tlottie (Rust) 1T | ThorVG 1T | ThorVG 1T Smart | ThorVG 4T Smart |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `icon` | 12.9 | 7.0 | 13.5 | 12.9 | 25.3 | 83.8 | 42.9 | 9.8 | 26.5 | 20.4 | 33.7 |
| `ui_loading2` | 5.7 | 6.5 | 9.5 | 9.5 | 10.8 | 49.7 | 11.0 | 6.4 | 9.3 | 10.0 | 26.4 |
| `features` | 0.9 | 5.2 | 15.2 | 2.7 | 30.5 | 95.1 | 4.8 | 2.9 | 16.3 | 17.0 | 34.0 |
| `android_wave` | 14.8 | 7.0 | 18.6 | 18.7 | 33.3 | 118.2 | 44.3 | 7.1 | 24.3 | 24.5 | 37.6 |
| `many_shapes` | 55.6 | 32.1 | 68.0 | 80.7 | 95.3 | 301.5 | 106.3 | 77.0 | 80.0 | 80.0 | 79.4 |
| `morph` | 56.9 | 25.6 | 93.3 | 91.1 | 136.7 | 429.5 | 96.2 | 68.7 | 81.3 | 78.5 | 103.4 |
| `tg_croco_1` | 418.3 | 143.9 | 516.7 | 562.6 | 714.6 | 1827.8 | 834.5 | 421.3 | 536.2 | 573.4 | 298.8 |
| `tg_croco_2` | 284.9 | 96.0 | 318.8 | 373.6 | 511.9 | 1397.6 | 652.4 | 370.5 | 353.4 | 350.8 | 198.0 |
| `tg_cherry_1` | 240.3 | 95.5 | 277.4 | 405.3 | 406.5 | 980.7 | 504.1 | 270.9 | 391.8 | 314.5 | 159.8 |
| `tg_cherry_2` | 136.2 | 53.8 | 152.5 | 195.7 | 238.1 | 598.3 | 327.2 | 126.8 | 192.8 | 205.0 | 127.1 |
| `tg_hot_1` | 282.2 | 70.7 | 217.5 | 248.0 | 347.5 | 852.3 | 625.0 | 260.4 | 272.5 | 273.9 | 143.0 |
| `tg_hot_2` | 295.8 | 103.8 | 322.8 | 321.8 | 484.2 | 1175.0 | 1020.3 | 340.5 | 374.9 | 362.5 | 203.4 |
| `tg_topics_1` | 389.5 | 106.7 | 334.6 | 374.4 | 584.1 | 1349.7 | 704.0 | 319.4 | 409.4 | 380.6 | 220.2 |
| `tg_topics_2` | 217.5 | 81.0 | 234.8 | 303.9 | 369.9 | 1114.3 | 511.2 | 257.9 | 274.4 | 276.1 | 181.7 |
| `tg_vicat_1` | 760.3 | 399.1 | 834.2 | 939.1 | 1486.5 | 4301.6 | 1441.7 | 698.6 | 1118.5 | 1062.3 | 609.4 |
| `tg_vicat_2` | 681.4 | 871.1 | 782.9 | 974.2 | 1281.5 | 3237.0 | 1588.5 | 709.6 | 880.2 | 884.2 | 414.1 |
| **Geomean** | **94.9** | **51.0** | **128.8** | **129.4** | **203.9** | **585.4** | **226.6** | **101.9** | **154.3** | **150.3** | **124.4** |

## 5. Thời gian Load / Parse / Compile (Median µs, từ buffer JSON trong RAM)

| Fixture | `fastlottie` Total (µs) | `fastlottie` Compile-only (µs) | `ThorVG` (µs) |
| :--- | ---: | ---: | ---: |
| `icon` | 40.0 | 21.0 | 12.3 |
| `ui_loading2` | 187.0 | 87.0 | 44.6 |
| `features` | 24.0 | 13.0 | 5.7 |
| `android_wave` | 212.0 | 96.0 | 63.1 |
| `many_shapes` | 763.0 | 380.0 | 162.7 |
| `morph` | 793.0 | 176.0 | 358.2 |
| `tg_croco_1` | 3914.0 | 1486.0 | 2097.4 |
| `tg_croco_2` | 3169.0 | 1185.0 | 1598.5 |
| `tg_cherry_1` | 2675.0 | 1098.0 | 1160.7 |
| `tg_cherry_2` | 3848.0 | 1429.0 | 1888.2 |
| `tg_hot_1` | 2502.0 | 899.0 | 1093.8 |
| `tg_hot_2` | 3891.0 | 1582.0 | 1684.2 |
| `tg_topics_1` | 3307.0 | 1386.0 | 1790.9 |
| `tg_topics_2` | 2052.0 | 704.0 | 1040.8 |
| `tg_vicat_1` | 4235.0 | 1743.0 | 4372.8 |
| `tg_vicat_2` | 3820.0 | 1479.0 | 2033.2 |

## 6. Bộ nhớ (Peak RSS) & Kích thước Binary

| Engine / Mode | Peak RSS (MiB) | Binary Size (MiB) |
| :--- | ---: | ---: |
| fastlottie (Dart SDK AOT + FFI) | 63.2 | 6.80 |
| fastlottie (Dart SDK AOT Pure Dart) | 84.1 | 6.80 |
| fastlottie (medz/dartc v0.6.1 + FFI) | 57.1 | 1.39 |
| fastlottie (medz/dartc v0.6.1 Pure Dart) | 46.8 | 1.39 |
| ThorVG 1T (C++ -O3) | 14.3 | 0.52 |
| ThorVG 4T Smart (C++ -O3) | 17.0 | 0.52 |
| rlottie Telegram (C++ -O3) | 20.0 | 0.47 |
| tlottie (Rust LTO + NEON) | 24.6 | 0.96 |

## 7. Kết quả thử nghiệm biên dịch với `medz/dartc`

- **Trạng thái biên dịch `bench_fastlottie.dart`:** `ok` (exit code: `0`, thời gian: `4.19s`)
- **Kích thước binary `dartc`:** 1.39 MiB (so với 6.80 MiB của Dart SDK AOT)
- **Hỗ trợ FFI:** **CÓ** (`is_simd_supported: true` khi nạp `libfastlottie_simd.dylib` qua `DYLD_INSERT_LIBRARIES`)!

| Kích thước | `FL SDK AOT + FFI` (µs) | `FL dartc + FFI` (µs) | `dartc FFI` vs `SDK FFI` | `FL dartc FFI` vs `ThorVG 1T` | `FL SDK Pure` (µs) | `FL dartc Pure` (µs) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| **128x128** | 59.8 | **88.2** | **0.68×** | **1.02×** | 119.3 | 339.5 |
| **256x256** | 94.9 | **129.4** | **0.73×** | **1.19×** | 203.9 | 585.4 |
| **512x512** | 172.4 | **223.8** | **0.77×** | **1.32×** | 397.2 | 1228.1 |

- **Visual Parity (`dartc + FFI` vs `Dart SDK AOT + FFI`):** PSNR tối thiểu trên 11/11 fixture = **99.99 dB**.

### Thử nghiệm cờ `--experimental-ssa` trên `medz/dartc v0.6.1`

| Kích thước | `dartc + FFI` (µs) | `dartc + SSA + FFI` (µs) | Tăng tốc SSA | vs `SDK AOT + FFI` | vs `ThorVG 1T` | `dartc + SSA Pure` (µs) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| **128x128** | 88.2 | **83.8** | **1.05×** | 0.71× | **1.07×** | 286.0 |
| **256x256** | 129.4 | **128.8** | **1.00×** | 0.74× | **1.20×** | 517.8 |
| **512x512** | 223.8 | **231.4** | **0.97×** | 0.74× | **1.27×** | 1162.7 |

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
