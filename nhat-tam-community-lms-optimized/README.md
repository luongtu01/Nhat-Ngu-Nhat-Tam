# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.26`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Cập nhật trong phiên bản `Ver.sw01.26`
1. **Khắc phục triệt để lỗi đăng bài viết mới không tải được trên tab Cộng đồng & Đồng bộ 1 mã nguồn duy nhất cho cả bản Test và bản Chính thức:**
   - Gỡ bỏ hoàn toàn việc nhúng ảnh đại diện base64 nặng vào từng bài viết Firestore (tránh vượt giới hạn 1MB và tăng tốc độ tải trên 4G/5G), chèn hiển thị tức thì (0ms) ngay sau khi đăng bài, bổ sung cơ chế truy vấn dự phòng và nút **Tải lại bảng tin** khi mất mạng.
   - Hợp nhất 100% mã nguồn và cấu trúc collection (`users`, `posts`, `classes`, `documentVault`...) giữa bản Test và bản Chính thức; việc tách dữ liệu giữa 2 máy chủ & 2 tên miền thực hiện sạch sẽ qua Biến môi trường `VITE_FIREBASE_*` trên từng tài khoản Vercel.
2. **Giao diện xác nhận khi Ghim / Bỏ ghim bài viết:**
   - Hiển thị hộp thoại xác nhận kèm xem trước tác giả, chủ đề và nội dung bài đăng mỗi khi quản trị viên nhấn ghim (`📌`) hoặc bỏ ghim bài viết trên Cộng đồng.
3. **Phân trang / Tải thêm (Pagination & Load More) tối ưu tốc độ trên mạng di động:**
   - **Bảng tin Cộng đồng:** tải ban đầu 20 bài mới nhất + nút **Tải thêm bài viết cũ hơn (+20)** bằng cursor Firestore (`startAfter`).
   - **Kho tài liệu:** tải theo trang 25 tệp từ Firestore và hiển thị 15 tệp/lượt + nút **Tải thêm tài liệu**.
   - **Quản trị User:** nâng giới hạn đồng bộ lên 2.000 tài khoản, phân trang mượt mà trên lưới 7 cột (+20/cột), thư mục Danh sách tài khoản (+25/lượt) và danh sách kiểm duyệt bài viết (+15/lượt).
4. **Xuất báo cáo tổng hợp nâng cao (Excel `.xlsx` & CSV `.csv`) phục vụ tổng kết cuối khóa:**
   - Tự động ghi nhận ngày chuyên cần (`attendanceDays` theo JST) và đồng bộ kết quả luyện đề (JLPT / 介護 / 社会) toàn hệ thống.
   - Bổ sung bộ lọc báo cáo theo **Khóa học**, **Danh mục lớp**, **Từng lớp cụ thể**, **Đối tượng** và **Mức độ luyện đề / chuyên cần**, hỗ trợ xuất **Excel 5 trang tính** và **CSV chuẩn UTF-8 BOM**.
