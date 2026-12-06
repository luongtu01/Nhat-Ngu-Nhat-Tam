# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.19`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Cập nhật trong phiên bản `Ver.sw01.19`
1. **Đồng bộ thời gian thực dữ liệu `Lớp học` & `Báo cáo` trên iOS, Android và Web:**
   - Kết nối trực tiếp danh sách **`Lớp học`** (`classes/{classId}`) và **`Báo cáo`** (`reports/{reportId}`) với Firebase Firestore để mọi lớp học được tạo, chỉnh sửa hoặc phân công Giáo viên / Học viên trên một thiết bị sẽ tự động hiển thị tức thì trên tất cả điện thoại iPhone/iPad (iOS) và Android.
2. **Tự động làm mới bộ nhớ đệm PWA trên iOS & Android (`public/sw.js` & `AppUpdateManager.jsx`):**
   - Kích hoạt `skipWaiting()` ngay khi cài đặt Service Worker mới và ưu tiên nạp bản HTML mới nhất từ mạng để ứng dụng cài trên màn hình chính điện thoại iOS và Android luôn đồng bộ phiên bản mới nhất với hệ thống.
