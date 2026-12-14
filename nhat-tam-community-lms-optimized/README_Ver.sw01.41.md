# Nhật Ngữ Nhất Tâm — Bản nâng cấp `Ver.sw01.41` (Patch tích hợp đầy đủ từ `Ver.sw01.37`)

## 5 Hạng mục nâng cấp chính trong `Ver.sw01.41`
1. **Sắp xếp lại vị trí dữ liệu, tệp & tài liệu trên toàn hệ thống (`Phó Super Admin` & `Super Admin`):**
   - Áp dụng đồng bộ cho **Thư mục** & **Tệp** trong *Kho tài liệu*, **Tài liệu học tập (`📒`)** trong tab *Phúc lợi*, **Bài giảng / Giáo án**, **Chủ đề từ vựng** và danh sách bài học **Học cùng Nhất Tâm**.
   - Quy trình **2 lớp xác nhận bắt buộc**: xác nhận **trước khi bắt đầu sắp xếp** và xác nhận **trước khi lưu hoàn thành sắp xếp** (đồng bộ thời gian thực qua Firestore).
2. **Mở rộng Thư mục con đa cấp & Duyệt quyền từng thư mục con cho `Giáo viên thiện nguyện`:**
   - Hỗ trợ nút **`Up tài liệu`**, **`Thư mục mới`** và **`Chia sẻ tài liệu`** trực tiếp ngay bên trong bất kỳ thư mục nào đang mở để tạo thư mục con đa cấp.
   - Các thư mục con mới tạo yêu cầu **`Giáo viên thiện nguyện`** gửi yêu cầu **`Xin duyệt quyền truy cập`** trước khi xem/tải tài liệu bên trong.
   - Giới hạn mặc định tối đa 3 thư mục (ẩn hoàn toàn, không hiện thông báo trong giao diện User); khi xin quyền thư mục thứ 4, hệ thống mở giao diện **bắt buộc chọn xóa 1 quyền truy cập hiện có**, kèm **hộp thoại xác nhận lại** để tránh thao tác nhầm.
3. **Vận hành xuyên suốt — không giật, rung, lag:**
   - Sử dụng duy nhất 1 kết nối đồng bộ chia sẻ (singleton Firestore listener) cho thứ tự sắp xếp và phân quyền thư mục con, memo hóa danh sách và loại bỏ hoàn toàn các xung đột chuyển động CSS.
4. **Ra mắt mục `"Học cùng Nhất Tâm"` & Chia sẻ từng bài học (Chế độ `Khách` không cần đăng ký):**
   - Bổ sung nút **`✨ Học cùng Nhất Tâm`** ngay trong mục **`Từ vựng theo chủ đề`** của tab **`Từ vựng`** (8 bài học chọn lọc • 80 từ vựng kèm thẻ Flashcard & ví dụ thực tế).
   - Mỗi bài học có nút **`Chia sẻ`** tạo đường link riêng kèm mô tả ngắn gọn chứa tên bài học (`https://nhattam.congdong.org/?learn=<id>`).
   - Người chưa đăng ký / chưa đăng nhập mở link chia sẻ sẽ vào chế độ **`Khách`** (hiển thị tài khoản là **`Khách`**), chỉ mở đúng bài học đó trong tab **Từ vựng** cùng 3 mục **`Giới thiệu Nhất Tâm`**, **`Hướng dẫn sử dụng Cộng đồng`**, **`Xem hướng dẫn Tải app`**; tất cả các tab khác bị khóa (`🔒`) và mở giao diện **Đăng nhập** khi nhấn vào.
5. **Đồng bộ 100% 4 ngôn ngữ (`VI` / `JP` / `EN` / `ZH`):**
   - Toàn bộ chuỗi giao diện mới được dịch chuẩn bản xứ và kiểm định khớp 100% trên cả 4 ngôn ngữ.
