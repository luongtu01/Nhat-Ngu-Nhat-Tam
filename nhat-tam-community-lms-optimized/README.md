# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.76`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Nâng cấp & sửa lỗi trong phiên bản `Ver.sw01.76`
1. **Gộp các dạng câu hỏi Test nhanh Từ vựng N3 thành từng `問題` (`src/features/LearnWithNhatTamSection.jsx`):**
   - Nhóm tất cả các câu có cùng yêu cầu (`正しいほうを選びなさい。`, `（　）にはどれが入りますか。一つ選びなさい。`, `（　）に入れるのに最もよいものを一つ選びなさい。`, `説明に最もあうことばを一つ選びなさい。`, `【　】に意味が最も近いものを一つ選びなさい。`, `つぎのことばの使い方として最もよいものを一つ選びなさい。`) thành từng khối **`問題1`**, **`問題2`**, **`問題3`**... liên tiếp, không lặp lại dòng hướng dẫn ở từng câu.
2. **Hộp thoại xác nhận khi nhấn “Test nhanh” (`src/features/LearnWithNhatTamSection.jsx`):**
   - Khi nhấn nút **Test nhanh** (hoặc **Làm lại / Đổi bộ câu hỏi**), hiển thị hộp thoại xác nhận lại gồm tên bài học, số câu hỏi (`練習` & `実戦問題`) với 2 nút **Hủy** / **Xác nhận bắt đầu**.
3. **Khử trùng lặp 振り仮名 toàn hệ thống trên cùng 1 giao diện (`src/components/RubyText.jsx`, `src/App.jsx`, `src/index.css`, `src/components/RubyEditorModal.jsx`):**
   - Bổ sung `<RubyGlobalDeduplicator />` chạy toàn cục: trong cùng 1 màn hình/bài học, mỗi cặp chữ 漢字 + cách đọc giống nhau chỉ hiện 振り仮名 **1 lần duy nhất ở vị trí đầu tiên**; mọi lần lặp lại phía sau tự động ẩn `<rt>` bằng `data-ruby-dup="1"` (không ảnh hưởng React reconciliation và không ẩn vùng xem trước trong trình sửa Ruby).
