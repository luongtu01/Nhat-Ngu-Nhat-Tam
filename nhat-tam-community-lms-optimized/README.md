# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.95`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Các bản vá từ đợt rà soát toàn bộ 143 tệp (`Ver.sw01.95`)
1. **Sửa bộ đếm nút `Tất cả (N)` trên thanh lọc Tuần (`src/features/LearnWithNhatTamSection.jsx`):** Tách `subLevelFilteredLessons` để khi chọn `N3A (Tuần 1 - 2)`, `N3B (Tuần 3 - 4)` hoặc `N3C (Tuần 5 - 6)`, nút `Tất cả` hiển thị đúng `14` bài của nhóm thay vì `42`.
2. **Đồng bộ nhãn cấp độ `N3A / N3B / N3C` trong hộp thoại xác nhận Test nhanh (`src/features/LearnWithNhatTamSection.jsx`):** Hiển thị `targetLesson?.subLevel || targetLesson?.level` thống nhất với tiêu đề bài học.
3. **Bảo vệ đề bài & đáp án Test nhanh Hán tự N3 khỏi bộ dịch DOM (`src/features/LearnWithNhatTamSection.jsx`):** Gắn `data-no-auto-translate="true"` lên đề bài và 4 lựa chọn tiếng Nhật để không bị ảnh hưởng khi chuyển ngôn ngữ giao diện sang JP/EN/ZH.
4. **Chuẩn hóa 2 câu hỏi dư dấu hai chấm cuối (`src/data/kanjiN3QuickTestData.js`):** Sửa `"飛行："` → `"飛行"` và `"暖房："` → `"暖房"`.
5. **Bổ sung dịch 4 ngôn ngữ cho 3 nút lọc `N3A / N3B / N3C` (`src/lib/uiTranslator.js`):** Khớp đồng bộ tiếng Việt, Nhật, Anh, Trung.
6. **Kế thừa trọn vẹn `Ver.sw01.94`:** Trọn bộ **42 bài Test nhanh Hán tự N3 (652 câu gốc)** không gắn ふりがな & không giải thích dư thừa, cùng **15/20 môn `社会福祉士` (`科目 01〜15` • 1.038 câu `1問1答` • 30 thẻ Kiến thức trọng tâm)**.
