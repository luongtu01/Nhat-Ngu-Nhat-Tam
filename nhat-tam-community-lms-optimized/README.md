# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.60`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Cập nhật mới trong phiên bản `Ver.sw01.60`
1. **Thêm nút “Chỉnh sửa văn bản” đồng bộ thời gian thực cho các bài Đọc hiểu (`DokkaiN3Section.jsx`, `contentTextOverridesService.js`):**
   - Hiển thị nút màu hổ phách **“Chỉnh sửa văn bản”** trên thanh công cụ bài đọc hiểu (N3A / N3B / N3C).
   - Chỉnh sửa trực tiếp: tiêu đề Nhật–Việt, nội dung bài đọc tiếng Nhật, bản dịch tiếng Việt gộp chung, từng câu hỏi, 4 đáp án, đáp án đúng và giải thích; hỗ trợ nút **“Khôi phục bản gốc”**.
2. **Thêm nút “Chỉnh sửa văn bản” đồng bộ thời gian thực cho Trung tâm luyện đề thi (`ExamRunner.jsx`, `WelfareTab.jsx`, `JlptPracticeView.jsx`, `KaigoPracticeView.jsx`, `ShakaiPracticeView.jsx`):**
   - Hiển thị nút **“Chỉnh sửa văn bản”** ngay trên từng câu hỏi ở cả **JLPT (N5–N1)**, **介護福祉士 (115 câu)**, **社会福祉士 (129 câu)** và **Sổ tay câu sai**.
   - Chỉnh sửa trực tiếp môn/phần thi, câu hỏi tiếng Nhật, các đáp án, chọn lại đáp án đúng và giải thích song ngữ Nhật–Việt; hỗ trợ **“Khôi phục bản gốc”**.
3. **Phân quyền nghiêm ngặt (`isSuperOrDeputy`):**
   - Chỉ **Phó Super Admin** và **Super Admin** mới nhìn thấy và sử dụng nút **“Chỉnh sửa văn bản”**; hoàn toàn ẩn với mọi vai trò khác.
