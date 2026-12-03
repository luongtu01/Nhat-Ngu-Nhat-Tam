# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.1`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Tổng hợp 10 nâng cấp trong phiên bản `Ver.sw01.1`
1. **Chuẩn hóa tên phiên bản gốc `Ver.sw01.1`:** Xóa bỏ hoàn toàn chữ `"vsw01"`; từ nay trở đi chỉ cần tăng hậu tố số phía sau `Ver.sw01` (VD: `Ver.sw01.1`, `Ver.sw01.2`...).
2. **Giao diện `Cài đặt` 1 hàng dọc:** Đổi tên thành **`Cài đặt`**, sắp xếp 5 mục (`Chủ đề`, `T Cỡ chữ`, `🛎️ Thông báo`, `Lịch sử bài đăng`, `Cập nhật`) thành 1 hàng dọc rõ ràng.
3. **Chuyển `Từ Admin` sang cụm `💬` (`Chat & Bạn bè`):** Gồm 4 mục (`Từ Admin` — thông báo phát 1 chiều từ Quản trị viên, `Bạn bè`, `Online`, `Lời mời`) với cỡ chữ và độ tương phản tối ưu.
4. **Tối ưu điều hướng thông báo:** Thông báo từ Quản trị viên không còn kèm dòng `"Xem trên cộng đồng"`; nhấn vào thông báo trong mục `Từ bạn bè` sẽ nhảy thẳng tới đúng bài đăng gốc hoặc bình luận gốc trong tab `Cộng đồng`.
5. **Tinh gọn thanh Menu:** Xóa bỏ chữ `"Cộng đồng"` và `"Bạn bè"` nằm ngay phía dưới tab `"Menu"`.
6. **Đồng bộ đa ngôn ngữ bản xứ (`VI / JP / EN / ZH`) + kiểm tra tự động (`scripts/check-i18n.mjs`):** Đảm bảo mọi chuỗi văn bản đồng bộ đầy đủ và tự động kiểm tra ở mọi bản nâng cấp về sau.
7. **Chia sẻ tài liệu & Xác nhận thay đổi quyền:** Đổi `"Gắn link lớn"` thành `"Chia sẻ tài liệu"`; hiển thị màn hình xác nhận trước khi Super Admin hoặc Phó Super Admin thay đổi `Loại tài khoản` hoặc `Phân quyền hệ thống`.
8. **Kho tài liệu & Lớp học:** Xóa dòng `"Chỉ xem (chờ cấp quyền tải lên / tải về)"`; ẩn 2 lớp mẫu `"N3A - Khóa 20"` và `"N2B - Khóa 18"` với mọi user ngoại trừ Super Admin và Phó Super Admin; đổi sang nút **`Gửi yêu cầu quyền truy cập đầy đủ`** (chờ Super / Phó Super Admin duyệt).
9. **Icon Kho tài liệu `📚`:** Thay biểu tượng Kho tài liệu thành **`📚`**.
10. **Hộp thoại mời `Tải app` trên điện thoại:** Tự động hiển thị thông báo mời tải ứng dụng kèm nút **`Tải app`** mỗi khi người dùng đăng nhập bằng phiên bản web app trên điện thoại iOS hoặc Android.
