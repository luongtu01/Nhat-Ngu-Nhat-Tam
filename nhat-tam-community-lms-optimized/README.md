# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.34`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Cập nhật trong phiên bản `Ver.sw01.34`
1. **Xoá toàn bộ “giáo án bài giảng” mẫu (`lessonsArchive.js`, `initialData.js`, `LessonsTab.jsx`):**
   - Dọn sạch dữ liệu giáo án mẫu và tự động mở thẳng **📚 Kho tài liệu** trong mục Giáo án.
2. **Tinh gọn văn bản “Hướng dẫn sử dụng Cộng đồng” & khung đăng bài (`UserGuideModal.jsx`, `HeaderMenuDropdown.jsx`, `i18n.js`):**
   - Đổi tên mục thành **“Hướng dẫn sử dụng Cộng đồng”**, rút gọn toàn bộ mô tả ngắn gọn, rõ ràng và tối giản placeholder đăng bài Cộng đồng.
3. **Tối giản bộ chọn trình độ tiếng Nhật (`ClassesTab.jsx`):**
   - Gỡ bỏ các ký tự đặc biệt `5⃣ 4⃣ 3⃣ 2⃣ 1⃣`, chỉ giữ lại chữ **N5, N4, N3, N2, N1** sắc nét, dễ nhìn.
4. **Rà soát & chuẩn hóa 100% nội dung tiếng Nhật trên toàn hệ thống (`nhatTamQuizCollections.js`, `jlptExamBank.js`, `welfareData.js`):**
   - Sửa chuẩn ngữ pháp N1 (`嬉しさのあまり`, `信頼するに足る人物`), sửa chuẩn ngữ pháp N4 (`テーブルの上に資料が並べてあります`), sửa thuật ngữ văn hóa (`立て箸`), cập nhật độ chính xác câu `成人の日 / 二十歳のつどい` và làm rõ phạm vi y tế `喀痰吸引`.
5. **Thêm mục “Điểm danh” kèm link Google Form (`ClassesTab.jsx`, `realtimeSyncService.js`, `App.jsx`):**
   - Chèn mục **Điểm danh** với giao diện xanh ngọc dịu mắt ngay dưới **Lịch Lớp Học Trực Tuyến** và trên **Lớp tiếng Nhật**, cho phép Phó Super Admin / Super Admin thêm, sửa, xoá link Google Form đồng bộ thời gian thực cho tất cả người dùng cùng sử dụng.
