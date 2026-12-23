# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.79`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Các bản sửa lỗi trong phiên bản `Ver.sw01.79`
1. **Fix lỗi deploy Vercel (SyntaxError / Unexpected token `}`):**
   - Khắc phục dấu ngoặc `}` dư và biến chưa khai báo `sharedUnsubFallback` trong `src/lib/learnLessonOverridesService.js` (dòng 66–73).
2. **Chuẩn hóa mã nguồn:**
   - Đưa toàn bộ câu lệnh `import` trong `src/features/LessonsTab.jsx` lên đầu tệp (trước các khai báo `lazy(...)`, hằng số và component nội bộ).
   - Xóa các biến fallback không còn dùng (`unsubDokkaiFallback`, `unsubExamFallback`, `unsubKaiwaFallback`) và khối `if` rỗng trong `src/lib/contentTextOverridesService.js`.
   - Đồng bộ chuỗi dịch `Xác nhận chia sẻ vào Tài liệu học tập` trong `src/lib/uiTranslator.js`.
3. **Kế thừa trọn vẹn toàn bộ nâng cấp từ `Ver.sw01.78`:**
   - Bảo trì bắt buộc đăng xuất tất cả user lúc `00:00:00 JST` (chỉ duy nhất `ID: luongtu1st` có thể đăng nhập lại trong khung `00:00–03:59:59 JST`).
   - Tối ưu chịu tải 300 user đồng thời (IndexedDB cache, tách `deviceSessions/{uid}` & `starBadges/{uid}`, `getCountFromServer`, lazy-loading).
   - Cơ cấu tab mới: *Luyện đề*, *Bảng xếp hạng*, chuyển *Tài liệu học tập* vào mục *Từ vựng*, phân loại *Xem kết quả* theo từng *Lớp học*, và *Giáo án bài giảng* (*Hội thoại*) chỉ hiển thị ở mục `N3`.
