# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.27`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Cập nhật trong phiên bản `Ver.sw01.27`
1. **Chốt chặn bảo vệ dữ liệu bản Chính thức (`nhattam.congdong.org`) khỏi mọi rò rỉ từ máy chủ Test (`src/lib/firebase.js`):**
   - Khóa cấu hình mặc định `nhat-ngu-nhat-tam` chỉ hoạt động trên tên miền chính thức **`nhattam.congdong.org`**.
   - Trên mọi tên miền Test / Preview (`*.vercel.app`, `localhost`, tên miền phụ), hệ thống yêu cầu một dự án Firebase riêng (`VITE_FIREBASE_PROJECT_ID` khác `nhat-ngu-nhat-tam`). Nếu máy chủ Test chưa khai báo hoặc dán nhầm mã dự án của bản Chính thức, hệ thống tự động ngắt ghi lên đám mây chính thức và hiển thị cảnh báo hướng dẫn cho Quản trị viên.
2. **Hiển thị trực tiếp Máy chủ & Dự án Firebase đang kết nối trong `Cài đặt → Cập nhật` (`SettingsModal.jsx`)** để dễ dàng đối chiếu độc lập giữa 2 môi trường.
3. **Kế thừa trọn vẹn toàn bộ tính năng đăng bài 0ms, xác nhận ghim bài, phân trang Cộng đồng / Kho tài liệu / Quản trị User, xuất báo cáo Excel & CSV theo khóa và lớp.**
