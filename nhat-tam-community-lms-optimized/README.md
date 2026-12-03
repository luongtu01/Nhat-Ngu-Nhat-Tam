# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`v2.12.12` / `v14.12`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Các tối ưu hoàn thiện trong phiên bản v14.3 (`v2.12.3`)
1. **Chuẩn hóa tab Thông báo trong Cài đặt:**
   - Đổi tên thành **`Thông báo trên màn hình`** và **`Thông báo trên ứng dụng`**, cả 2 mục đều **mặc định BẬT** khi tải app và cho phép user bật/tắt tùy ý.
   - Đã xóa dòng chữ thừa *"Mở đường dẫn... thêm vào màn hình chính"* khỏi mục Thông báo.
2. **Tắt hoàn toàn chu kỳ gửi tín hiệu 25 giây:**
   - Trạng thái Online/Offline trên iOS & Android được đồng bộ gọn nhẹ qua các sự kiện tức thời (`login`, `logout`, `visibilitychange`, `pagehide`, `online/offline`), tiết kiệm pin và lượt ghi Firestore.
3. **Hiệu ứng tuyết rơi độc lập (`SnowfallPresencePulse.jsx`):**
   - Cứ cách **1 phút**, hiệu ứng tuyết rơi nhẹ sẽ chạy trong **5 giây** (chạy thuần CSS GPU, tự tạm dừng khi ẩn tab).
4. **Cài sẵn 6 tài khoản mặc định của hệ thống & hiển thị đầy đủ trong tab Quản trị:**
   - Super Admin (`luongtu1st`), Phó Super Admin (`nhattam2020`), Admin (`minhhien03`, `nhattam01`), Giáo viên thiện nguyện (`kimngan01`), Học viên (`ngoclam01`).
   - Tự động bổ sung nếu thiếu trên Firestore/thiết bị mà không ghi đè các chỉnh sửa vai trò của Super Admin / Phó Super Admin.
5. **Thay `"Người dùng bình thường"` → `"Thành viên"`** đồng bộ trên toàn bộ giao diện và bảng quản trị.

## Tối ưu giao diện bổ sung trong bản v14.4 (`v2.12.4`)
- **Nút Chat nổi trên giao diện chính (`💬`):** Màu xanh lá cây, độ mờ 50% (`bg-green-600/50`), đặt cách một khoảng nhỏ ngay phía trên mục **Quản trị** (góc dưới phải); tự động hiển thị thông báo **bằng số** khi có tin nhắn chưa đọc và đánh dấu đã đọc ngay khi mở hội thoại.
- **Hiển thị số người online ngay dưới icon `一心`:** Hiện gọn dạng **`on: {số người}`** ngay bên dưới logo trái tim ở Header.

## Tối ưu giao diện tab Quản trị trong bản v14.5 (`v2.12.5`)
- **Quản lý User chia 5 cột chính:** `Thành viên` | `Admin` | `Phó / Super Admin` | `Tài khoản bị báo cáo` | `Tài khoản vi phạm` — có thanh tìm kiếm **`🔍`** lọc tức thì theo tên, ID, vai trò, giới tính, mục tiêu và tùy chọn xem đủ 5 cột hoặc phóng to từng cột trên điện thoại.
- **Quản lý lớp học chia 8 mục con:** `Lớp N5`, `Lớp N4`, `Lớp N3`, `Lớp N2`, `Lớp N1`, `Lớp 介護`, `Lớp tiếng Anh`, `Lớp tiếng Trung` — có tạo/xóa lớp theo từng mục và ô tìm kiếm `🔍` thêm/xóa Giáo viên, Học viên ngay trong từng lớp.

## Tối ưu giao diện Đăng nhập & Tạo tài khoản trong bản v14.6 (`v2.12.6`)
- **Nút hiện/ẩn mật khẩu (`👁`):** Đặt ngay trong ô nhập mật khẩu ở vị trí ngoài cùng bên phải cho cả ô *Mật khẩu* (Đăng nhập) và *Mật khẩu*, *Xác nhận mật khẩu* (Tạo tài khoản mới).
- **Hỗ trợ `"Tôi quên mật khẩu"` tự động sau khi nhập sai mật khẩu quá 5 lần (đếm ngầm):** Mở màn hình hỗ trợ kết nối trực tiếp qua biểu tượng **Facebook** rút gọn đến Admin Lương Tú (`https://www.facebook.com/luongtu1st`) và Tập thể Admin Thiện Nguyện Nhật Ngữ Nhất Tâm (`https://www.facebook.com/ThienNguyenNhatNguNhatTam`).

