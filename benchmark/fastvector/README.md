# Benchmark CPU của FastVector

Bộ đo gọi trực tiếp `fastvector` bằng Dart AOT. Mỗi tổ hợp phép vẽ, kích thước và chế độ chạy trong một tiến trình riêng. Không cần file Lottie, Flutter engine, thiết bị di động hoặc thư viện đối chiếu bên ngoài.

## Chạy từ thư mục gốc

Cần Python 3, Dart SDK của workspace và trình biên dịch C cho Native Assets. Chạy `flutter pub get` nếu workspace chưa được thiết lập. Runner dùng thư viện chuẩn Python và giới hạn build hook ở `--root-package=fastvector`.

```sh
# Đo đủ 22 phép × 3 kích thước × 2 chế độ
python3 benchmark/fastvector/run.py

# So sánh giao mask và chi phí clip khi vẽ lặp
python3 benchmark/fastvector/run.py --cases coverage smallMask direct clipped

# So sánh vẽ trực tiếp, qua layer và hai cách khai báo vùng blur
python3 benchmark/fastvector/run.py --cases badge layer blur blurBounds

# Đo nhanh các phép liên quan đến gradient
python3 benchmark/fastvector/run.py --cases solid linear horizontal vertical radial radialFade --sizes 256 512

# Kiểm tra toàn bộ phép đo ở 64 px và các tham số không hợp lệ
python3 benchmark/fastvector/test_runner.py
```

Mặc định kết quả nằm ở `build/bench/fastvector_cpu/results.json`. Chọn `--output <file>` để giữ nhiều lần chạy. Bản [baseline của PR 01](../results/fastvector_baseline.json) được lưu riêng. Để đối chiếu, dùng cùng thiết bị, SDK, cấu hình đo và kích thước. Chạy tuần tự khi máy ít tải, kiểm tra checksum rồi so p50 và p95 theo từng bộ `case`, `mode`, `size`.

## Các phép đo

| Tên | Một lần thực hiện |
| --- | --- |
| `flatten` | Chia bốn cung Bézier bậc ba thành một contour khép kín với sai số đặt ở 0,25 px |
| `stroke` | Mở rộng nét rộng 4 px, join tròn, trên contour đã chia sẵn |
| `boolean` | Lấy giao của contour với hình chữ nhật lệch tâm |
| `scanline` | Raster contour thành các đoạn pixel chứa độ phủ (RLE spans) |
| `coverage` | Giao hai mặt nạ RLE tạo sẵn từ contour và hình chữ nhật |
| `smallMask` | Giao cùng contour với ô 24×24 ở tâm. Cả hai mặt nạ RLE được tạo trước khi đo |
| `solid`, `linear`, `radial` | Tô kín surface bằng màu đặc hoặc gradient hai màu. Gradient tuyến tính theo đường chéo, gradient hướng tâm có bán kính bằng nửa chiều rộng |
| `horizontal`, `vertical` | Cùng hai màu đục như `linear`. Gradient ngang lặp lại cùng dãy màu trên mỗi hàng. Gradient dọc có một màu duy nhất trên mỗi hàng |
| `radialFade` | Gradient ở tâm với bán kính bằng một phần ba chiều rộng, chuyển từ màu đục sang trong suốt. Các hàng nằm hoàn toàn ngoài bán kính giữ nguyên nền |
| `badge`, `layer`, `blur` | Vẽ ô 24×24 ở tâm lần lượt trực tiếp, qua layer có alpha 128 giới hạn theo ô, hoặc qua layer blur toàn surface với sigma 1 px |
| `bezierBadge` | Vẽ lại một path khép kín gồm hai đường Bézier bậc ba trong ô 24×24. Tạo path trước khi đo, tính cả chia nhỏ đường cong và raster mỗi lần vẽ |
| `blurBounds` | Cùng nội dung và sigma như `blur`, truyền vùng ô 24×24 vào `saveBlurLayer`. Runner kiểm tra hai checksum trùng nhau khi đo cả hai cách trong cùng chế độ và kích thước |
| `allocate` | Tạo `PixelBufferSurface`, ghi pixel đầu, đọc pixel đầu và cuối, rồi giải phóng. Hệ điều hành có thể trì hoãn cấp trang nhớ |
| `direct`, `record`, `replay` | Cùng lưới 16 hình chữ nhật. Đo riêng vẽ trực tiếp, xóa và ghi lại recorder, hoặc phát lại lệnh đã ghi. Phát lại bao gồm raster |
| `clipped` | Vẽ cùng lưới như `direct` với clip chữ nhật ở tâm, rộng và cao bằng 75% surface. Tạo clip một lần trước khi đo. Kích thước chia hết cho 8 cho biên clip nguyên pixel |

