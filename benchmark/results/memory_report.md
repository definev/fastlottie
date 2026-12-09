# Báo cáo Benchmark Memory Chuẩn: `fastlottie` vs `ThorVG 1.2` vs `rlottie (TG)` vs `tlottie (Rust)`

## 1. Giao thức đo & Công bằng đa ngôn ngữ (Cross-Language Fairness Protocol)

- **Thiết bị:** Apple M5 (10 cores, 16.0 GB RAM) — `macOS-27.2.1-arm64-arm-64bit-Mach-O`
- **Thời điểm đo:** `2026-12-10T01:24:49`
- **Corpus chuẩn:** 16 fixtures giống 100% bộ đo tốc độ `run_benchmark.py` (6 Core JSON + 10 Telegram TGS 42–64 KB), 25 frame liên tiếp `f → f+1`, 3 vòng render, 1 luồng (`1T`), BGRA8888/ARGB8888 32-bit.
- **3 lớp chỉ số đồng nhất OS syscall (process cô lập hoàn toàn cho từng cấu hình):**
  1. **Primary — `phys_footprint`** (`task_vm_info` + `/usr/bin/time -l` `peak memory footprint`): chỉ số iOS/macOS Jetsam thực tế.
  2. **Net Engine Memory (`Peak − T0`)**: trừ đi nền process/VM sau khi đọc JSON bytes (`T0`) để tách riêng RAM của Lottie engine khỏi Dart AOT VM.
  3. **Marginal Slope (`KB / animation`)**: hồi quy tuyến tính qua `N = 1, 8, 16, 32` instance sống đồng thời — triệt tiêu **100%** chi phí cố định của VM/binary.
  4. **Native C-Heap & Leak Audit (`malloc_zone_statistics`)**: đo trực tiếp heap C/C++/Rust trước/sau `compile`, `render`, và `dispose`.

## 2. Tóm tắt điều hành (Executive Summary)

### 2.1. W3 — Chi phí RAM biên trên mỗi Animation (`tg_vicat_2` @ `256×256`, `N = 1, 8, 16, 32`)

> Triệt tiêu 100% overhead cố định của Dart VM / binary. Nhỏ hơn = tiết kiệm RAM hơn khi nhiều animation cùng sống (chat list / sticker picker).

| Engine | Slope `phys_footprint` / anim | Slope Scene Graph (`T1`) / anim | `N = 1` Peak | `N = 16` Peak | `N = 32` Peak |
| :--- | ---: | ---: | ---: | ---: | ---: |
| **fastlottie (Session)** | **1,456.9 KB** | 1,258.5 KB | 13.00 MB | 49.30 MB | 58.39 MB |
| **fastlottie (Workspace)** | **1,472.7 KB** | 1,278.6 KB | 12.98 MB | 49.22 MB | 58.44 MB |
| **ThorVG 1.2 (1T)** | **1,765.5 KB** | 425.5 KB | 9.16 MB | 32.66 MB | 61.72 MB |
| **ThorVG 1.2 (Smart)** | **1,766.4 KB** | 415.1 KB | 9.16 MB | 32.77 MB | 61.73 MB |
| **rlottie (TG 1T)** | **3,192.9 KB** | 573.4 KB | 7.27 MB | 54.09 MB | 103.92 MB |
| **tlottie (Rust 1T)** | **3,810.6 KB** | 893.8 KB | 7.78 MB | 63.75 MB | 123.20 MB |

### 2.2. W2 — Multi-Fixture Chat List (16 animation sống đồng thời trong RAM, 1 canvas/workspace dùng chung)

#### Độ phân giải `128×128`

| Engine | Peak Footprint (Total) | Baseline `T0` | **Net Engine Peak (`Peak − T0`)** | Scene Graph (`T1 − T0`) | Working Set (`T2 − T1`) | C-Heap (`T2 − T0`) | Post-Dispose Leak (`T3_c − T0_c`) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **fastlottie (Session)** | 33.31 MB | 10.06 MB | **23.25 MB** | 20.70 MB | 2.55 MB | 833.6 KB | 43.4 KB |
| **fastlottie (Workspace)** | 33.34 MB | 10.06 MB | **23.28 MB** | 20.70 MB | 2.58 MB | 897.6 KB | 43.4 KB |
| **ThorVG 1.2 (1T)** | 20.44 MB | 7.83 MB | **12.61 MB** | 4.56 MB | 8.03 MB | 11,935.2 KB | 96.0 KB |
| **ThorVG 1.2 (Smart)** | 19.80 MB | 7.17 MB | **12.62 MB** | 4.59 MB | 8.00 MB | 11,927.5 KB | 96.0 KB |
| **rlottie (TG 1T)** | 18.02 MB | 7.11 MB | **10.91 MB** | 7.17 MB | 3.72 MB | 9,594.5 KB | 217.6 KB |
| **tlottie (Rust 1T)** | 39.33 MB | 8.08 MB | **31.25 MB** | 9.16 MB | 22.09 MB | 30,274.4 KB | 144.0 KB |

