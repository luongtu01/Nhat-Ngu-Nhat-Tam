# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.100`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Các bản vá từ đợt rà soát toàn diện 145 tệp (`Ver.sw01.100`)
1. **Fix lỗi crash `ReferenceError: handleRequestExit is not defined` (`src/features/welfare/ExamRunner.jsx`):** Định nghĩa đầy đủ `handleRequestExit` (thoát ngay khi đã hoàn thành bài ở màn hình Tổng kết, hoặc mở hộp thoại xác nhận khi đang làm dở) và áp dụng đồng bộ cho cả 2 nút *Danh sách bộ đề* & *Về danh sách bộ đề*.
2. **Fix lỗi mất giải thích 🇯🇵/🇻🇳 trên giao diện Tổng kết (`src/features/welfare/ExamRunner.jsx`):** Sửa lỗi gọi sai tham số `sanitizeExamExplanation(qObj)` sang đúng chữ ký `sanitizeExamExplanation(qObj.explanationJa, 'ja')` và `sanitizeExamExplanation(qObj.explanationVi, 'vi')`.
3. **Chặn lộ 振り仮名 cho câu đọc Kanji JLPT trên màn hình Tổng kết (`src/features/welfare/ExamRunner.jsx`):** Áp dụng `isKanjiReadingQ` cho cả phần câu hỏi và phần giải thích khi hiển thị tóm tắt.
4. **Làm sạch 100% dữ liệu `介護福祉士` (`src/data/kaigoExamBank.js` — 13 bộ / 384 câu):** Gỡ 14 câu dính rác chân trang web (`音声読み上げ用...`, `次の事例を読んで...`, `<領域:...>`, `<総合問題>`, tiêu đề môn kế tiếp), sửa 52 câu ⭕️ cắt cụt/trích nhầm thoại và cân bằng ngoặc cho 16 câu ❌.
5. **Bổ sung 9 khóa dịch 4 ngôn ngữ (`src/lib/uiTranslator.js`):** Hoàn thiện dịch VI/JP/EN/ZH cho nhận xét tổng kết, `Bạn chọn:`, `Đáp án đúng:`, `✓ Đúng`, `✕ Sai`, `⭕️ Đúng`, `❌ Sai` (316 khóa duy nhất).
