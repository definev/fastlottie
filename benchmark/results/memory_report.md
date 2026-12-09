# Báo cáo Benchmark Memory Chuẩn: `fastlottie` vs `ThorVG 1.2` vs `rlottie (TG)` vs `tlottie (Rust)`

## 1. Giao thức đo & Công bằng đa ngôn ngữ (Cross-Language Fairness Protocol)

- **Thiết bị:** Apple M5 (10 cores, 16.0 GB RAM) — `macOS-27.2.1-arm64-arm-64bit-Mach-O`
- **Thời điểm đo:** `2026-12-09T23:34:42`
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
| **fastlottie (Session)** | **1,439.9 KB** | 1,513.4 KB | 17.05 MB | 51.91 MB | 62.30 MB |
| **fastlottie (Workspace)** | **1,471.3 KB** | 1,468.3 KB | 17.03 MB | 51.91 MB | 63.17 MB |
| **ThorVG 1.2 (1T)** | **1,769.0 KB** | 425.5 KB | 9.16 MB | 33.11 MB | 61.78 MB |
| **ThorVG 1.2 (Smart)** | **1,769.6 KB** | 429.0 KB | 9.16 MB | 33.19 MB | 61.88 MB |
| **rlottie (TG 1T)** | **3,194.9 KB** | 576.3 KB | 7.13 MB | 53.97 MB | 103.88 MB |
| **tlottie (Rust 1T)** | **3,819.2 KB** | 905.5 KB | 7.80 MB | 64.16 MB | 123.42 MB |

### 2.2. W2 — Multi-Fixture Chat List (16 animation sống đồng thời trong RAM, 1 canvas/workspace dùng chung)

#### Độ phân giải `128×128`

| Engine | Peak Footprint (Total) | Baseline `T0` | **Net Engine Peak (`Peak − T0`)** | Scene Graph (`T1 − T0`) | Working Set (`T2 − T1`) | C-Heap (`T2 − T0`) | Post-Dispose Leak (`T3_c − T0_c`) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **fastlottie (Session)** | 53.81 MB | 10.05 MB | **43.77 MB** | 36.00 MB | 7.77 MB | 982.2 KB | 37.2 KB |
| **fastlottie (Workspace)** | 53.88 MB | 10.02 MB | **43.86 MB** | 36.03 MB | 7.83 MB | 1,058.1 KB | 49.1 KB |
| **ThorVG 1.2 (1T)** | 21.33 MB | 8.58 MB | **12.75 MB** | 4.70 MB | 8.03 MB | 11,919.3 KB | 80.0 KB |
| **ThorVG 1.2 (Smart)** | 19.88 MB | 7.17 MB | **12.70 MB** | 4.69 MB | 8.00 MB | 11,915.4 KB | 96.0 KB |
| **rlottie (TG 1T)** | 18.78 MB | 7.72 MB | **11.06 MB** | 7.27 MB | 3.78 MB | 9,602.0 KB | 201.5 KB |
| **tlottie (Rust 1T)** | 39.53 MB | 8.22 MB | **31.31 MB** | 9.23 MB | 22.08 MB | 30,210.1 KB | 112.0 KB |

#### Độ phân giải `256×256`

| Engine | Peak Footprint (Total) | Baseline `T0` | **Net Engine Peak (`Peak − T0`)** | Scene Graph (`T1 − T0`) | Working Set (`T2 − T1`) | C-Heap (`T2 − T0`) | Post-Dispose Leak (`T3_c − T0_c`) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **fastlottie (Session)** | 55.17 MB | 10.02 MB | **45.16 MB** | 36.03 MB | 9.12 MB | 2,310.8 KB | 47.2 KB |
| **fastlottie (Workspace)** | 55.44 MB | 10.02 MB | **45.42 MB** | 36.00 MB | 9.42 MB | 2,566.2 KB | 46.6 KB |
| **ThorVG 1.2 (1T)** | 23.19 MB | 8.28 MB | **14.91 MB** | 4.62 MB | 10.27 MB | 14,775.1 KB | 96.0 KB |
| **ThorVG 1.2 (Smart)** | 22.45 MB | 7.41 MB | **15.05 MB** | 4.53 MB | 10.50 MB | 14,787.7 KB | 96.0 KB |
| **rlottie (TG 1T)** | 22.56 MB | 7.22 MB | **15.34 MB** | 7.14 MB | 8.19 MB | 13,641.3 KB | 219.7 KB |
| **tlottie (Rust 1T)** | 44.69 MB | 8.11 MB | **36.58 MB** | 9.17 MB | 27.41 MB | 36,948.2 KB | 160.0 KB |

#### Độ phân giải `512×512`

| Engine | Peak Footprint (Total) | Baseline `T0` | **Net Engine Peak (`Peak − T0`)** | Scene Graph (`T1 − T0`) | Working Set (`T2 − T1`) | C-Heap (`T2 − T0`) | Post-Dispose Leak (`T3_c − T0_c`) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **fastlottie (Session)** | 60.28 MB | 10.02 MB | **50.27 MB** | 36.02 MB | 14.25 MB | 6,747.3 KB | 48.4 KB |
| **fastlottie (Workspace)** | 61.30 MB | 10.02 MB | **51.28 MB** | 35.98 MB | 15.30 MB | 7,770.7 KB | 47.8 KB |
| **ThorVG 1.2 (1T)** | 28.52 MB | 7.20 MB | **21.31 MB** | 4.56 MB | 16.73 MB | 22,277.2 KB | 96.0 KB |
| **ThorVG 1.2 (Smart)** | 28.05 MB | 7.19 MB | **20.86 MB** | 4.53 MB | 16.31 MB | 22,296.7 KB | 96.0 KB |
| **rlottie (TG 1T)** | 36.02 MB | 7.34 MB | **28.67 MB** | 7.14 MB | 21.52 MB | 26,736.7 KB | 219.7 KB |
| **tlottie (Rust 1T)** | 51.86 MB | 7.56 MB | **44.30 MB** | 9.23 MB | 35.06 MB | 29,108.3 KB | 128.0 KB |

