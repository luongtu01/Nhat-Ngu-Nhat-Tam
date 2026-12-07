# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.23`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Cập nhật trong phiên bản `Ver.sw01.23`
1. **Khắc phục lỗi `ReferenceError: Video is not defined` trong `src/components/FloatingActionDock.jsx`:**
   - Bổ sung khai báo `import { ..., Video } from 'lucide-react'` trong `FloatingActionDock.jsx` để hiển thị biểu tượng phòng học cho thông báo xin/duyệt quyền vào phòng học mà không gây sập giao diện.
2. **Tự động dọn bộ nhớ đệm Service Worker cũ & hiển thị chi tiết kỹ thuật (`ErrorBoundary.jsx`, `main.jsx`, `sw.js`).**
3. **Bảo vệ tuyệt đối dữ liệu App bản chính thức (`nhattam.congdong.org`):**
   - Toàn bộ dữ liệu bản Test (`*.vercel.app`, `localhost`) sử dụng không gian `test_*` tách biệt hoàn toàn.
