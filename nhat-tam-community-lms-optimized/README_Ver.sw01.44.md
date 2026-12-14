# Nhật Ngữ Nhất Tâm — Bản nâng cấp `Ver.sw01.44`

## Nội dung cập nhật trong `Ver.sw01.44`
1. **Đồng bộ 1 chiều toàn bộ 15 kho dữ liệu từ Bản Chính (`nhattam.congdong.org`) sang Bản Test (`src/lib/prodToTestSyncService.js` & `SettingsModal.jsx`):**
   - Phó Super Admin & Super Admin mở **Cài đặt → Cập nhật** trên **Bản Test** sẽ thấy mục **“Đồng bộ dữ liệu từ Bản Chính sang Bản Test”**.
   - Chỉ cần xác nhận 1 lần, hệ thống tự động đọc toàn bộ 15 collection từ Bản Chính (`users`, `profiles`, `avatars`, `posts`, `classes`, `groups`, `documentFolders`, `documentVault`, `quizProgress`, `friendRequests`, `chats`, `notifications`, `supportRequests`, `reports`, `systemConfigs`) và ghi đầy đủ sang cơ sở dữ liệu Bản Test.
   - Kèm kịch bản dòng lệnh `scripts/sync-prod-to-test.mjs` (`npm run sync:prod-to-test`) nếu muốn chạy đồng bộ trực tiếp từ terminal.
2. **Giữ nguyên chốt chặn bảo vệ dữ liệu trên Bản Chính (`src/lib/firebase.js`):**
   - Kết nối tới Bản Chính chỉ khởi tạo ở chế độ đọc (`productionReadOnlyDb`) trên môi trường Test và không bao giờ thực hiện bất kỳ thao tác ghi nào lên Bản Chính.
   - Mọi dữ liệu tạo, sửa, xóa khi chạy trên Bản Test chỉ ghi vào dự án Firebase Test riêng biệt, tuyệt đối không xuất hiện trên `nhattam.congdong.org`.
3. **Kế thừa trọn vẹn toàn bộ tính năng đến `Ver.sw01.43` & đồng bộ 4 ngôn ngữ (`VI` / `JP` / `EN` / `ZH`).**
