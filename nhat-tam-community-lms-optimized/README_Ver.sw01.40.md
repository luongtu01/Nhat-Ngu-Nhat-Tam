# Nhật Ngữ Nhất Tâm — Bản cập nhật `Ver.sw01.40` (Patch tích hợp đầy đủ từ `Ver.sw01.37`)

## Các lỗi đã được khắc phục triệt để trong `Ver.sw01.40`
1. **Khắc phục lỗi không mở được khung `💬` và `🌐` trên trình duyệt máy tính:**
   - Sửa lỗi xung đột CSS `active:scale-95` trên 4 nút xoay bán nguyệt (`💬`, `🌐`, `☎️`, `❤️`) vốn làm nút bị nhảy về tâm dưới `⭐️` khi nhấn chuột xuống trên máy tính khiến `onClick` không kích hoạt.
   - Chuyển hiệu ứng thu phóng khi bấm vào biểu tượng bên trong (`.nt-star-orbit-emoji`), bổ sung độ trễ chống đóng nhầm (`220ms`) trong `FloatingActionDock.jsx` và nâng lớp hiển thị lên `z-[55]`.
2. **Phóng to cân đối 4 nút `💬`, `🌐`, `☎️`, `❤️` và chống tự biến mất khi bấm lệch:**
   - Phóng to nút trung tâm **`⭐️`** lên `48×48px` (`w-12 h-12`) và 4 nút **`💬`, `🌐`, `☎️`, `❤️`** lên `44×44px` (`w-11 h-11`) với bán kính xoay `76px` hài hòa.
   - Bổ sung **đĩa đệm đón chạm bán nguyệt** phía sau 4 nút và mở rộng vùng bấm (`before:-inset-2`) giúp bấm chính xác và không tự đóng menu khi bấm lệch nhẹ.
3. **Bảo vệ tài khoản an toàn khi thoát ra và đăng nhập trên thiết bị khác:**
   - Tự động xóa tên đăng nhập của tài khoản hiện tại khỏi mọi bộ nhớ đệm `nt_deleted_users_v1` cũ trên thiết bị mới và đồng bộ đầy đủ bản ghi tài khoản (`usernameLower`, `accessStatus: 'active'`, `isOnline: true`) lên Firestore ngay khi vào ứng dụng.
4. **Tích hợp sẵn toàn bộ nâng cấp JLPT `Ver.sw01.39`:**
   - 100 bộ đề JLPT (`N5 ~ N1`) × **20 câu hỏi học thuật / đề** (310 câu chuẩn JEES), xáo trộn ngẫu nhiên (random) câu hỏi & 4 đáp án ở mỗi lượt thi.

## Hướng dẫn cập nhật lên GitHub & Vercel
1. Giải nén **`nhat-tam-community-lms-Ver.sw01.40-patch.zip`** (10 tệp mã nguồn giữ nguyên đúng đường dẫn thư mục).
2. Tải đè các tệp vào đúng thư mục tương ứng trên nhánh `main` của kho GitHub (không cần xóa tệp cũ nào) → nhấn **Commit changes**.
3. *(Tùy chọn tăng cường trong `src/App.jsx`)*: Nếu muốn truyền trực tiếp `onOpenDockPanel={setDockPanel}` cho `<ContactAdminDock />` và bảo vệ thêm trong `handleLoginUser`, chỉ cần cập nhật theo đoạn hướng dẫn đã gửi kèm trong cuộc trò chuyện.
