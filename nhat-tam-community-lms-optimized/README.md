# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (Phiên bản `sw01`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## 5 nâng cấp trọng tâm trong phiên bản `sw01` (`package.json`: `3.0.0-sw01`)
1. **Xử lý triệt để lỗi giật / rung / lag tab Cộng đồng khi user khác tải lại trang:**
   - Tách hoàn toàn `subscribePosts` ra chạy 1 lần duy nhất (`[]`), không còn hủy/tái đăng ký và không bật lại màn hình loading khi user khác thay đổi trạng thái Online/Offline.
   - Tối ưu `localStorage` bằng bản rút gọn (debounce 700ms) và bọc `React.memo` cho `FeedTab` & từng `PostCard`.
2. **Bổ sung loại tài khoản `Thành viên` đồng bộ toàn hệ thống (khóa tự đổi):**
   - Màn hình hoàn tất hồ sơ sau khi đăng ký có đủ 3 lựa chọn: **`Thành viên`**, **`Học viên`**, **`Giáo viên thiện nguyện`**.
   - Đồng bộ hiển thị huy hiệu trên Menu, Hồ sơ, Cộng đồng và Quản trị; sau khi chọn user không thể tự đổi, chỉ **Super Admin** và **Phó Super Admin** mới có quyền thay đổi.
3. **Đổi tab `Giáo án` → `Tài liệu` & thêm `Kho tài liệu` (kiểu Google Drive) bên trong `Giáo án`:**
   - Hỗ trợ phân loại thư mục, tạo thư mục mới, tìm kiếm, lọc định dạng, xem Danh sách / Lưới, **Up tài liệu** trực tiếp (≤ 700 KB) hoặc gắn link Drive dung lượng lớn, và **Tải về** an toàn trên iOS / Android / PC (`documentFolders` & `documentVault` trên Firestore).
4. **Phân quyền chặt chẽ cho `Kho tài liệu`:**
   - Trừ tài khoản **Học viên** và **Thành viên** (không phải Admin), tất cả các loại tài khoản khác (Giáo viên thiện nguyện, Admin, Phó Super Admin, Super Admin) đều nhìn thấy và truy cập được `Kho tài liệu`.
   - Chỉ tài khoản được **Super Admin, Phó Super Admin hoặc Admin** cấp quyền mới được phép tải tài liệu lên hoặc tải tài liệu về.
5. **Dấu đã đọc tin nhắn `✅` trong trò chuyện với bạn bè:**
   - Đồng bộ trạng thái `readByReceiver` qua Firestore `chats/{msgId}` và hiển thị dấu **`✅`** siêu nhỏ (độ mờ 90%, hơi chếch xuống dưới ở cuối dòng tin nhắn) ngay khi đối phương đọc tin nhắn.
