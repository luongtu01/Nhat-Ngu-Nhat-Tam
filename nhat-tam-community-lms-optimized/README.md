# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.35`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Cập nhật trong phiên bản `Ver.sw01.35`
1. **Xác nhận xoá lớp học trong “Quản lý lớp học” (`AdminTab.jsx`):**
   - Hiển thị hộp thoại xác nhận chi tiết (mã lớp, tên lớp, lịch học, số lượng GV/HV) mỗi khi xoá lớp học.
2. **Xác nhận toàn diện trong Tab “Lớp học” & Mục “Điểm danh” (`ClassesTab.jsx`):**
   - Hiển thị hộp thoại xác nhận trước khi mở chỉnh sửa lớp học (và trước khi lưu thay đổi).
   - Chỉ **Phó Super Admin & Super Admin** thấy và có quyền chỉnh sửa / xoá mục Điểm danh, kèm hộp thoại xác nhận khi nhấn **Chỉnh sửa**, khi bấm **Lưu chỉnh sửa** và khi bấm **Xoá**.
   - Tất cả user khi nhấn nút **Điểm danh** đều thấy hộp thoại xác nhận lại trước khi mở Google Form.
3. **Xác nhận toàn diện trong “Kho tài liệu” (`DocumentVaultSection.jsx`):**
   - Bổ sung hộp thoại xác nhận cho toàn bộ các thao tác: **Chia sẻ tài liệu**, **Thư mục mới**, **Tạo**, **Chỉnh sửa**, **Lưu chỉnh sửa**, **Mở** và **Xoá** (cả tệp lẫn thư mục).
4. **Ra mắt “Bảng Tin Lớp Học” trong Tab “Lớp học” (`ClassesTab.jsx`, `realtimeSyncService.js`, `App.jsx`):**
   - Đặt thẻ **Bảng Tin Lớp Học** bắt mắt ngay vị trí cũ của mục Điểm danh (dưới Lịch Lớp Học Trực Tuyến, trên Lớp tiếng Nhật).
   - Bấm vào chuyển sang giao diện mới trực quan: dòng đầu tiên là mục **Điểm danh**, bên dưới là **Thông báo & Bản tin các lớp học** đồng bộ thời gian thực.
5. **Nâng cấp Thu hồi tin nhắn (48h) & Xoá tin nhắn không dấu vết (`FloatingActionDock.jsx`, `FriendsChatModal.jsx`, `GroupsTab.jsx`, `App.jsx`, `realtimeSyncService.js`):**
   - Mọi user đều có chức năng xoá tin nhắn kèm hộp thoại xác nhận; sau khi xoá tin nhắn biến mất hoàn toàn và không hiển thị bất kỳ thông báo đã xoá nào trên giao diện tin nhắn.
   - Tin nhắn của mình trong **48 giờ** hiển thị 2 lựa chọn: **Thu hồi (với tất cả mọi người)** và **Chỉ xoá với tôi**; quá 48 giờ hoặc tin nhắn của người khác chỉ hiện **Chỉ xoá với tôi**.
