# Kịch bản Demo Hệ thống Bán vé Máy bay (SkyTickets)

Tài liệu này hướng dẫn chi tiết từng bước để bạn có thể tự mình chạy thử (demo) toàn bộ các tính năng đã được xây dựng của ứng dụng.

> [!TIP]
> **Điều kiện tiên quyết:** Đảm bảo Backend (Spring Boot) đang chạy ở cổng `8080` và Frontend (Vite) đang chạy ở cổng `5173`. Các dữ liệu chuyến bay đã được tự động seed sẵn từ hôm nay đến 7 ngày tới.

---

## Phần 1: Trải nghiệm Khách hàng (Tìm kiếm & Đặt vé)

Mục tiêu: Đóng vai một khách hàng vãng lai tìm chuyến bay và đặt vé không cần đăng nhập.

1. **Mở trang chủ**
   - Truy cập vào địa chỉ `http://localhost:5173/`.
   - Quan sát giao diện sang trọng, màu sắc chủ đạo xanh nước biển và trắng với các form tìm kiếm trực quan.
2. **Tìm chuyến bay**
   - Tại form tìm kiếm, nhập:
     - **Điểm đi**: `HAN` (Nội Bài) hoặc `SGN` (Tân Sơn Nhất).
     - **Điểm đến**: Điền một sân bay khác biệt (Ví dụ đi `HAN` thì đến `SGN` hoặc `DAD`).
     - **Ngày đi**: Chọn ngày hôm nay hoặc ngày mai ở bộ chọn lịch.
   - Nhấn nút **"Tìm Chuyến Bay"**.
3. **Xem kết quả tìm kiếm**
   - Hệ thống sẽ chuyển sang trang `/search`.
   - Bạn sẽ thấy hàng loạt chuyến bay (do hệ thống đã sinh hàng trăm chuyến trong 7 ngày tới).
   - Quan sát Tên máy bay (Airbus A321, Boeing 787...), giờ bay và giá vé.
4. **Tiến hành Đặt vé**
   - Chọn một chuyến bay bất kỳ và bấm **"Chọn chuyến & Đặt vé"**.
   - Tại trang Booking (`/booking/:id`), kiểm tra lại thông tin chuyến bay ở khung bên trên.
   - Điền **Họ và tên** của bạn.
   - Bấm nút **"+ Thêm Hành khách"** nếu đi nhiều người. Quan sát **Tổng thanh toán** tự động nhân lên theo số khách.
   - Bấm **"Thanh Toán & Đặt Vé"**.
   - Trình duyệt sẽ bật thông báo thành công cùng với mã Đặt chỗ (PNR - ví dụ: `A8D9F2`).

---

## Phần 2: Trải nghiệm Người dùng (Đăng ký & Đăng nhập)

Mục tiêu: Thử nghiệm xác thực người dùng (Authentication & JWT).

1. **Đăng ký tài khoản**
   - Từ thanh điều hướng (Navbar), bấm vào **Đăng ký**.
   - Nhập `Username`, `Email`, và `Password`. (Hệ thống mặc định gán vai trò `USER`).
   - Bấm Đăng ký.
2. **Đăng nhập**
   - Sau khi đăng ký thành công (hoặc bấm vào nút **Đăng nhập** ở Navbar), nhập Username và Password vừa tạo.
   - Đăng nhập thành công, Navbar sẽ đổi thành lời chào "Chào, [username]!" và nút Đăng xuất.

---

## Phần 3: Trải nghiệm Quản trị viên (Admin Dashboard)

Mục tiêu: Đóng vai Admin quản lý hệ thống.

1. **Đăng nhập bằng tài khoản Admin**
   - Nếu đang đăng nhập bằng user thường, hãy bấm **Đăng xuất**.
   - Truy cập lại trang Đăng nhập.
   - Nhập thông tin tài khoản seed sẵn của hệ thống:
     - **Tài khoản**: `admin`
     - **Mật khẩu**: `123456`
2. **Truy cập Admin Dashboard**
   - Sau khi đăng nhập, trên Navbar sẽ xuất hiện nút **"Dashboard Admin"**. Bấm vào đó.
   - Bạn sẽ vào trang tổng quan (`/admin`), hiển thị các thông số (mock data) như Doanh thu, Số lượng đặt vé, Số chuyến bay.
3. **Quản lý Chuyến bay**
   - Chuyển sang tab **Quản lý Chuyến bay** (hoặc truy cập `/admin/flights`).
   - Lúc này bạn sẽ thấy bảng danh sách hàng trăm chuyến bay vừa được hệ thống tự động Seed ra.
   - Dữ liệu ở đây là Real Data được lấy qua API `GET /api/v1/flights` của Backend.
4. **Quản lý Người dùng**
   - Chuyển sang tab **Quản lý Người dùng**.
   - Quan sát danh sách người dùng trong hệ thống (bao gồm Admin, Staff, và user bạn vừa tạo).

---

> [!NOTE]
> Hệ thống hiện tại đã hoàn thiện xuất sắc 80% kiến trúc cốt lõi. Sau bước này, bạn có thể cân nhắc phát triển thêm phần "Trang quản lý chuyến bay của Phi công" (Pilot Dashboard) để hoàn thiện trọn vẹn luồng phân công công việc.
