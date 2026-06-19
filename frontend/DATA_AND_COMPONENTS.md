# Dữ liệu & Kiến trúc Components - Frontend

## 1. Cấu trúc Component cốt lõi

Dự án tuân theo mô hình tổ chức theo **Features/Pages**:
- `/components`: Chứa các Component dùng chung (Navbar, Footer, ProtectedRoute).
- `/pages`: Chứa các trang View mức cao nhất (HomePage, LoginPage, FlightsPage, MyTickets,...).
- `/features`: Chứa các thành phần chuyên biệt cho một mảng logic. VD: `/features/admin/` (chứa các trang con của Admin như ManageFlights, ManageAirports), `/features/bookings/` (chứa FlightSearch).

### Routing Tree (App.jsx)
```
/ (Trang chủ)
├── /login, /register
├── /flights (Xem mọi chuyến bay)
├── /search (Kết quả tìm kiếm)
├── /booking/:flightId (Đặt vé - Protected)
├── /my-tickets (Lịch sử đặt vé - Protected)
├── /admin (Admin Dashboard - Protected Role: ADMIN)
└── /staff (Staff Dashboard - Protected Role: CS_STAFF)
```

## 2. Phong cách thiết kế (UI Design)
- **Màu chủ đạo:** Xanh nước biển nhạt (Light Blue - `#0ea5e9`, `#0284c7`) và Trắng.
- **Aesthetic:** Sử dụng hiệu ứng **Glassmorphism** (kính mờ) với các panel xuyên thấu (`.glass-panel`) thông qua `backdrop-filter: blur(12px)`.
- **Animation:** Các hiệu ứng chuyển động mượt mà khi đổi trang (Fade-in).

## 3. API Contract trên Frontend
Frontend nhận về dữ liệu được chuẩn hóa dưới dạng JSON qua Axios.

**Ví dụ: Cấu trúc State của một Ticket trong trang MyTickets**
```javascript
const ticketState = {
  id: 1, // ID của ticket
  passengerName: "Nguyen Van A",
  bookingReference: "H7B29F1A", // Mã PNR 
  seatNumber: "14B",
  ticketStatus: "CONFIRMED",
  flightNumber: "VJ123",
  departureTime: "2026-06-25T10:00:00",
  departureAirportCode: "HAN",
  arrivalAirportCode: "DAD"
}
```

**Ví dụ: State khi thêm hành khách lúc Đặt vé (BookingPage)**
```javascript
const [passengers, setPassengers] = useState([""]); // Bắt đầu bằng 1 người (chuỗi rỗng)

// Khi nhập form:
// passengers = ["Nguyen Van A", "Tran Thi B"]
```