#### Độ phân giải `256×256`

| Engine | Peak Footprint (Total) | Baseline `T0` | **Net Engine Peak (`Peak − T0`)** | Scene Graph (`T1 − T0`) | Working Set (`T2 − T1`) | C-Heap (`T2 − T0`) | Post-Dispose Leak (`T3_c − T0_c`) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **fastlottie (Session)** | 34.47 MB | 10.06 MB | **24.41 MB** | 20.67 MB | 3.73 MB | 1,904.8 KB | 45.3 KB |
| **fastlottie (Workspace)** | 34.69 MB | 10.00 MB | **24.69 MB** | 20.72 MB | 3.97 MB | 2,160.2 KB | 44.7 KB |
| **ThorVG 1.2 (1T)** | 22.25 MB | 7.17 MB | **15.08 MB** | 4.55 MB | 10.52 MB | 14,786.4 KB | 96.0 KB |
| **ThorVG 1.2 (Smart)** | 22.33 MB | 7.20 MB | **15.13 MB** | 4.53 MB | 10.58 MB | 14,793.0 KB | 96.0 KB |
| **rlottie (TG 1T)** | 22.33 MB | 7.09 MB | **15.23 MB** | 7.20 MB | 8.03 MB | 13,642.8 KB | 219.7 KB |
| **tlottie (Rust 1T)** | 43.67 MB | 7.11 MB | **36.56 MB** | 9.16 MB | 27.41 MB | 36,948.3 KB | 160.0 KB |

#### Độ phân giải `512×512`

| Engine | Peak Footprint (Total) | Baseline `T0` | **Net Engine Peak (`Peak − T0`)** | Scene Graph (`T1 − T0`) | Working Set (`T2 − T1`) | C-Heap (`T2 − T0`) | Post-Dispose Leak (`T3_c − T0_c`) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **fastlottie (Session)** | 39.89 MB | 10.13 MB | **29.77 MB** | 20.67 MB | 9.09 MB | 6,035.0 KB | 44.0 KB |
| **fastlottie (Workspace)** | 40.27 MB | 10.14 MB | **30.13 MB** | 20.69 MB | 9.44 MB | 7,061.0 KB | 45.9 KB |
| **ThorVG 1.2 (1T)** | 28.92 MB | 8.36 MB | **20.56 MB** | 4.62 MB | 15.92 MB | 22,267.6 KB | 96.0 KB |
| **ThorVG 1.2 (Smart)** | 27.80 MB | 7.20 MB | **20.59 MB** | 4.58 MB | 16.00 MB | 22,282.0 KB | 96.0 KB |
| **rlottie (TG 1T)** | 36.13 MB | 7.11 MB | **29.02 MB** | 7.52 MB | 21.47 MB | 26,736.6 KB | 219.7 KB |
| **tlottie (Rust 1T)** | 51.42 MB | 7.09 MB | **44.33 MB** | 9.20 MB | 35.13 MB | 29,108.6 KB | 128.0 KB |

## 3. W1 — Single Animation (`1×` cô lập cho từng nhóm tiêu biểu)

### Độ phân giải `256×256` — Net Engine Peak (`Peak − T0`) & Total Footprint

