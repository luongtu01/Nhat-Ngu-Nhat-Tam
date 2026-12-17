# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.61`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Cập nhật mới trong phiên bản `Ver.sw01.61`
1. **Thêm nút “Xem kết quả” bên phải mục “Test nhanh” của Hán tự N3 (`LearnWithNhatTamSection.jsx`, `quickTestResultsService.js`, `realtimeSyncService.js`):**
   - Chỉ tài khoản từ **Giáo viên thiện nguyện** trở lên (*Giáo viên thiện nguyện, Phó Admin, Admin, Phó Super Admin, Super Admin*) mới nhìn thấy nút **“Xem kết quả”**.
   - Xem kết quả Test nhanh thời gian thực của tất cả user sau khi hoàn thành (lọc theo *Bài hiện tại* hoặc *Tất cả Hán tự N3*, kèm thống kê nhanh và tìm kiếm theo tên/ID).
   - **Tự động xóa sau 90 phút:** Mọi kết quả chỉ tồn tại trong vòng **90 phút** kể từ lúc nộp bài và tự động được dọn sạch khỏi Firestore sau 90 phút để tối ưu dung lượng máy chủ.
