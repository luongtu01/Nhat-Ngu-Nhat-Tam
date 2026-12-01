# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`v2.8.0` / `v9`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Các nâng cấp hoàn thiện trong phiên bản v9 (`v2.8.0`)
1. **Gọn giao diện tab Cộng đồng:** Gỡ hiển thị số người online (`On: ...`) khỏi tab Cộng đồng và thanh tiêu đề; vẫn giữ nguyên quản lý Online/Offline cho Super Admin & Phó Super Admin trong Bảng điều khiển.
2. **100 Bộ đề Luyện thi JLPT (20 bộ đề × 5 cấp độ N5, N4, N3, N2, N1):**
   - Tách riêng trong `src/data/jlptExamBank.js`, bám sát định dạng kỳ thi chính thức (文字・語彙・文法・★並べ替え・短文読解) và kho đề luyện thi cộng đồng Nhật Ngữ Nhất Tâm, có lưu điểm cao nhất theo từng bộ đề.
3. **10 Bộ đề Luyện thi 社会福祉士 (`src/data/shakaiExamBank.js`):**
   - Đối chiếu 10 kỳ thi Quốc gia gần nhất (`第29回 〜 第38回`) theo chương trình mới 19 môn, gắn đường dẫn đối chiếu trực tiếp sang `https://shakaifukushi.kakomonn.com/`, hỗ trợ câu 1–2 đáp án và 事例問題.
4. **10 Bộ đề Luyện thi 介護福祉士 (`src/data/kaigoExamBank.js`):**
   - Đối chiếu 10 kỳ thi Quốc gia gần nhất (`第29回 〜 第38回`) đủ 4 lĩnh vực / 13 môn và 総合問題, gắn đường dẫn đối chiếu trực tiếp sang `https://kaigofukushi.kakomonn.com/`.
5. **Tách 3 giao diện riêng biệt trong tab Phúc lợi (`src/features/welfare/`):**
   - `JlptPracticeView.jsx` (Indigo), `KaigoPracticeView.jsx` (Emerald), `ShakaiPracticeView.jsx` (Rose) — lazy-load độc lập, kèm màn hình chọn phân hệ rõ ràng và liên kết trực tiếp từ Menu.
6. **Bổ sung 14 bài giảng chuẩn trong tab Giáo án (`src/data/lessonsArchive.js`):**
   - Xây dựng theo cấu trúc giảng dạy thực tế của Nhóm Thiện Nguyện Nhật Ngữ Nhất Tâm (N5, N4 Minna no Nihongo; N3 Ngữ pháp / Kanji & Dokkai / Từ vựng & Kaiwa; N2 Ngữ pháp / Dokkai & Kanji / Nghe hiểu & Cẩm nang GV; N1 Mimikara & Tango 3000; nhóm tự học 介護福祉士 & 社会福祉士), kèm lọc cấp độ & tìm kiếm.
