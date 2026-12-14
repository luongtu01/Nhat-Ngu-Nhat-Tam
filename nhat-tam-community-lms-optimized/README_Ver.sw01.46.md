# Nhật Ngữ Nhất Tâm — Bản nâng cấp `Ver.sw01.46`

## Nội dung cập nhật trong `Ver.sw01.46`
1. **Giới hạn đăng nhập tối đa 2 thiết bị / tài khoản (`src/lib/storage.js` & `src/lib/starBadgeService.js`):**
   - Mỗi thiết bị được cấp mã định danh riêng; khi tài khoản đăng nhập thêm trên thiết bị thứ 3, hệ thống tự động đăng xuất khỏi thiết bị thứ nhất.
2. **Rà soát & nâng cấp hệ thống thông báo toàn hệ thống và màn hình điện thoại (`src/lib/deviceNotifications.js` & `src/components/FloatingActionDock.jsx`):**
   - Bổ sung giới hạn chờ Service Worker (`1.5s`) tránh treo trên WebView, dùng mã `tag` riêng cho từng thông báo để không bị ghi đè và tự động xin quyền thông báo màn hình ở lần chạm đầu tiên.
3. **Hệ thống Huy hiệu `"⭐"` 4 cấp độ màu lấp lánh & cụm nút xoay dịu mắt (`src/lib/starBadgeService.js`, `ContactAdminDock.jsx`, `UserProfileModal.jsx`, `SponsorAdsModal.jsx`, `AdminTab.jsx`):**
   - 4 cấp màu lấp lánh tại chỗ: **Lv 1 Đỏ** (tất cả Giáo viên thiện nguyện tự động có Lv 1, hoặc 1–99 lượt xem QC), **Lv 2 Xanh lá cây** (100+ lượt), **Lv 3 Vàng** (200+ lượt), **Lv 4 Bạc** (300+ lượt).
   - Hiển thị Huy hiệu `⭐` trong **Hồ sơ cá nhân**, đồng bộ màu trên nút trung tâm **`⭐`** và bổ sung mục **`Huy hiệu ⭐`** trong tab **Quản trị** để Phó Super Admin & Super Admin theo dõi từng user.
   - Hạn mức ngầm tối đa 10 video/ngày và cách nhau trên 5 phút: sau khi xem xong quảng cáo, nút **`Đồng ý`** chuyển sang **màu xám kèm đếm ngược** cho tới khi đủ thời gian mới chuyển lại màu đỏ (không hiển thị thông báo hạn mức trên UI).
   - Phóng to vừa vặn (`48×48px`) và tăng độ trong suốt dịu mắt (`bg-*/25 backdrop-blur-md`) cho 4 mục **`💬`**, **`🌐`**, **`☎️`**, **`❤️`**.
4. **Cập nhật nội dung văn bản trong mục `"❤️"` đồng bộ 4 ngôn ngữ (`VI` / `JP` / `EN` / `ZH`).**