| Fixture | fastlottie (Session) | fastlottie (Workspace) | ThorVG 1.2 (1T) | ThorVG 1.2 (Smart) | rlottie (TG 1T) | tlottie (Rust 1T) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| `icon` | **0.73 MB** *(tot 6.67 MB)* | **0.94 MB** *(tot 6.92 MB)* | **7.91 MB** *(tot 9.16 MB)* | **7.92 MB** *(tot 9.16 MB)* | **0.50 MB** *(tot 1.67 MB)* | **1.81 MB** *(tot 2.98 MB)* |
| `many_shapes` | **2.66 MB** *(tot 8.58 MB)* | **2.94 MB** *(tot 8.95 MB)* | **7.75 MB** *(tot 9.16 MB)* | **7.75 MB** *(tot 9.16 MB)* | **0.97 MB** *(tot 2.30 MB)* | **4.16 MB** *(tot 5.48 MB)* |
| `morph` | **1.77 MB** *(tot 7.81 MB)* | **2.03 MB** *(tot 8.11 MB)* | **7.33 MB** *(tot 9.16 MB)* | **7.34 MB** *(tot 9.16 MB)* | **0.83 MB** *(tot 2.58 MB)* | **1.78 MB** *(tot 3.53 MB)* |
| `tg_croco_1` | **6.44 MB** *(tot 12.78 MB)* | **6.64 MB** *(tot 13.03 MB)* | **6.38 MB** *(tot 9.16 MB)* | **6.36 MB** *(tot 9.16 MB)* | **2.78 MB** *(tot 5.50 MB)* | **3.89 MB** *(tot 6.61 MB)* |
| `tg_hot_1` | **3.58 MB** *(tot 9.81 MB)* | **3.81 MB** *(tot 10.11 MB)* | **7.13 MB** *(tot 9.16 MB)* | **7.11 MB** *(tot 9.16 MB)* | **1.81 MB** *(tot 3.78 MB)* | **3.33 MB** *(tot 5.30 MB)* |
| `tg_vicat_2` | **6.70 MB** *(tot 13.05 MB)* | **6.73 MB** *(tot 13.06 MB)* | **6.36 MB** *(tot 9.16 MB)* | **6.36 MB** *(tot 9.16 MB)* | **4.44 MB** *(tot 7.16 MB)* | **5.11 MB** *(tot 7.83 MB)* |

### Độ phân giải `512×512` — Net Engine Peak (`Peak − T0`) & Total Footprint

| Fixture | fastlottie (Session) | fastlottie (Workspace) | ThorVG 1.2 (1T) | ThorVG 1.2 (Smart) | rlottie (TG 1T) | tlottie (Rust 1T) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| `icon` | **1.98 MB** *(tot 7.89 MB)* | **2.98 MB** *(tot 8.97 MB)* | **7.91 MB** *(tot 9.16 MB)* | **7.92 MB** *(tot 9.16 MB)* | **1.41 MB** *(tot 2.58 MB)* | **2.30 MB** *(tot 3.47 MB)* |
| `many_shapes` | **3.45 MB** *(tot 9.42 MB)* | **4.45 MB** *(tot 10.48 MB)* | **7.77 MB** *(tot 9.16 MB)* | **7.75 MB** *(tot 9.16 MB)* | **1.92 MB** *(tot 3.23 MB)* | **5.34 MB** *(tot 6.67 MB)* |
| `morph` | **2.95 MB** *(tot 9.02 MB)* | **3.94 MB** *(tot 10.02 MB)* | **7.34 MB** *(tot 9.16 MB)* | **7.34 MB** *(tot 9.16 MB)* | **1.62 MB** *(tot 3.38 MB)* | **2.06 MB** *(tot 3.81 MB)* |
| `tg_croco_1` | **8.44 MB** *(tot 14.81 MB)* | **9.41 MB** *(tot 15.80 MB)* | **6.39 MB** *(tot 9.16 MB)* | **6.36 MB** *(tot 9.16 MB)* | **4.00 MB** *(tot 6.72 MB)* | **5.09 MB** *(tot 7.81 MB)* |
| `tg_hot_1` | **5.08 MB** *(tot 11.30 MB)* | **6.05 MB** *(tot 12.38 MB)* | **7.11 MB** *(tot 9.16 MB)* | **7.13 MB** *(tot 9.16 MB)* | **2.73 MB** *(tot 4.70 MB)* | **4.52 MB** *(tot 6.48 MB)* |
| `tg_vicat_2` | **8.59 MB** *(tot 14.91 MB)* | **8.59 MB** *(tot 14.95 MB)* | **6.38 MB** *(tot 9.16 MB)* | **6.36 MB** *(tot 9.16 MB)* | **11.70 MB** *(tot 14.42 MB)* | **6.95 MB** *(tot 9.77 MB)* |

