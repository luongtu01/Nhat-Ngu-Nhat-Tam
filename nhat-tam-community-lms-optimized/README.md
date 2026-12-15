# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.53`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Bản sửa lỗi toàn diện & tinh gọn `Ver.sw01.53`
1. **Tinh gọn nhãn & xóa toàn bộ dòng mô tả giáo trình trong “Học cùng Nhất Tâm” (`learnWithNhatTamData.js`, `vocabN3LessonsData.js`, `grammarN3LessonsData.js`, `kanjiN3LessonsData.js`):**
   - Đổi **“Trọn bộ 36 bài học • Chuẩn Soumatome N3”** thành **“Trọn bộ 36 bài học”** ở cả mục *Từ vựng N3* và *Ngữ Pháp N3*.
   - Xóa sạch toàn bộ dòng mô tả (`summary`) dưới tiêu đề tất cả các bài học.
2. **Sửa triệt để lỗi đã xóa tài khoản user nhưng vẫn xuất hiện trên hệ thống (`App.jsx`, `realtimeSyncService.js`, `ContactAdminDock.jsx`):**
   - Chặn triệt để hiện tượng hồi sinh tài khoản đã xóa: thay `setDoc` bằng `updateDoc` trong `syncUserPresence` và gỡ `saveUserToFirestore` tự ghi lại trên `ContactAdminDock`.
   - Tự động đăng xuất & xóa khỏi bộ nhớ đệm cục bộ ngay khi tài khoản bị xóa trên Firestore (`subscribeSingleUserFromFirestore`).
   - Đồng bộ thay thế toàn bộ danh bạ (`replaceAll`) khi tải danh sách user từ Firestore, dừng tự khởi tạo lại user mẫu đã xóa và dọn sạch liên kết trong Lớp học, Nhóm, Bạn bè, Điểm Quiz.
3. **Sửa triệt để lỗi đăng nhập trên thiết bị thứ 2 báo sai mật khẩu (`storage.js`, `AuthModal.jsx`, `realtimeSyncService.js`, `App.jsx`):**
   - Tích hợp thuật toán **SHA-256 thuần JS** dự phòng khi trình duyệt/WebView không có `crypto.subtle` để mã băm mật khẩu khớp 100% trên mọi thiết bị; vẫn hỗ trợ đăng nhập & tự nâng cấp tài khoản cũ dùng `plain_...`.
   - Luôn tra cứu trực tiếp bản ghi mới nhất trên Firestore (lọc tài khoản đã xóa, dự phòng mật khẩu mới nhất từ `profiles/{id}`) trước khi kiểm tra mật khẩu.
4. **Hỗ trợ đồng bộ sạch cho Bản Test (`nhat-ngu-nhat-tam.vercel.app`) (`prodToTestSyncService.js`):**
   - Tự động xóa bộ nhớ đệm danh bạ cũ (`nt_users_v8`) ngay sau khi đồng bộ dữ liệu từ Bản Chính sang Bản Test.
