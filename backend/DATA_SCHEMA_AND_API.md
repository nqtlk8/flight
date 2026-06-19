# Cấu trúc dữ liệu & API Contract - Backend

## 1. Mô tả Schema (Database Entity Mapping)

Hệ thống sử dụng JPA/Hibernate ánh xạ xuống cơ sở dữ liệu MySQL. Các bảng chính bao gồm:

- **users:** Lưu thông tin tài khoản (`id`, `username`, `password`, `email`, `role`).
- **airports:** Danh mục sân bay (`code` (Khóa chính) - ví dụ HAN, SGN, `name`).
- **aircrafts:** Danh mục tàu bay (`id`, `model` - ví dụ Airbus A321, `total_seats`).
- **routes:** Tuyến bay (`id`, `departure_airport_code`, `arrival_airport_code`).
- **flights:** Chuyến bay (`id`, `flight_number`, `route_id`, `aircraft_id`, `departure_time`, `base_price`).
- **bookings:** Đơn đặt chỗ (`id`, `user_id`, `booking_date`, `total_amount`, `booking_reference`).
- **tickets:** Vé chi tiết cấp cho hành khách (`id`, `booking_id`, `flight_id`, `passenger_name`, `seat_number`, `ticket_status`).

## 2. API Contracts (Request/Response Format)

**1. Tạo Booking (`POST /api/v1/bookings`)**
*Request Body (CreateBookingRequest):*
```json
{
  "flightId": 12,
  "passengerNames": ["Nguyen Van A", "Tran Thi B"]
}
```
*Response (BookingDto):*
```json
{
  "id": 5,
  "bookingReference": "A8X2B91C",
  "totalAmount": 3000000
}
```

**2. Lấy vé của tôi (`GET /api/v1/bookings/my-tickets`)**
*Response (List<TicketDto>):*
```json
[
  {
    "id": 10,
    "passengerName": "Nguyen Van A",
    "seatNumber": "15C",
    "ticketStatus": "CONFIRMED",
    "flightNumber": "VN234",
    "departureAirportCode": "SGN",
    "arrivalAirportCode": "HAN",
    "departureTime": "2026-06-20T14:30:00",
    "bookingReference": "A8X2B91C"
  }
]
```

**3. Đăng nhập (`POST /api/v1/auth/login`)**
*Request:*
```json
{
  "username": "admin",
  "password": "password"
}
```
*Response (AuthResponse):*
```json
{
  "token": "eyJhbGciOiJIUz...",
  "role": "ADMIN"
}
```
