# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.56`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Cập nhật nổi bật trong phiên bản `Ver.sw01.56`
1. **Check-in tâm trạng sau khi đăng nhập & Mục “Sức khỏe” trong Quản trị (`MoodCheckinModal.jsx`, `moodHealthService.js`, `App.jsx`, `AdminTab.jsx`):**
   - Sau khi user đã có tài khoản trước đó (không phải user mới tạo tài khoản) đăng nhập, hiển thị hộp thoại hỏi **“Hôm nay, tâm trạng của bạn như thế nào?”**, hàng 1 gồm 5 icon (**Vui vẻ**, **Yêu đời**, **Buồn**, **Lo lắng**, **Tức giận**), hàng 2 là ô nhập trạng thái chi tiết (không bắt buộc).
   - Toàn bộ câu trả lời đồng bộ thời gian thực về tab **Quản trị → Sức khỏe** kèm bộ đếm thống kê nhanh, lọc theo tâm trạng và tìm kiếm gọn rõ.
2. **Tinh gọn giao diện thẻ “Đọc hiểu N3” (`LessonsTab.jsx`, `DokkaiN3Section.jsx`):**
   - Xóa dòng mô tả dài, đổi **“Mở Đọc hiểu N3”** thành **“Mở”** và đổi **“Đọc hiểu N3 (読解 N3)”** thành **“Đọc hiểu N3”**.
3. **Cập nhật trọn bộ 52 bài “Đọc hiểu N3” & Xác nhận quay lại (`dokkaiN3Data.js`, `DokkaiN3Section.jsx`):**
   - Đầy đủ **25 bài N3A** (*N3読解問題55+*), **17 bài N3B** (*Shinkanzen Dokkai N3*) và **10 bài N3C** (*短文 & 中文*) đã rà soát sửa lỗi chính tả, đáp án, kèm bản dịch tiếng Việt (Bật/Tắt cho Học viên trở lên), mục Tóm tắt ngữ pháp và link Chia sẻ từng bài.
   - Bổ sung hộp thoại xác nhận khi nhấn nút **“Danh sách Đọc hiểu ...”** để tránh thao tác nhầm.
4. **Hiệu ứng Ngôi sao `⭐` rung lắc nhẹ nhàng trên mọi thiết bị (`index.css`, `ContactAdminDock.jsx`):**
   - Tối ưu `-webkit-keyframes` / `keyframes` GPU mượt mà và loại bỏ xung đột `transition-all` / `prefers-reduced-motion` giúp nút Ngôi sao rung lắc nhẹ nhàng ổn định trên PC, iOS và Android.
