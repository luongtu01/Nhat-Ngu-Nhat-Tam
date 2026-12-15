# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.54`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Bản sửa lỗi tự động đăng xuất & Online ảo `Ver.sw01.54`
1. **Tự động đăng xuất 100% user thường khi bước vào khung giờ bảo trì (23:30 – 04:00 JST) (`storage.js`, `maintenanceSchedule.js`, `MaintenanceGate.jsx`):**
   - Lưu dấu thời gian `loggedInAt` trong phiên đăng nhập (`sessionStorage` & `localStorage`).
   - Mọi tài khoản thường (ngoại trừ `luongtu1st`) có phiên đăng nhập trước mốc `23:30 JST` gần nhất đều bị tự động đăng xuất triệt để — kể cả khi người dùng đã tắt trình duyệt trước 23:30 và mở lại vào sáng hôm sau.
2. **Xóa sạch hoàn toàn trạng thái “Online ảo” trên hệ thống & Firestore (`realtimeSyncService.js`, `App.jsx`, `MaintenanceGate.jsx`):**
   - Trong khung giờ bảo trì (`23:30 – 04:00 JST`), `isUserOnlineNow()` chỉ tính duy nhất tài khoản `luongtu1st` là Online, đồng thời hệ thống tự động quét (`sweepStaleAndMaintenanceOnlineUsersInFirestore`) để ghi `isOnline: false` lên Firestore cho toàn bộ các tài khoản thường đang bị kẹt Online.
   - Ngoài khung giờ bảo trì, bổ sung nhịp tim duy trì trạng thái Online mỗi 4 phút và tự động chuyển Offline sau 10 phút không có tín hiệu hoạt động (`ONLINE_STALE_TIMEOUT_MS`), khắc phục dứt điểm hiện tượng user tắt đột ngột trình duyệt điện thoại vẫn hiện Online mãi.