## 3. W1 — Single Animation (`1×` cô lập cho từng nhóm tiêu biểu)

### Độ phân giải `256×256` — Net Engine Peak (`Peak − T0`) & Total Footprint

| Fixture | fastlottie (Session) | fastlottie (Workspace) | ThorVG 1.2 (1T) | ThorVG 1.2 (Smart) | rlottie (TG 1T) | tlottie (Rust 1T) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| `icon` | **0.73 MB** *(tot 6.59 MB)* | **1.00 MB** *(tot 6.88 MB)* | **7.91 MB** *(tot 9.16 MB)* | **7.92 MB** *(tot 9.16 MB)* | **0.52 MB** *(tot 1.69 MB)* | **1.81 MB** *(tot 2.98 MB)* |
| `many_shapes` | **3.30 MB** *(tot 9.23 MB)* | **3.55 MB** *(tot 9.50 MB)* | **7.77 MB** *(tot 9.16 MB)* | **7.75 MB** *(tot 9.16 MB)* | **0.97 MB** *(tot 2.31 MB)* | **4.20 MB** *(tot 5.53 MB)* |
| `morph` | **1.84 MB** *(tot 7.86 MB)* | **2.06 MB** *(tot 8.13 MB)* | **7.33 MB** *(tot 9.16 MB)* | **7.33 MB** *(tot 9.16 MB)* | **0.83 MB** *(tot 2.58 MB)* | **1.80 MB** *(tot 3.55 MB)* |
| `tg_croco_1` | **11.72 MB** *(tot 17.98 MB)* | **12.25 MB** *(tot 18.53 MB)* | **5.94 MB** *(tot 9.16 MB)* | **6.38 MB** *(tot 9.16 MB)* | **2.86 MB** *(tot 5.58 MB)* | **3.70 MB** *(tot 6.42 MB)* |
| `tg_hot_1` | **5.48 MB** *(tot 11.64 MB)* | **5.69 MB** *(tot 11.89 MB)* | **7.13 MB** *(tot 9.16 MB)* | **7.11 MB** *(tot 9.16 MB)* | **1.86 MB** *(tot 3.81 MB)* | **3.38 MB** *(tot 5.34 MB)* |
| `tg_vicat_2` | **10.84 MB** *(tot 17.09 MB)* | **10.72 MB** *(tot 16.94 MB)* | **6.36 MB** *(tot 9.16 MB)* | **6.36 MB** *(tot 9.16 MB)* | **4.47 MB** *(tot 7.19 MB)* | **5.12 MB** *(tot 7.84 MB)* |

### Độ phân giải `512×512` — Net Engine Peak (`Peak − T0`) & Total Footprint

| Fixture | fastlottie (Session) | fastlottie (Workspace) | ThorVG 1.2 (1T) | ThorVG 1.2 (Smart) | rlottie (TG 1T) | tlottie (Rust 1T) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| `icon` | **2.05 MB** *(tot 7.94 MB)* | **3.03 MB** *(tot 8.86 MB)* | **7.92 MB** *(tot 9.16 MB)* | **7.92 MB** *(tot 9.16 MB)* | **1.38 MB** *(tot 2.55 MB)* | **2.36 MB** *(tot 3.53 MB)* |
| `many_shapes` | **4.12 MB** *(tot 10.08 MB)* | **5.09 MB** *(tot 11.05 MB)* | **7.70 MB** *(tot 9.16 MB)* | **7.72 MB** *(tot 9.16 MB)* | **1.92 MB** *(tot 3.23 MB)* | **5.34 MB** *(tot 6.67 MB)* |
| `morph` | **3.00 MB** *(tot 9.00 MB)* | **3.98 MB** *(tot 10.02 MB)* | **7.33 MB** *(tot 9.16 MB)* | **7.33 MB** *(tot 9.16 MB)* | **1.59 MB** *(tot 3.34 MB)* | **2.09 MB** *(tot 3.84 MB)* |
| `tg_croco_1` | **13.92 MB** *(tot 20.20 MB)* | **13.95 MB** *(tot 20.27 MB)* | **6.36 MB** *(tot 9.16 MB)* | **6.36 MB** *(tot 9.16 MB)* | **4.02 MB** *(tot 6.73 MB)* | **5.08 MB** *(tot 7.80 MB)* |
| `tg_hot_1` | **7.05 MB** *(tot 13.23 MB)* | **8.08 MB** *(tot 14.28 MB)* | **7.09 MB** *(tot 9.16 MB)* | **7.13 MB** *(tot 9.16 MB)* | **2.78 MB** *(tot 4.75 MB)* | **4.52 MB** *(tot 6.48 MB)* |
| `tg_vicat_2` | **12.28 MB** *(tot 18.53 MB)* | **12.64 MB** *(tot 18.94 MB)* | **6.36 MB** *(tot 9.16 MB)* | **6.36 MB** *(tot 9.16 MB)* | **11.73 MB** *(tot 14.44 MB)* | **6.95 MB** *(tot 9.67 MB)* |

