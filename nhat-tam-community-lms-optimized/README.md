# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`v2.12.3` / `v14.3`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Các tối ưu hoàn thiện trong phiên bản v14.3 (`v2.12.3`)
1. **Chuẩn hóa tab Thông báo trong Cài đặt:**
   - Đổi tên thành **`Thông báo trên màn hình`** và **`Thông báo trên ứng dụng`**, cả 2 mục đều **mặc định BẬT** khi tải app và cho phép user bật/tắt tùy ý.
   - Đã xóa dòng chữ thừa *"Mở đường dẫn... thêm vào màn hình chính"* khỏi mục Thông báo.
2. **Tắt hoàn toàn chu kỳ gửi tín hiệu 25 giây:**
   - Trạng thái Online/Offline trên iOS & Android được đồng bộ gọn nhẹ qua các sự kiện tức thời (`login`, `logout`, `visibilitychange`, `pagehide`, `online/offline`), tiết kiệm pin và lượt ghi Firestore.
3. **Hiệu ứng tuyết rơi độc lập (`SnowfallPresencePulse.jsx`):**
   - Cứ cách **1 phút**, hiệu ứng tuyết rơi nhẹ sẽ chạy trong **5 giây** (chạy thuần CSS GPU, tự tạm dừng khi ẩn tab).
4. **Cài sẵn 6 tài khoản mặc định của hệ thống & hiển thị đầy đủ trong tab Quản trị:**
   - Super Admin (`luongtu1st`), Phó Super Admin (`nhattam2020`), Admin (`minhhien03`, `nhattam01`), Giáo viên thiện nguyện (`kimngan01`), Học viên (`ngoclam01`).
   - Tự động bổ sung nếu thiếu trên Firestore/thiết bị mà không ghi đè các chỉnh sửa vai trò của Super Admin / Phó Super Admin.
5. **Thay `"Người dùng bình thường"` → `"Thành viên"`** đồng bộ trên toàn bộ giao diện và bảng quản trị.
