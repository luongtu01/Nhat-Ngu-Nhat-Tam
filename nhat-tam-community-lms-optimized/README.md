# Nhật Ngữ Nhất Tâm — Cộng đồng (`v2.6.0` — Bản Tổng Hợp & Tối Ưu Toàn Diện)

**Chia sẻ yêu thương - Nâng tầm tri thức**

## Hướng dẫn Deploy chuẩn (tránh lỗi `404 DEPLOYMENT_NOT_FOUND` trên Vercel)
1. **Chỉ giữ 1 Project duy nhất trên Vercel** (ví dụ `nhat-ngu-nhat-tam.vercel.app`) và xóa các project trùng lặp khác nối cùng repo GitHub.
2. Vào **Vercel → Project Settings → Build and Deployment**:
   - **Root Directory:** để **trống** (`.`) — KHÔNG trỏ vào thư mục con như `nhat-tam-community-lms-v7`.
   - **Framework Preset:** `Vite`, **Build Command:** `npm run build`, **Output Directory:** `dist`.
3. Giải nén `nhat-tam-community-lms-optimized.zip` và đặt toàn bộ các file (`package.json`, `index.html`, `vercel.json`, `src/`, `public/`, `api/`) **trực tiếp ngay tại thư mục gốc** của kho GitHub `luongtu1st/Nhat-Ngu-Nhat-Tam` (không bỏ vào thư mục con bọc ngoài).
4. Push lên nhánh `main` → Vercel tự build và kích hoạt Production Domain `nhat-ngu-nhat-tam.vercel.app`.
5. Vào **Vercel → Settings → Deployment Protection** và chọn **Disabled** để người dùng vào thẳng trang Đăng nhập của app mà không bị chặn bởi màn hình đăng nhập Vercel.
