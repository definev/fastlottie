# Báo cáo Benchmark Memory Chuẩn: `fastlottie` vs `ThorVG 1.2` vs `rlottie (TG)` vs `tlottie (Rust)`

## 1. Giao thức đo & Công bằng đa ngôn ngữ (Cross-Language Fairness Protocol)

- **Thiết bị:** Apple M5 (10 cores, 16.0 GB RAM) — `macOS-27.2.1-arm64-arm-64bit-Mach-O`
- **Thời điểm đo:** `2026-12-09T23:53:15`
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
| **fastlottie (Session)** | **1,526.8 KB** | 1,367.4 KB | 13.02 MB | 49.80 MB | 60.11 MB |
| **fastlottie (Workspace)** | **1,522.3 KB** | 1,350.1 KB | 13.00 MB | 49.78 MB | 60.19 MB |
| **ThorVG 1.2 (1T)** | **1,766.5 KB** | 425.8 KB | 9.16 MB | 32.73 MB | 61.73 MB |
| **ThorVG 1.2 (Smart)** | **1,768.7 KB** | 413.9 KB | 9.16 MB | 32.67 MB | 61.78 MB |
| **rlottie (TG 1T)** | **3,198.9 KB** | 577.1 KB | 7.00 MB | 54.00 MB | 103.89 MB |
| **tlottie (Rust 1T)** | **3,811.4 KB** | 899.0 KB | 7.78 MB | 63.91 MB | 123.17 MB |

### 2.2. W2 — Multi-Fixture Chat List (16 animation sống đồng thời trong RAM, 1 canvas/workspace dùng chung)

#### Độ phân giải `128×128`

| Engine | Peak Footprint (Total) | Baseline `T0` | **Net Engine Peak (`Peak − T0`)** | Scene Graph (`T1 − T0`) | Working Set (`T2 − T1`) | C-Heap (`T2 − T0`) | Post-Dispose Leak (`T3_c − T0_c`) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **fastlottie (Session)** | 34.02 MB | 10.06 MB | **23.95 MB** | 20.83 MB | 3.12 MB | 991.5 KB | 46.5 KB |
| **fastlottie (Workspace)** | 34.13 MB | 10.02 MB | **24.11 MB** | 22.47 MB | 1.61 MB | 1,042.4 KB | 33.4 KB |
| **ThorVG 1.2 (1T)** | 20.83 MB | 8.23 MB | **12.59 MB** | 4.50 MB | 8.09 MB | 11,932.7 KB | 96.0 KB |
| **ThorVG 1.2 (Smart)** | 19.86 MB | 7.17 MB | **12.69 MB** | 4.70 MB | 7.97 MB | 11,930.0 KB | 96.0 KB |
| **rlottie (TG 1T)** | 19.17 MB | 8.22 MB | **10.95 MB** | 7.20 MB | 3.73 MB | 9,595.6 KB | 201.6 KB |
| **tlottie (Rust 1T)** | 38.45 MB | 7.11 MB | **31.34 MB** | 9.20 MB | 22.14 MB | 30,232.0 KB | 112.0 KB |

#### Độ phân giải `256×256`

| Engine | Peak Footprint (Total) | Baseline `T0` | **Net Engine Peak (`Peak − T0`)** | Scene Graph (`T1 − T0`) | Working Set (`T2 − T1`) | C-Heap (`T2 − T0`) | Post-Dispose Leak (`T3_c − T0_c`) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **fastlottie (Session)** | 35.34 MB | 9.98 MB | **25.36 MB** | 20.83 MB | 4.53 MB | 2,310.1 KB | 46.5 KB |
| **fastlottie (Workspace)** | 35.55 MB | 9.95 MB | **25.59 MB** | 20.88 MB | 4.72 MB | 2,564.9 KB | 45.2 KB |
| **ThorVG 1.2 (1T)** | 22.20 MB | 7.17 MB | **15.03 MB** | 4.59 MB | 10.42 MB | 14,772.4 KB | 96.0 KB |
| **ThorVG 1.2 (Smart)** | 22.50 MB | 7.19 MB | **15.31 MB** | 4.86 MB | 10.44 MB | 14,765.6 KB | 96.0 KB |
| **rlottie (TG 1T)** | 22.92 MB | 7.28 MB | **15.64 MB** | 7.52 MB | 8.11 MB | 13,642.6 KB | 219.7 KB |
| **tlottie (Rust 1T)** | 43.69 MB | 7.11 MB | **36.58 MB** | 9.14 MB | 27.44 MB | 36,948.3 KB | 160.0 KB |

#### Độ phân giải `512×512`

| Engine | Peak Footprint (Total) | Baseline `T0` | **Net Engine Peak (`Peak − T0`)** | Scene Graph (`T1 − T0`) | Working Set (`T2 − T1`) | C-Heap (`T2 − T0`) | Post-Dispose Leak (`T3_c − T0_c`) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **fastlottie (Session)** | 40.50 MB | 10.00 MB | **30.50 MB** | 20.83 MB | 9.67 MB | 6,743.5 KB | 44.6 KB |
| **fastlottie (Workspace)** | 41.50 MB | 10.00 MB | **31.50 MB** | 20.86 MB | 10.64 MB | 7,770.0 KB | 47.1 KB |
| **ThorVG 1.2 (1T)** | 27.84 MB | 7.20 MB | **20.64 MB** | 4.55 MB | 16.08 MB | 22,295.0 KB | 96.0 KB |
| **ThorVG 1.2 (Smart)** | 27.88 MB | 7.20 MB | **20.67 MB** | 4.59 MB | 16.06 MB | 22,294.8 KB | 96.0 KB |
| **rlottie (TG 1T)** | 35.77 MB | 7.09 MB | **28.67 MB** | 7.16 MB | 21.50 MB | 26,737.8 KB | 203.7 KB |
| **tlottie (Rust 1T)** | 51.30 MB | 7.11 MB | **44.19 MB** | 9.22 MB | 34.97 MB | 29,157.4 KB | 176.0 KB |

