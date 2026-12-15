# Nhật Ngữ Nhất Tâm — Bản nâng cấp `Ver.sw01.47`

## Nội dung cập nhật trong `Ver.sw01.47`
1. **Chế độ “Bảo trì hệ thống” tự động hằng ngày theo giờ Nhật Bản (`23:30:00 – 03:59:59 JST`):**
   - Đúng `23:30:00` (Giờ Nhật Bản) mỗi ngày, hệ thống tự động đăng xuất toàn bộ tài khoản đang đăng nhập (**trừ tài khoản ID `luongtu1st`**) và ngắt các luồng nền để tiến hành bảo trì.
   - Hiển thị màn hình **“Hệ thống đang bảo trì”** kèm đồng hồ giờ Nhật Bản hiện tại và **đếm ngược từng giây** (`Giờ : Phút : Giây`) tới `04:00:00 JST` để người dùng chủ động sắp xếp thời gian.
   - Từ `04:00:00` (Giờ Nhật Bản) trở đi, hệ thống tự động mở lại để tất cả người dùng đăng nhập và sử dụng ứng dụng như bình thường.
   - Tài khoản Super Admin gốc (`luongtu1st`) được miễn trừ hoàn toàn (vẫn dùng bình thường hoặc có thể đăng nhập qua nút *Đăng nhập bảo trì* trong khung giờ này).
2. **Đồng bộ 4 ngôn ngữ (`VI` / `JP` / `EN` / `ZH`) & Kế thừa trọn vẹn toàn bộ nâng cấp đến `Ver.sw01.46`.**
