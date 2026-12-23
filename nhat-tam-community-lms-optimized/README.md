# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.80`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Thay đổi trong phiên bản `Ver.sw01.80`
1. **Khử trùng lặp 振り仮名 chặt chẽ theo từng chữ 漢字 trên cùng giao diện (`src/components/RubyText.jsx`):**
   - Trong cùng 1 màn hình/bài học, nếu một từ hoặc toàn bộ các chữ 漢字 bên trong từ đã hiển thị 振り仮名 ở vị trí trước đó (ví dụ: `介護福祉士` → `介護`, `社会福祉士` → `社会`, `科目別` → `科目別`, `日本語` → `日本`...), các lần lặp lại phía sau sẽ tự động ẩn 振り仮名 (và giữ nguyên quy tắc không bao giờ gắn 送り仮名 lên trên chữ 漢字).
2. **Đổi mục “Yêu đời” thành “Mệt mỏi” (`😮‍💨`) (`src/lib/moodHealthService.js`, `src/lib/uiTranslator.js`):**
   - Cập nhật đồng bộ 5 trạng thái tâm trạng trong hộp thoại *“Hôm nay tâm trạng của bạn như thế nào?”* và thống kê *Sức khỏe 💚* trong tab *Quản trị* (giữ tương thích ngược hiển thị các bản ghi cũ trước đó).
