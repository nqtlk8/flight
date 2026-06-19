# Quy trình & Nghiệp vụ cốt lõi (Business Logic) - Frontend

Tài liệu này giải thích các luồng xử lý ở phía Client (React) của hệ thống SkyTickets.

## 1. Quản lý trạng thái xác thực (Auth State)
- **Lưu trữ cục bộ:** Khi người dùng đăng nhập thành công, Frontend nhận được `token`, `role` và `username`. Các thông tin này được lưu trữ vào `localStorage`.
- **Cập nhật giao diện động:** Giao diện điều hướng (`Navbar`) lắng nghe sự kiện thay đổi route (thông qua `useLocation`) để tự động cập nhật hiển thị:
  - Chưa đăng nhập: Hiển thị nút *Đăng nhập* / *Đăng ký*.
  - Đã đăng nhập: Ẩn nút đăng nhập/đăng ký, hiển thị *Avatar chữ cái đầu* kèm tên người dùng.
- **Điều hướng bảo mật (Protected Routes):** Một Component bọc tên là `ProtectedRoute` được sử dụng để kiểm tra `token` và `role`. Nếu cố tình truy cập trang Admin mà không có token hoặc role không phải `ADMIN`, người dùng sẽ bị ép chuyển hướng (redirect) về trang chủ hoặc trang đăng nhập.

## 2. Nghiệp vụ Tìm kiếm & Đặt vé (Search & Booking)
1. **Trang chủ:** Nhập thông tin tìm kiếm (Từ, Đến, Ngày). Các dữ liệu này được truyền vào URL parameters thông qua React Router (`/search?from=...&to=...&date=...`).
2. **Trang kết quả:** Component đọc các parameters từ URL, gửi request API đến Backend, và render danh sách chuyến bay.
3. **Trang Đặt vé:** 
   - Nhận `flightId` từ URL param.
   - Cho phép người dùng linh hoạt **Thêm hành khách mới** hoặc **Xóa hành khách** (Dynamic Form).
   - Tự động nhân số lượng hành khách với giá vé gốc để hiển thị *Tổng tiền* dự kiến (Real-time update).
   - Khi bấm Xác nhận, gom danh sách tên hành khách lại thành mảng và gửi POST request. Xử lý thành công sẽ hiển thị Popup thông báo (alert) và chuyển hướng người dùng về trang "Vé của tôi".

## 3. Cấu hình Axios & Interceptor
- Mọi API call có yêu cầu quyền hạn đều được cấu hình tập trung tại `axiosConfig.js`. File này tự động nhúng Header `Authorization: Bearer <token>` vào mọi Request đi ra ngoài nếu tìm thấy token trong `localStorage`. Do đó, các Component không cần tự chèn token thủ công.
