# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.25`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Cập nhật trong phiên bản `Ver.sw01.25`
1. **Khắc phục triệt để lỗi không xóa được bài đăng trên App phiên bản Chính thức (`nhattam.congdong.org`):**
   - Nâng cấp `deletePostFromFirestore` (`src/lib/postsService.js`) theo **cơ chế xóa 2 lớp**: ưu tiên xóa trực tiếp (`deleteDoc`); nếu Firestore Rules trên Firebase Console chưa bật `allow delete` cho `posts`, hệ thống tự động chuyển sang **xóa mềm đồng bộ toàn hệ thống (`deleted: true`)** và lọc bỏ hoàn toàn trong `subscribePosts`, giúp bài đăng biến mất ngay lập tức và vĩnh viễn trên mọi thiết bị (Web, iOS, Android).
   - Viết lại `firestore.rules` với đường dẫn collection tường minh riêng biệt cho cả App chính thức (`posts`, `users`, `classes`...) và bản Test (`test_posts`, `test_users`, `test_classes`...), loại bỏ hoàn toàn các nhánh wildcard trùng lặp.
   - Ưu tiên bảo vệ tuyệt đối tên miền chính thức **`nhattam.congdong.org`** trong `src/lib/envNamespace.js` để không bao giờ bị chuyển nhầm sang môi trường `test_`.
   - Lưu danh sách `nt_deleted_posts_v25` trong bộ nhớ đệm kết hợp đồng bộ hóa so sánh tên tài khoản không phân biệt hoa/thường trong `FeedTab.jsx` và `SettingsModal.jsx`.
