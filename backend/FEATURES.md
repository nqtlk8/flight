# Các chức năng đã xây dựng (Features) - Backend

Hệ thống Spring Boot Backend cung cấp các khối chức năng (Module) cụ thể sau:

## 1. Module Xác thực (Auth)
- `POST /api/v1/auth/register`: Đăng ký tài khoản mới. Kiểm tra trùng lặp User/Email.
- `POST /api/v1/auth/login`: Đăng nhập và sinh JWT Token.

## 2. Module Chuyến bay & Dữ liệu Công khai (Flights & Airports)
- `GET /api/v1/airports`: Trả về danh sách toàn bộ các sân bay (Phục vụ việc chọn điểm đi/đến trên giao diện).
- `GET /api/v1/flights`: API Tìm kiếm chuyến bay theo `departureCode`, `arrivalCode` và `departureDate`.
- `GET /api/v1/flights/all`: Trả về toàn bộ danh sách chuyến bay hiện có trên hệ thống.
- `GET /api/v1/flights/{id}`: Xem chi tiết một chuyến bay cụ thể.

## 3. Module Đặt vé (Booking)
- `POST /api/v1/bookings`: Xử lý tạo Đặt chỗ mới, bao gồm việc sinh mã PNR, sinh vé và chỗ ngồi cho từng hành khách. Yêu cầu token hợp lệ.
- `GET /api/v1/bookings/my-tickets`: Trả về danh sách vé mà user đang đăng nhập đã đặt mua. Lấy Username trực tiếp từ Security Context (JWT).

## 4. Module Quản trị (Admin)
*(Tất cả API yêu cầu quyền ADMIN)*
- **Quản lý máy bay:** `GET`, `POST`, `PUT`, `DELETE` tại endpoint `/api/v1/admin/aircrafts`
- **Quản lý sân bay:** `GET`, `POST`, `PUT`, `DELETE` tại endpoint `/api/v1/admin/airports`
- **Quản lý chuyến bay:** Thêm, sửa, xóa, và liệt kê các chuyến bay tại `/api/v1/admin/flights`
- **Quản lý người dùng:** Lấy danh sách tài khoản `/api/v1/admin/users`
