# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`v2.12.0` / `v14`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Các nâng cấp hoàn thiện trong phiên bản v14 (`v2.12.0`)
1. **Đồng bộ tài khoản & Trạng thái Online/Offline thời gian thực cho cả iOS & Android (`src/lib/realtimeSyncService.js` + `firestore.rules`):**
   - Toàn bộ tài khoản mới tạo được lưu trực tiếp lên Firestore (`users`) để user đăng nhập bằng ID/Mật khẩu trên mọi thiết bị và nhìn thấy/tương tác thời gian thực với cộng đồng (`friendRequests`, `chats`, `groups`, `notifications`).
   - Cơ chế Presence Heartbeat (25s/lần, timeout 75s + `visibilitychange`/`pagehide`/`online`/`offline` + hiển thị `iOS`/`Android`/`Web`) đảm bảo trạng thái Online/Offline luôn chính xác trên cả iPhone lẫn Android.
2. **Tương tác bài viết chỉ giữ icon (`👍`, `❤️` đứng đầu, tối đa 1 icon/user):**
   - Xóa chữ `"Tương tác"`, thêm `👍` (Like) & `❤️` (Trái tim) lên trước 6 icon mặt cười vàng; mỗi user chỉ giữ 1 icon duy nhất trên bài viết (chọn icon mới sẽ tự động thay thế icon cũ).
3. **Cập nhật nội dung Chính sách & Gỡ dòng cảnh báo watermark ở Giáo án:**
   - Xóa dòng *"Tài liệu gắn định danh chống sao chép & chia sẻ trái phép thuộc bản quyền Nhật Ngữ Nhất Tâm"* và cập nhật nguyên văn từng mục trong `PolicyConsentModal.jsx`.
4. **Đổi tab `"Gia sư"` → `"Nhóm"` (`src/features/GroupsTab.jsx`) + Cổng `"Đang chờ ra mắt"` cho `"Gia sư Ngọc Lâm"`:**
   - Tạo nhóm (tên nhóm không chứa ký tự đặc biệt), mời bạn bè vào nhóm (chờ đối phương chấp nhận), duyệt yêu cầu xin tham gia nhóm và trò chuyện nhóm thời gian thực.
   - Mục **Gia sư Ngọc Lâm** tách giao diện riêng hiển thị **"Đang chờ ra mắt"** đối với người dùng thường & Admin; chỉ **Super Admin** và **Phó Super Admin** được quyền trải nghiệm trước.
5. **Đa ngôn ngữ toàn diện & tự nhiên bản xứ (VI / JP / EN / ZH):**
   - Chuyển đổi lá cờ ngôn ngữ sẽ đồng bộ toàn bộ giao diện (Header, Tab, Đăng nhập, Cộng đồng, Nhóm, Lớp học, Phúc lợi, Giáo án, Menu, Cài đặt, Thông báo, Chính sách, Footer) với văn phong tự nhiên, chuẩn ngữ pháp bản xứ.
