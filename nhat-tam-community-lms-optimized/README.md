# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`v2.11.0` / `v13`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Các nâng cấp & sửa lỗi iOS hoàn thiện trong phiên bản v13 (`v2.11.0`)
1. **Tối ưu & sửa lỗi toàn diện cho iPhone (iOS) + Thông báo màn hình iPhone & Android:**
   - Sửa lỗi iOS PWA bị báo nhầm trình duyệt Facebook, thêm `viewport-fit=cover`, safe-area (`pt-safe`/`pb-safe`), `100dvh`, chống phóng to tự động khi gõ input trên iOS, giải phóng bộ nhớ canvas ảnh trên Safari, sao chép clipboard an toàn và đồng bộ trạng thái Online/Offline bằng `pagehide`/`visibilitychange`.
   - Hỗ trợ thông báo trực tiếp trên màn hình iPhone (iOS 16.4+ PWA) và Android qua Service Worker (`src/lib/deviceNotifications.js` + `public/sw.js`).
2. **Làm gọn mục Thông báo trong Cài đặt:** Xóa dòng *"Chức năng Thông báo ... hệ thống"*, tích hợp nút bật/thử thông báo màn hình và công tắc *Tắt thông báo*.
3. **Giao diện Chi tiết Tất cả Thông báo (`src/features/NotificationsTab.jsx`):** Khi nhấn **"Mở xem"** trong *Check nhanh thông báo mới*, hệ thống mở giao diện mới hiển thị toàn bộ danh sách thông báo chi tiết có lọc & đánh dấu đọc.
4. **Menu nâng cấp:** Đưa **Hồ sơ** lên phía trên **Giới thiệu Nhất Tâm**; **Báo cáo & Phản hồi vi phạm** chỉ hiển thị duy nhất trong Menu.
5. **Đồng bộ toàn hệ thống theo Chủ đề & Giao diện Xem trước trước khi Áp dụng:** Cả 5 chủ đề đồng bộ từ thanh trạng thái điện thoại (`theme-color`), Header, Banner, thẻ nội dung, nút bấm tới Bottom Nav; bấm chọn chủ đề trong Cài đặt sẽ hiện khung **Xem trước** để xác nhận bấm **Áp dụng**.
6. **Gọn Cộng đồng & Nhấn Logo mở Giới thiệu:** Xóa bỏ tính năng dịch trên bài đăng Cộng đồng, loại bỏ các dòng chữ cảnh giác/báo cáo lừa đảo dư thừa; nhấn trực tiếp vào **icon Nhật Ngữ Nhất Tâm** trên Header sẽ mở **Giới thiệu Nhất Tâm**.
