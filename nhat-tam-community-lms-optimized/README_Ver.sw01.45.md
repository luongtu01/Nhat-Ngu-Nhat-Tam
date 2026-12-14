# Nhật Ngữ Nhất Tâm — Bản nâng cấp `Ver.sw01.45`

## Nội dung cập nhật trong `Ver.sw01.45`
1. **Hệ thống đường dẫn trực tiếp gọn đẹp cho toàn bộ các tab & mục con (`src/lib/appRouter.js` & `src/components/AppUrlRouterBridge.jsx`):**
   - **Cộng đồng:** `/congdong`
   - **Lớp học:** `/lophoc`, `/lophoc/tieng-nhat`, `/lophoc/tieng-nhat/n5` ~ `/n1`, `/lophoc/kaigo`, `/lophoc/tu-hoc`
   - **Phúc lợi:** `/phucloi`, `/phucloi/luyen-de` (`/jlpt`, `/kaigo`, `/shakai`), `/phucloi/tai-lieu`, `/phucloi/bang-xep-hang`
   - **Nhóm:** `/nhom`
   - **Từ vựng & Học cùng Nhất Tâm:** `/tuvung`, `/tuvung/hoc-cung-nhat-tam`, `/tuvung/hoc-cung-nhat-tam/n3/han-tu` (`/tu-vung`, `/ngu-phap`), `/tuvung/hoc-cung-nhat-tam/bai/<ma-bai-hoc>`
   - **Tài liệu & Giáo án:** `/tailieu`, `/tailieu/giao-an`, `/tailieu/kho-tai-lieu`
   - **Quản trị:** `/quantri`, `/quantri/nguoi-dung`, `/quantri/lop-hoc`, `/quantri/vi-pham`, `/quantri/bao-cao`
   - **Giới thiệu & Thông báo:** `/gioithieu`, `/thongbao`
2. **Giữ nguyên giao diện hiện tại khi tải lại trang (`F5` / Refresh):**
   - Khi người dùng tải lại trang, hệ thống làm mới toàn bộ dữ liệu nhưng tự động khôi phục đúng tab và mục con đang mở theo URL trên thanh địa chỉ thay vì quay về tab Cộng đồng.
3. **Kế thừa trọn vẹn toàn bộ nâng cấp đến `Ver.sw01.44` & đồng bộ 4 ngôn ngữ (`VI` / `JP` / `EN` / `ZH`).**
