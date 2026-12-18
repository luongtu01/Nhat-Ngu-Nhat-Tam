# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.65`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Cập nhật phiên bản `Ver.sw01.65`
1. **Thêm dòng mô tả “Đã fix các lỗi xuất hiện trong phiên bản cũ” trong mục “Cập nhật”:**
   - Hiển thị trực tiếp trong tab **Cài đặt → Cập nhật** (`src/components/SettingsModal.jsx`, `src/lib/i18n.js` đủ 4 ngôn ngữ Việt – Nhật – Anh – Trung).
   - Đồng bộ trong thông báo nâng cấp **CẬP NHẬT MỚI** (`src/lib/constants.js` và `public/version.json`).
2. **Kế thừa trọn vẹn `Ver.sw01.64`:**
   - Nút **“ふりがな (Ruby): Bật / Tắt”** ngay cạnh **“Dịch tiếng Việt: Bật / Tắt”** trong Giáo án bài giảng (Đọc hiểu N3), đồng bộ cùng Học cùng Nhất Tâm và Trung tâm luyện đề.
   - Đã hiệu đính lỗi OCR nhỏ ở `N3A - Bài 03 (駐輪禁止のお願い)`.
