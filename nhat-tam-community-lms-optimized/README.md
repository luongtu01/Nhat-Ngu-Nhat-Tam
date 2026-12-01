# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`v2.9.1` / `v11`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Kết nối Firebase Firestore & Analytics (`nhat-ngu-nhat-tam`)
- Thư viện `firebase` (`^10.14.1`) đã được khai báo sẵn trong `package.json` (khi chạy local dùng `npm install`, trên Vercel tự động cài đặt lúc build).
- File `src/lib/firebase.js` đã kết nối trực tiếp vào dự án **`nhat-ngu-nhat-tam`** (Firestore + Analytics khởi tạo an toàn qua `isSupported()` để không lỗi trên WebView Facebook/Zalo).
- File `src/lib/postsService.js` cung cấp sẵn `createPost` và `subscribePosts` đồng bộ bài đăng cộng đồng chung theo thời gian thực.

## 2 bước bắt buộc trên Firebase Console để bài đăng chung hoạt động
1. Vào [Firebase Console](https://console.firebase.google.com/) → chọn dự án **`nhat-ngu-nhat-tam`** → **Build → Firestore Database** → bấm **Create database** (nên chọn khu vực **`asia-northeast1` (Tokyo)** để tốc độ tải nhanh nhất tại Nhật Bản & Việt Nam).
2. Mở tab **Rules** trong Firestore → dán toàn bộ nội dung file `firestore.rules` (có sẵn trong thư mục gốc) → bấm **Publish**.
