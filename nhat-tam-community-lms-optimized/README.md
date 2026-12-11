# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.37`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Cập nhật & Vá lỗi hệ thống trong phiên bản `Ver.sw01.37`
1. **Khắc phục triệt để lỗi chưa đồng bộ Mục “Điểm danh” & “Bảng Tin Lớp Học” trên toàn hệ thống (`realtimeSyncService.js`, `App.jsx`):**
   - Sửa nguyên nhân gốc: thay Document ID bị Firestore cấm (`__nt_attendance_forms_v1__` & `__nt_class_bulletins_v1__`, trùng mẫu bảo lưu `__.*__`) sang ID hợp lệ `nt_config_attendance_forms_v1` & `nt_config_class_bulletins_v1`.
   - Bổ sung listener thời gian thực trực tiếp (`subscribeAttendanceFormsFromFirestore`, `subscribeClassBulletinsFromFirestore`), tự động đẩy dữ liệu cục bộ đã tạo lên đám mây ở lần mở đầu tiên của Admin và kiểm tra kết quả lưu thực tế.
2. **Sửa các lỗi liên quan đồng bộ Chat & Tin nhắn (`App.jsx`):**
   - Gắn `ts: Date.now()` ngay khi gửi tin nhắn mới (1-1 & nhóm) để kiểm tra mốc thu hồi 48h tức thì.
   - Lọc bỏ tin nhắn đã xoá/thu hồi ngay từ lúc khởi tạo từ `localStorage` để không còn nháy lại tin cũ khi tải lại trang.
3. **Tinh gọn thông tin phiên bản & chuẩn hóa thông điệp cộng đồng (`SettingsModal.jsx`, `FeedTab.jsx`, `AuthModal.jsx`, `i18n.js`):**
   - Bỏ chữ **“đang chạy”** (chỉ hiển thị `Phiên bản: Ver.sw01.37`) và xoá hoàn toàn dòng `Máy chủ: ... • DB: ...`.
   - Cập nhật thông điệp thống nhất: *“Tất cả hoạt động **Giảng dạy** và **Học tập** trên Nhật Ngữ Nhất Tâm đều hoàn toàn miễn phí và phi lợi nhuận vì cộng đồng.”* (in đậm nổi bật **Giảng dạy** và **Học tập**).

4. **Sửa lỗi hiển thị `renderHighlightedFreeNotice is not defined` trên tab Cộng đồng (`src/features/FeedTab.jsx`).**
