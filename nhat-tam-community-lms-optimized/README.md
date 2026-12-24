# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.86`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Các nâng cấp trong phiên bản `Ver.sw01.86`
1. **Tích hợp bộ `1問1答` cho 科目 04 & 科目 05 (`src/data/shakaiGenri1Mon1To.js`, `src/data/shakaiHosho1Mon1To.js`, `src/data/shakaiExamBank.js`, `ShakaiPracticeView.jsx`):**
   - **科目 04: 社会福祉の原理と政策** — **80 câu `1問1答`** chia 6 chương (I: 24 câu/8p, II: 22 câu/7p, III: 10 câu/3p, IV: 12 câu/4p, V: 6 câu/3p, VI: 6 câu/3p; tổng hợp 27 phút).
   - **科目 05: 社会保障** — **90 câu `1問1答`** chia 4 chương (I: 18 câu/6p, II: 22 câu/7p, III: 26 câu/9p, IV: 24 câu/8p; tổng hợp 30 phút).
   - Tổng ngân hàng Luyện đề `社会福祉士` hiện đạt **856 câu / 20 lĩnh vực**, trong đó 5 môn đầu (`科目 01–05`) đều có chế độ chọn từng chương nhỏ hoặc làm tổng hợp toàn môn.
2. **Mở rộng từ điển 振り仮名 thống nhất toàn hệ thống (`src/components/RubyText.jsx`):**
   - Bổ sung hơn **250 cụm thuật ngữ** mới về nguyên lý phúc lợi, chính sách và an sinh xã hội vào từ điển Ruby thống nhất (vượt mốc `4.100` cụm từ), giữ nguyên quy tắc chỉ gắn trên 漢字 và không lặp lại 振り仮名 của các chữ 漢字 đã xuất hiện trong cùng 1 giao diện.
