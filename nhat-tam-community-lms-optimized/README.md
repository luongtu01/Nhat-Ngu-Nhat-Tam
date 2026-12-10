# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.32`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Cập nhật & Vá lỗi hệ thống trong phiên bản `Ver.sw01.32`
1. **Khắc phục lỗi chặn build trên Vercel (`src/lib/i18n.js`):** Xoá khóa `welfare.hubSubtitle` bị rỗng ở cả 4 ngôn ngữ (`vi`, `jp`, `en`, `zh`) để lệnh kiểm tra `node scripts/check-i18n.mjs && vite build` luôn vượt qua 100%.
2. **Bật đồng bộ dịch giao diện sau khi đăng nhập (`src/App.jsx`):** Gắn `<UiDomTranslator lang={lang} />` vào nhánh giao diện chính sau khi đăng nhập giúp toàn bộ giao diện chuyển đổi chuẩn sang Tiếng Nhật / Tiếng Anh / Tiếng Trung.
3. **Sửa số liệu Quiz trong báo cáo Excel / CSV (`src/lib/excelExport.js`):** Đọc đúng trường `masteredQuestionIds` (kèm dự phòng `masteredIds`) để cột *Số câu nắm vững (Quiz)* hiển thị chính xác.
4. **Sửa lỗi nút Copy link mời bạn bè trên iOS / WebView (`src/lib/deviceNotifications.js`, `src/App.jsx`):** Gắn cờ `data-allow-system-copy="true"` cho bộ sao chép hệ thống để không bị chặn bởi cơ chế bảo vệ nội dung im lặng.
5. **Chống hoàn tác dữ liệu đã phân trang (`src/App.jsx`):** Cập nhật đồng bộ lạc quan vào cả state và `olderPostsRef` / `olderVaultFilesRef` khi sửa bài, bình luận, ghim/thả cảm xúc, sửa/xoá/chia sẻ tài liệu cũ.
6. **Miễn trừ sao chép hồ sơ cho Phó Super Admin & Super Admin (`src/components/UserProfileModal.jsx`).**
7. **Sửa vòng đời đồng hồ đếm ngược thi bấm giờ (`src/features/welfare/ExamRunner.jsx`):** Tách logic nộp bài tự động khi hết giờ sang `useEffect` độc lập chuẩn React StrictMode.
8. **Đồng bộ điều hướng từ Menu → Luyện đề nhanh (`src/features/WelfareTab.jsx`).**
9. **Tối ưu bảo mật & tương thích khóa Gemini API (`api/ai-tutor.js`, `api/moderate-image.js`, `api/translate.js`):** Chuyển sang gửi khóa qua header chuẩn `x-goog-api-key` (đã `trim()`).
10. **Đồng bộ giao diện popup thông báo tin nhắn mới (`src/App.jsx`):** Chuyển sang tông xanh nhạt dịu mắt (`emerald-100`) khớp với nút nổi `💬`.
