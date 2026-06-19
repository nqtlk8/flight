# Quy trình & Nghiệp vụ cốt lõi (Business Logic) - Backend

Tài liệu này mô tả các luồng nghiệp vụ (Business Flows) chính mà Backend của hệ thống SkyTickets (Flight Booking) đang xử lý.

## 1. Nghiệp vụ Xác thực & Phân quyền (Authentication & Authorization)
Hệ thống sử dụng cơ chế bảo mật **Stateless JWT (JSON Web Tokens)**:
- **Đăng ký (Register):** Người dùng cung cấp `username`, `email` và `password`. Hệ thống mã hóa mật khẩu bằng `BCryptPasswordEncoder` và mặc định gán Role là `USER`.
- **Đăng nhập (Login):** Xác thực thông tin. Nếu hợp lệ, hệ thống tạo ra một chuỗi JWT có chứa thông tin user và role, trả về cho Client cùng với quyền hạn.
- **Phân quyền (Role-based Access Control):** 
  - Các API công khai (Public): Lấy danh sách sân bay, tìm kiếm chuyến bay, đăng nhập/đăng ký.
  - Các API yêu cầu `USER`: Thực hiện đặt vé (Booking) và xem vé của chính mình.
  - Các API yêu cầu `ADMIN`: Quản lý chuyến bay, máy bay, xem danh sách toàn bộ người dùng, v.v.

## 2. Nghiệp vụ Tìm kiếm chuyến bay
- Người dùng truyền vào `departureCode` (sân bay đi), `arrivalCode` (sân bay đến), và `departureDate` (ngày đi).
- Backend sẽ lọc các chuyến bay có Route tương ứng và thời gian khởi hành nằm trọn trong ngày `departureDate` (từ `00:00:00` đến `23:59:59`).

## 3. Nghiệp vụ Đặt vé (Booking Process)
Luồng xử lý khi nhận được yêu cầu đặt vé từ người dùng:
1. **Xác định User:** Trích xuất thông tin User từ JWT Token hiện tại đang gọi API.
2. **Kiểm tra Chuyến bay:** Truy xuất thông tin chuyến bay (Flight) từ cơ sở dữ liệu để lấy `basePrice` (giá vé gốc).
3. **Tính toán tổng tiền:** `Tổng tiền = basePrice * (Số lượng hành khách)`.
4. **Tạo Booking:** Tạo một bản ghi Booking lưu trữ tổng tiền, ngày đặt, người đặt và sinh một mã Đặt chỗ ngẫu nhiên (PNR - Booking Reference) dài 8 ký tự.
5. **Phát hành Vé (Ticketing):** Duyệt qua danh sách tên hành khách (passengerNames) do Client gửi lên. Đối với mỗi hành khách:
   - Tạo một bản ghi `Ticket` liên kết với `Booking` vừa tạo và `Flight`.
   - Sinh tự động số ghế ngẫu nhiên (Ví dụ: `12A`, `30F`).
   - Đặt trạng thái vé là `CONFIRMED`.
6. Lưu tất cả vào Database và trả về thông tin Booking cho Client.

## 4. Nghiệp vụ Seed Dữ liệu tự động (Data Seeding)
Mỗi khi server khởi động, `DataSeeder.java` sẽ được thực thi:
- Tự động tạo các sân bay (HAN, SGN, DAD, CXR) nếu chưa có.
- Tự động tạo một vài loại máy bay cơ bản (Airbus, Boeing).
- Tự động tạo tài khoản `admin` và `staff`.
- **Sinh chuyến bay động:** Tự động bắt cặp các sân bay để tạo Route (đường bay), sau đó sinh hàng trăm chuyến bay rải rác từ hiện tại cho tới 7 ngày tiếp theo với thời gian và giá vé ngẫu nhiên để phục vụ quá trình test.
