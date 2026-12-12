# Đo render CPU với sticker TGS

Chạy từ thư mục gốc với Dart SDK và Python 3. Dùng bộ mẫu có sẵn để thử nhanh hoặc chỉ đường dẫn tới corpus cục bộ. Runner đọc các file `.tgs` trong thư mục con, không theo symlink. Báo cáo mặc định nằm trong `build/bench/stickers/results.json` và có tên file tương đối, SHA-256, checksum từng frame mẫu và số đo playback. Giữ báo cáo cục bộ nếu corpus riêng tư.

```sh
python3 benchmark/stickers/test_runner.py
python3 benchmark/stickers/run.py benchmark/fixtures/tgs --counts 4 8
python3 benchmark/stickers/run.py ../zato/assets/tgs --verify-reuse --walk --sizes 128 --counts 16 30
python3 benchmark/stickers/run.py ../zato/assets/tgs --output build/bench/stickers/before.json
# Chạy lại sau khi thay đổi engine
python3 benchmark/stickers/run.py ../zato/assets/tgs --baseline build/bench/stickers/before.json
```

- **Audit** dùng trình biên dịch mặc định ở chế độ strict, render lần lượt frame đầu, giữa, cuối, một phần tư và quay lại đầu. Ghi riêng file chưa hỗ trợ và file trống ở cả năm lượt. Lỗi đọc, render hoặc khác checksum khi quay lại đầu làm phép kiểm tra thất bại.
- **Kiểm tra frame trùng** với `--verify-reuse` đối chiếu bảng frame của scene gốc và bản sao. Với mỗi frame được phép dùng lại, runner vẽ frame đại diện và frame cần kiểm tra trên hai buffer riêng, tắt tái sử dụng tile, frame và coverage, rồi so sánh từng pixel. Báo cáo ghi số cặp đã kiểm tra theo kích thước trong `reuse`. Phép đo này chạy ngoài playback và có thể dùng với baseline cũ.
- **Chọn mẫu** theo từng thư mục, chia đều lượt đến khi đủ số lượng. Trong mỗi thư mục, sắp theo số lệnh và đường dẫn, lấy phần tử giữa từng khoảng phân vị. Bỏ qua file chưa hỗ trợ hoặc trống. Nhóm 16 và 30 được chọn độc lập, có thể khác nhau giữa các kích thước.
- **Playback** chạy mỗi cấu hình trong tiến trình AOT riêng, một luồng, mỗi sticker có buffer đích riêng. Chế độ `resident` giữ một workspace cho từng sticker và dùng lại pixel frame trước. Chế độ `shared` dùng một workspace, luân phiên scene và không dựa vào pixel có sẵn. Runner yêu cầu hai chế độ cho cùng checksum. `reusedFrames` đếm số lượt bỏ qua toàn bộ raster trong các tick đo, không tính lượt đầu và làm nóng. Mẫu số là số sticker nhân số tick. Chế độ `shared` luôn vẽ vào buffer có nội dung không xác định nên bộ đếm này bằng 0.
- **Duyệt scene** với `--walk` chạy thêm một tiến trình AOT cho mỗi nhóm và kích thước, dùng cùng lịch frame với playback. `debugWalkFlatSceneOnly` đo việc duyệt lệnh, kiểm tra layer hiển thị, tính transform, opacity và bounds. Hàm này chỉ mô phỏng một phần công việc của các layer phức tạp và bỏ qua raster. Checksum lấy từ kết quả số của từng scene, tách biệt với checksum pixel. Runner so sánh kết quả duyệt khi cả hai báo cáo đều có mục `walk`.
- **Thời gian** tính cho cả nhóm, đơn vị µs. Đo lượt đầu riêng, làm nóng thêm 16 lượt, rồi lấy p50 và p95 trên 120 lượt theo mặc định. Mỗi lượt tiến một frame nguồn, lệch nhau 13 frame giữa hai sticker kế tiếp và quay vòng theo từng scene. Không tính đọc file, compile, tính checksum, upload texture hay hiển thị Flutter.
- **Bộ nhớ** gồm RSS hiện tại và đỉnh toàn tiến trình. Các trường riêng đo buffer đích, coverage giữ lại và các lớp pixel tạm. `strokeOutlineBytes` ước tính bộ nhớ Dart của các nét đang theo dõi và phần viền đã lưu, cộng trên tất cả workspace. Không tính bản sao geometry trong bộ nhớ native. Các trường này chỉ phản ánh một phần RSS.
- **So sánh** dùng cùng thư mục, tùy chọn `--counts`, `--sizes`, `--ticks`, SDK và máy. `--baseline` kiểm tra nguồn, kết quả audit, nhóm phát, chế độ native và checksum playback. Thời gian và RSS được phép dao động. Checksum 32 bit dùng để phát hiện hồi quy trên frame đã lấy mẫu. Để đánh giá độ đúng hình ảnh cần thêm ảnh tham chiếu độc lập.
