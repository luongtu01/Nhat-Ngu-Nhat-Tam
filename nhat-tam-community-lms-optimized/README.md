# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.93`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Các bản vá từ đợt rà soát toàn bộ 142 tệp (`Ver.sw01.93`)
1. **Fallback tự động cho Chat 1-1 (`src/lib/realtimeSyncService.js`):** Bổ sung luồng dự phòng `unsubSentFallback` & `unsubRecvFallback` cho `subscribeUserChatMessagesFromFirestore` (tương tự Thông báo) để Chat 1-1 không bao giờ bị mất tin nhắn nếu composite index `(fromId, ts)` / `(toId, ts)` chưa được deploy trên Firebase Console.
2. **Sửa lỗi mất khử lặp 振り仮名 trong modal & sau khi đăng xuất/đăng nhập lại (`src/components/RubyText.jsx`):** Khôi phục gắn `MutationObserver` trên `document.body` (chỉ theo dõi `childList + subtree`, không theo dõi `attributes`, giữ debounce 160ms) để hộp thoại `[role="dialog"]` ngoài `<main>` và `<main>` tạo mới sau khi đổi tài khoản luôn được khử lặp 振り仮名 chính xác.
3. **Kích hoạt đủ 7 mẫu dịch động & sửa cập nhật thuộc tính động (`src/lib/uiTranslator.js`):**
   - Đưa đủ 7 quy tắc `REGEX_TRANSLATORS` (`Chọn chương (N)`, `X câu • Yp`, `N/M chương`, `Tất cả (N)`, `Đã mở (N)`, `Đang cập nhật (N)`, `Yêu cầu xin vào phòng học đang chờ duyệt (N)`).
   - Cập nhật `translateElementAttrs` đồng bộ với `translateTextNode` để các `placeholder`/`title`/`aria-label` thay đổi động bởi React vẫn được dịch đúng mà không ghi đè mất bản gốc khi đổi ngôn ngữ.
4. **Kế thừa trọn vẹn `Ver.sw01.92`:** Giữ nguyên toàn bộ **15 môn `社会福祉士` (`科目 01〜15` • 1.038 câu `1問1答` • 30 thẻ Kiến thức trọng tâm)**, tối ưu chịu tải 300–400 user, fix đăng nhập ID & link chia sẻ Khách.
