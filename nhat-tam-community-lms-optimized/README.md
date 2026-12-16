# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.55`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Cập nhật nổi bật trong phiên bản `Ver.sw01.55`
1. **Tách rõ 2 thư mục “Học cùng Nhất Tâm” & “Kho từ vựng” + Xóa dữ liệu mẫu (`LessonsTab.jsx`, `vocabTopics.js`, `App.jsx`):**
   - Chia giao diện mục Từ vựng thành 2 thư mục rõ ràng: **Học cùng Nhất Tâm** và **Kho từ vựng** (chứa *Kho từ vựng cá nhân theo chủ đề* gồm 5 chủ đề hệ thống).
   - Xóa sạch toàn bộ dữ liệu mẫu trong 5 chủ đề hệ thống.
2. **Sắp xếp & tinh gọn 42 bài Hán tự N3 (`kanjiN3LessonsData.js`):**
   - Sắp xếp chuẩn thứ tự từ Tuần 1 Ngày 1 → Tuần 6 Ngày 7, sửa tiêu đề lặp ở Ngày 7 và loại bỏ toàn bộ mô tả dài dòng dư thừa.
3. **Thêm mục “Test nhanh” cạnh “Thẻ ghi nhớ” trong mọi bài học (`LearnWithNhatTamSection.jsx`):**
   - Trắc nghiệm nhanh 4 đáp án ngay trên từng bài học kèm hộp thoại xác nhận khi nhấn quay lại trong lúc đang làm *Test nhanh*.
4. **Thêm mục “Đọc hiểu N3” (N3A • N3B • N3C) vào cấp độ N3 trong “Giáo án bài giảng” (`dokkaiN3Data.js`, `DokkaiN3Section.jsx`, `LessonsTab.jsx`, `GuestLearnEntryGate.jsx`):**
   - Giao diện tối ưu cho **Giáo viên thiện nguyện** (tăng/giảm cỡ chữ trình chiếu, chia đoạn, từ vựng trọng tâm, bật/tắt đáp án & giải thích).
   - Kèm **2 nút chọn “Bật” / “Tắt” bản dịch tiếng Việt** chỉ dành cho tài khoản từ **Học viên** trở lên.
   - Tích hợp mục **“Tóm tắt”** tổng hợp các mẫu ngữ pháp đặc trưng trong bài đọc hiểu cho tất cả bài học.
   - Tích hợp **liên kết “Chia sẻ”** (`/?dokkai=...`) cho từng bài học để tất cả user vào trực tiếp đúng bài học đó (chỉ xem được nội dung link đó, giữ nguyên cấm sao chép im lặng).
5. **Điều chỉnh khung giờ bảo trì hệ thống sang `00:00:00 – 03:59:59 JST` (`maintenanceSchedule.js`, `MaintenanceGate.jsx`, `i18n.js`, `uiTranslator.js`).**
