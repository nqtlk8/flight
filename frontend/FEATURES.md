# Các chức năng đã xây dựng (Features) - Frontend

Giao diện người dùng được xây dựng dựa trên ReactJS và Vite, cung cấp các tính năng sau:

## 1. Nhóm chức năng Khách hàng (Dành cho mọi người & Người đã đăng nhập)
- **Trang chủ (Landing Page):** Giới thiệu dịch vụ, tích hợp bộ máy tìm kiếm chuyến bay với UI chọn điểm đi/đến, ngày đi (Date Picker).
- **Tất cả chuyến bay (`/flights`):** Hiển thị danh sách tất cả các chuyến bay hiện có trên hệ thống, phân chia rõ ràng các thông tin (Mã máy bay, mã sân bay, giá tiền).
- **Đăng nhập & Đăng ký (`/login`, `/register`):** Các biểu mẫu (form) nhập liệu kèm validate. Giao diện dạng card (glassmorphism style).
- **Kết quả tìm kiếm (`/search`):** Hiển thị chi tiết kết quả trả về tương ứng với tiêu chí tìm kiếm.
- **Tiến trình đặt vé (`/booking/:flightId`):** Form đặt vé cho phép điền tên từng hành khách và tự động tính tổng tiền. Yêu cầu đăng nhập.
- **Vé của tôi (`/my-tickets`):** Nơi người dùng quản lý và xem lại lịch sử đặt chỗ (PNR, số ghế, chuyến bay). Yêu cầu đăng nhập.

## 2. Nhóm chức năng Quản trị viên (Admin Dashboard)
- **Tổng quan (Overview):** Trang chủ Admin (Dashboard).
- **Quản lý sân bay (Manage Airports):** CRUD (Thêm, Xóa, Cập nhật) dữ liệu sân bay trên dạng bảng (Table).
- **Quản lý máy bay (Manage Aircrafts):** CRUD dữ liệu danh mục loại máy bay.
- **Quản lý chuyến bay (Manage Flights):** Tạo lịch bay mới, quản lý giờ bay và giá vé cơ bản.
- **Quản lý Người dùng (Manage Users):** Liệt kê danh sách tài khoản hiện có trong hệ thống.

## 3. Nhóm chức năng Nhân viên CSKH (Staff Dashboard)
*(Dự kiến: Hiện đã có khung router và trang Staff Dashboard cơ bản, cho phép mở rộng sau này để hỗ trợ khách hàng).*
