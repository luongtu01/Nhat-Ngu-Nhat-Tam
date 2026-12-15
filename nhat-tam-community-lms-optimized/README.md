# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.52`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Bản vá lỗi & nâng cấp hệ thống `Ver.sw01.52`
1. **Khắc phục triệt để lỗi hiển thị `getEffectiveSystemRole is not defined` (`src/features/FeedTab.jsx`):**
   - Bổ sung import `getEffectiveSystemRole` từ `src/lib/constants.js` vào `FeedTab.jsx`.
   - Chuẩn hóa kiểm tra quyền quản trị qua `getEffectiveSystemRole(...)` và bảo vệ an toàn `currentUser?.id` / `currentUser?.username` trên toàn bộ `FeedTab.jsx`, `HeaderMenuDropdown.jsx` và `GroupsTab.jsx`.
2. **Giữ nguyên trọn vẹn toàn bộ nội dung & tính năng của `Ver.sw01.51`:**
   - Trọn bộ **36 bài Từ vựng N3 (939 từ)** và **36 bài Ngữ pháp N3 (132 mẫu)** chuẩn giáo trình *Soumatome N3*.
   - Tự xóa bình luận trên Cộng đồng + phân quyền từ Phó Admin trở lên + xác nhận xóa bình luận/bài đăng.
   - Chỉnh sửa bài học *Học cùng Nhất Tâm* có 2 bước xác nhận & đồng bộ Firestore thời gian thực.
