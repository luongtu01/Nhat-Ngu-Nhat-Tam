# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.24`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Cập nhật trong phiên bản `Ver.sw01.24`
1. **Sửa triệt để lỗi xóa bài đăng trên Cộng đồng đối với vai trò từ Phó Admin trở lên:**
   - Cập nhật `handleDeletePost` trong `src/App.jsx` để xóa bài đăng ngay lập tức trên giao diện (Optimistic UI) và khóa hoàn tác từ snapshot bộ nhớ đệm Firestore (`deletedPostIdsRef`), đồng thời cho phép mọi vai trò từ **Phó Admin** trở lên (`deputy_admin`, `admin`, `deputy_super_admin`, `super_admin`) xóa bất kỳ bài đăng nào mà không bị chặn bởi closure danh sách bài viết cũ.
   - Chuẩn hóa kiểm tra quyền quản trị (`normalizeRole` & `isAnyAdminRole` trong `src/lib/constants.js`), hiển thị thông báo rõ ràng nếu Firestore Rules chưa được cập nhật, và tối ưu vùng bấm xác nhận **Xóa / Hủy** trên thẻ bài đăng (`src/features/FeedTab.jsx`).
2. **Bảo toàn toàn bộ cơ chế tách biệt dữ liệu bản Test (`test_*`) và App chính thức (`nhattam.congdong.org`).**