## Sửa lỗi lưu trữ ảnh Avatar vĩnh viễn trên iOS & Android trong bản v14.7 (`v2.12.7`)
- **Lưu trữ Avatar 3 tầng (`src/lib/avatarStore.js` + `firestore.rules`):** Lưu đồng thời lên **Firebase Firestore** (cả `users/{id}` đầy đủ định danh lẫn kho riêng `avatars/{id}`), **IndexedDB** (vượt giới hạn 5MB `localStorage` trên iPhone/Android) và bộ đệm `localStorage` để ảnh Avatar của tất cả user luôn tồn tại vĩnh viễn trên mọi thiết bị cho tới khi người dùng tự đổi/gỡ ảnh.
- **Tối ưu giải mã & nén ảnh cho iOS / Android (`src/lib/imageUtils.js`):** Hỗ trợ nhận diện cả ảnh có `file.type` rỗng / HEIC trên thư viện điện thoại, giải mã qua `createImageBitmap` / `ObjectURL` (không tràn RAM Safari) và nén thích ứng 240×240 JPEG ≤ 55KB.
- **Hiển thị Avatar đồng bộ khắp ứng dụng:** Tự đồng bộ `UserProfileModal` với dữ liệu thời gian thực và hiển thị ảnh Avatar trên cả danh sách **Bạn bè / Đang online** (`FriendsChatModal.jsx`).

## Lưu trữ thông tin Hồ sơ cá nhân vĩnh viễn trong bản v14.8 (`v2.12.8`)
- **Kho lưu trữ Hồ sơ 3 tầng (`src/lib/profileStore.js` + `firestore.rules`):** Tất cả tài khoản user có thể tự do chỉnh sửa **`Tên hiển thị`**, **`Giới tính`**, **`Giới thiệu bản thân`**, và **`Mục tiêu học tập`**. Dữ liệu được lưu đồng thời lên **Firebase Firestore** (cả `users/{id}` lẫn `profiles/{id}`), **IndexedDB**, và **`localStorage`** kèm dấu thời gian `profileUpdatedAt` để giữ nguyên vĩnh viễn trên mọi thiết bị cho tới khi chính user tự cập nhật mới hoặc tự thay đổi.

## Tính năng Thay đổi mật khẩu mới trong mục Sửa Hồ sơ (`v2.12.12` / `v14.12`)
- **Mục `"Thay đổi mật khẩu mới"` trong Hồ sơ → Sửa:** Tất cả tài khoản user đều có thể tự đổi mật khẩu mới tùy ý (bỏ trống nếu giữ nguyên mật khẩu cũ), tích hợp biểu tượng **`👁`** ở góc ngoài cùng bên phải trong ô nhập để kiểm tra ký tự chính xác, kiểm tra tối thiểu 6 chữ số/ký tự và không chứa ký tự đặc biệt, sau đó lưu đồng bộ lên Firestore + IndexedDB + `localStorage`.

## Nút Thông báo nổi (`🌐`) & Tiêu đề gọn trong bản v14.10 (`v2.12.10`)
- **Nút Thông báo nổi (`🌐`, độ mờ 60%):** Đặt cách một khoảng vừa phải ngay phía trên nút **`💬`**, tổng hợp tất cả thông báo hệ thống, hiển thị badge số thông báo chưa đọc giống nút **`💬`** và mở thẳng giao diện **Thông báo** khi nhấn.
- **Đổi tiêu đề `"Trung tâm thông báo chi tiết"` → `"Thông báo"`** đồng bộ trên 4 ngôn ngữ (VI / JP / EN / ZH).

## Giao diện thả bay lên cho 🌐 & 💬 + Thông báo màn hình góc dưới phải trong bản v14.11 (`v2.12.11`)
- **Cơ chế thả bay lên (`src/components/FloatingActionDock.jsx`):** Nhấn nút **`🌐`** (Thông báo) hoặc **`💬`** (Chat) sẽ bật ra khung nhỏ gọn thả bay lên ngay từ nút bấm (đóng tự động khi bấm ra ngoài hoặc nhấn `Esc`), dễ đọc và không che toàn bộ ứng dụng.
- **Tách biệt hoàn toàn tin nhắn khỏi Thông báo:** Tin nhắn Chat không còn xuất hiện trong mục Thông báo; mọi tin nhắn chưa đọc hiển thị trực tiếp bằng số ngay trên nút **`💬`** và cạnh từng bạn bè trong khung Chat.
- **Thông báo trực tiếp lên màn hình điện thoại & góc dưới cùng bên phải máy tính:** Cả thông báo hệ thống (Admin, bài viết bạn bè, bình luận, nhóm) và tin nhắn mới đến từ Firestore đều đẩy biểu ngữ trực tiếp lên màn hình điện thoại (iOS/Android OS Notification) và góc dưới cùng bên phải màn hình máy tính/app theo thời gian thực.

## Tối ưu hiệu ứng tuyết rơi mỏng nhẹ trong bản v14.12 (`v2.12.12`)
- **Chu kỳ tuyết rơi (`src/components/SnowfallPresencePulse.jsx` & `src/index.css`):** Cứ mỗi **30 giây**, tuyết rơi liên tục trong **10 giây** (mờ dần êm ái ở 1.4 giây cuối rồi gỡ hoàn toàn khỏi DOM trong 30 giây nghỉ) với 14 bông tuyết nhỏ (8–12px, độ mờ dịu 0.38–0.52), thuần CSS GPU, `pointer-events-none` và lớp nền `z-20` dưới toàn bộ thanh điều hướng/nút bấm/modal để không cản trở thao tác hay đọc chữ.
