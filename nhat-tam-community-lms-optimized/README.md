# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.30`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Cập nhật trong phiên bản `Ver.sw01.30`
1. **Rà soát & chuẩn hóa toàn bộ 420 câu Quiz + 208 câu Luyện đề (JLPT N5–N1, 介護福祉士, 社会福祉士):**
   - Sửa triệt để toàn bộ câu hỏi sai ngữ pháp, dễ gây hiểu nhầm hoặc có nhiều đáp án đúng trong `src/data/nhatTamQuizCollections.js` và `src/data/jlptExamBank.js`.
   - Loại bỏ toàn bộ số đáp án ghi cứng gây lệch sau khi xáo trộn trong `src/data/kaigoExamBank.js` và `src/data/shakaiExamBank.js`.
   - Bổ sung phần **Giải thích bắt buộc** cho 100% câu hỏi và khối **Vì sao chưa đúng** ngắn gọn, dễ hiểu kèm bộ lọc xem lại câu sai trong `WelfareLeaderboardView.jsx` và `ExamRunner.jsx`.
2. **Khắc phục triệt để lỗi lặp lại thông báo & tin nhắn đã xem khi tải lại trang:**
   - Đồng bộ cờ khởi tạo hoàn chỉnh cho cả 2 luồng `onSnapshot` trong `subscribeUserChatMessagesFromFirestore` và `subscribeUserNotificationsFromFirestore` (`src/lib/realtimeSyncService.js`).
   - Lưu bền vững danh sách ID đã thông báo theo từng tài khoản, lọc bỏ tin nhắn đã đọc (`readByReceiver` / `chatReadMap`) và các sự kiện cũ trước thời điểm tải trang (`sessionStartedAtRef`) trong `src/App.jsx`.