## 3. W1 — Single Animation (`1×` cô lập cho từng nhóm tiêu biểu)

### Độ phân giải `256×256` — Net Engine Peak (`Peak − T0`) & Total Footprint

| Fixture | fastlottie (Session) | fastlottie (Workspace) | ThorVG 1.2 (1T) | ThorVG 1.2 (Smart) | rlottie (TG 1T) | tlottie (Rust 1T) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| `icon` | **0.77 MB** *(tot 6.67 MB)* | **0.97 MB** *(tot 6.86 MB)* | **7.92 MB** *(tot 9.16 MB)* | **7.89 MB** *(tot 9.16 MB)* | **0.50 MB** *(tot 1.67 MB)* | **1.78 MB** *(tot 2.95 MB)* |
| `many_shapes` | **2.72 MB** *(tot 8.61 MB)* | **2.98 MB** *(tot 8.89 MB)* | **7.75 MB** *(tot 9.16 MB)* | **7.75 MB** *(tot 9.16 MB)* | **1.00 MB** *(tot 2.33 MB)* | **4.14 MB** *(tot 5.47 MB)* |
| `morph` | **1.78 MB** *(tot 7.77 MB)* | **2.03 MB** *(tot 8.06 MB)* | **7.34 MB** *(tot 9.16 MB)* | **7.34 MB** *(tot 9.16 MB)* | **0.80 MB** *(tot 2.55 MB)* | **1.80 MB** *(tot 3.53 MB)* |
| `tg_croco_1` | **6.83 MB** *(tot 13.09 MB)* | **6.84 MB** *(tot 13.09 MB)* | **6.36 MB** *(tot 9.16 MB)* | **6.36 MB** *(tot 9.16 MB)* | **2.80 MB** *(tot 5.52 MB)* | **3.73 MB** *(tot 6.45 MB)* |
| `tg_hot_1` | **3.64 MB** *(tot 9.86 MB)* | **3.89 MB** *(tot 10.13 MB)* | **7.11 MB** *(tot 9.16 MB)* | **7.13 MB** *(tot 9.16 MB)* | **1.78 MB** *(tot 3.75 MB)* | **3.38 MB** *(tot 5.34 MB)* |
| `tg_vicat_2` | **6.69 MB** *(tot 12.95 MB)* | **6.73 MB** *(tot 13.03 MB)* | **6.36 MB** *(tot 9.16 MB)* | **6.36 MB** *(tot 9.16 MB)* | **4.33 MB** *(tot 7.05 MB)* | **5.19 MB** *(tot 7.91 MB)* |

### Độ phân giải `512×512` — Net Engine Peak (`Peak − T0`) & Total Footprint

| Fixture | fastlottie (Session) | fastlottie (Workspace) | ThorVG 1.2 (1T) | ThorVG 1.2 (Smart) | rlottie (TG 1T) | tlottie (Rust 1T) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| `icon` | **2.00 MB** *(tot 7.91 MB)* | **3.00 MB** *(tot 8.88 MB)* | **7.88 MB** *(tot 9.16 MB)* | **7.92 MB** *(tot 9.16 MB)* | **1.36 MB** *(tot 2.56 MB)* | **2.38 MB** *(tot 3.58 MB)* |
| `many_shapes` | **3.53 MB** *(tot 9.50 MB)* | **4.59 MB** *(tot 10.55 MB)* | **7.73 MB** *(tot 9.16 MB)* | **7.70 MB** *(tot 9.16 MB)* | **1.89 MB** *(tot 3.25 MB)* | **5.33 MB** *(tot 6.70 MB)* |
| `morph` | **2.95 MB** *(tot 9.00 MB)* | **3.97 MB** *(tot 9.98 MB)* | **7.33 MB** *(tot 9.16 MB)* | **7.34 MB** *(tot 9.16 MB)* | **1.66 MB** *(tot 3.41 MB)* | **2.05 MB** *(tot 3.80 MB)* |
| `tg_croco_1` | **9.05 MB** *(tot 15.31 MB)* | **9.02 MB** *(tot 15.27 MB)* | **6.36 MB** *(tot 9.16 MB)* | **6.36 MB** *(tot 9.16 MB)* | **3.95 MB** *(tot 6.67 MB)* | **5.02 MB** *(tot 7.73 MB)* |
| `tg_hot_1` | **5.17 MB** *(tot 11.38 MB)* | **6.17 MB** *(tot 12.39 MB)* | **7.11 MB** *(tot 9.16 MB)* | **6.91 MB** *(tot 9.16 MB)* | **2.75 MB** *(tot 4.72 MB)* | **4.52 MB** *(tot 6.48 MB)* |
| `tg_vicat_2` | **8.53 MB** *(tot 14.84 MB)* | **8.56 MB** *(tot 14.86 MB)* | **6.36 MB** *(tot 9.16 MB)* | **6.36 MB** *(tot 9.16 MB)* | **11.72 MB** *(tot 14.44 MB)* | **6.98 MB** *(tot 9.70 MB)* |