## Đọc số liệu

- **Chế độ** — `dart` tắt kernel hình học và raster. Pixel và span vẫn có thể nằm trong bộ nhớ native. `native` ưu tiên kernel khi hỗ trợ và dừng nếu thiếu thư viện. Một số phép vẫn chạy bằng Dart hoặc chuyển sang Dart khi vượt giới hạn của kernel.
- **Thời gian** — `firstUs` là lần gọi đầu sau khi dựng fixture, không tính khởi động tiến trình. Runner tăng gấp đôi số phép mỗi lô đến khi đạt `--target-us 2000` hoặc 65.536 phép. Sau `--warmup 5` lô làm nóng, đo `--rounds 31` lô. `p50Us` và `p95Us` là phân vị theo thứ hạng làm tròn lên của **thời gian trung bình mỗi phép trong từng lô**. `batch` ghi số phép mỗi lô.
- **Bộ nhớ** — `maxRssBytes` là mức RSS đỉnh của cả tiến trình, gồm Dart runtime, fixture, bộ nhớ tạm và bước kiểm tra. Không suy ra số byte cấp phát mỗi lần vẽ từ RSS.
- **Kernel** — Bật `FASTLOTTIE_TELEMETRY` trong cả hai chế độ. `kernelCallsPerOp` đếm các lần gọi kernel hình học và raster có instrumentation. `geometryCopyBytesPerOp` chỉ tính số byte sao chép geometry được bộ đếm native ghi nhận. Ví dụ, một lệnh gradient có thể gọi C để tính độ phủ rồi lấy mẫu màu bằng Dart.
- **Tốc độ ghi** — `outputGBps` cho `solid` lấy 4 byte × số pixel chia cho p50, tính theo GB/s thập phân. Đây là lượng pixel đầu ra theo thời gian vẽ, không đo trực tiếp băng thông RAM.
- **Kiểm tra** — Tái sử dụng surface giữa các lần vẽ, nên alpha có thể tích lũy. Ngoài khoảng đo, so checksum của lần đầu và một lần sau khi làm nóng trên nền đã xóa. Runner dừng khi kết quả rỗng, không ổn định, ba cách vẽ lưới khác nhau hoặc chế độ Dart gọi kernel. Chênh lệch checksum giữa hai chế độ được cảnh báo để xem xét riêng. Kiểm tra ảnh chuẩn đa backend thuộc PR 02.

## Mốc ngày 12/12/2026

Apple M5, macOS ARM64, Dart 3.15.0-219.0.dev AOT, engine `327f26b`. Bảng trích p50 ở 512×512, đơn vị µs/phép. Cả 45 cặp Dart/native có checksum trùng nhau trên bộ mẫu này.

| Phép | Dart | Ưu tiên native |
| --- | ---: | ---: |
| Scanline | 24,008 | 8,125 |
| Màu đặc | 33,617 | 18,580 |
| Gradient tuyến tính | 3.670,375 | 3.617,625 |
| Gradient hướng tâm | 3.687,584 | 3.656,625 |
| Ô 24×24 | 1,257 | 0,415 |
| Ô trong layer | 4,089 | 3,154 |
| Ô với blur toàn surface | 8.039,375 | 8.239,333 |

Ở kích thước này, scanline mất ít thời gian hơn rõ rệt khi bật native. Hai gradient vẫn mất khoảng 3,6 ms mỗi lần tô. Khi đánh giá PR 03, đối chiếu cả ba kích thước với `solid`. Với PR 04, giữ nguyên ô 24×24, thay đổi kích thước surface và so `badge`, `layer`, `blur` cùng RSS đỉnh.

### Bộ nhớ layer từ PR 04

Mốc PR 01 có 15 phép đo. So `blurBounds` với `blur` trong cùng lần chạy để đánh giá tác động của việc truyền vùng vẽ. Ở 512×512, `blur` vẫn cần layer 1 MiB và quét toàn bộ layer để tìm nội dung. Với `blurBounds`, vùng đệm 3 px mỗi phía đưa kích thước layer lên 30×30. Cả hai dùng vùng tạm 30×24 cho lượt lọc ngang. Tổng dung lượng pixel của layer và vùng tạm trong trường hợp có bounds là 6.480 byte, chưa tính surface đích và chi phí quản lý.

Mỗi canvas giữ lại tối đa một layer rảnh và một mảng tạm cho blur, mỗi phần tối đa 1 MiB. Các layer lồng nhau đang dùng được cấp riêng. Gọi `dispose()` trên canvas để giải phóng bộ nhớ giữ lại.
