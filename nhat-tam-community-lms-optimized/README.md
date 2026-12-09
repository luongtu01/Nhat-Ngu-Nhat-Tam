# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.29`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Cập nhật trong phiên bản `Ver.sw01.29`
1. **Mở rộng ô nhập mô tả tài liệu & khung soạn tin nhắn (4 dòng) kèm xác nhận lưu Kho tài liệu:**
   - Mở rộng ô nhập mô tả trong mục **Chia sẻ tài liệu** (`<textarea rows={4}>`) và bổ sung hộp thoại xác nhận lại trước khi nhấn **Lưu vào Kho tài liệu**.
   - Mở rộng ô nhập tin nhắn lên 4 dòng trong toàn bộ khung chat 1-1 (**Chat nổi**, **Bạn bè & Chat**) và **Thảo luận Nhóm** để nhập tin nhắn dài thoải mái.
2. **Thu hồi tin nhắn cho tất cả User (xóa hoàn toàn khỏi hệ thống + xác nhận lại):**
   - Mọi người dùng có thể bấm **Thu hồi** trên tin nhắn do mình gửi, xác nhận trong hộp thoại và xóa hoàn toàn tin nhắn khỏi hệ thống (`deleteDoc` trên Firestore kèm dự phòng xóa mềm).
3. **Chỉnh sửa tài liệu trong mục Chia sẻ tài liệu (có xác nhận trước khi hoàn thành):**
   - Bổ sung nút **Sửa** cho từng tài liệu trong Kho tài liệu để cập nhật tên, thư mục, đường dẫn và mô tả 4 dòng kèm hộp thoại xác nhận trước khi áp dụng.
4. **Chặn sao chép văn bản im lặng toàn hệ thống (miễn trừ Phó Super Admin & Super Admin):**
   - Chặn sao chép (`copy`, `cut`, chọn văn bản ngoài ô nhập, phím tắt `Ctrl/Cmd+C`) một cách im lặng không hiển thị thông báo cho toàn bộ tài khoản từ Admin trở xuống và thành viên.
5. **Giao diện giới thiệu tính năng mới trực quan trong mục Cập nhật phiên bản mới:**
   - Nâng cấp hộp thoại **Đã có phiên bản mới** và mục **Cài đặt → Cập nhật** với thẻ mô tả tính năng ngắn gọn, dễ hiểu, đồng bộ tự động từ `public/version.json`.
