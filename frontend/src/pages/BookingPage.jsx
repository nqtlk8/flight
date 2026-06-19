import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axiosInstance from '../utils/axiosConfig';
import axios from 'axios';

const BookingPage = () => {
  const { flightId } = useParams();
  const navigate = useNavigate();
  const [flight, setFlight] = useState(null);
  const [passengers, setPassengers] = useState(['']);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFlight = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/api/v1/flights/${flightId}`);
        setFlight(response.data);
      } catch (err) {
        console.error('Không tìm thấy chuyến bay', err);
        alert('Không tìm thấy thông tin chuyến bay!');
        navigate('/');
      } finally {
        setLoading(false);
      }
    };
    fetchFlight();
  }, [flightId, navigate]);

  const handleAddPassenger = () => {
    setPassengers([...passengers, '']);
  };

  const handlePassengerChange = (index, value) => {
    const newPassengers = [...passengers];
    newPassengers[index] = value;
    setPassengers(newPassengers);
  };

  const handleRemovePassenger = (index) => {
    if (passengers.length > 1) {
      const newPassengers = passengers.filter((_, i) => i !== index);
      setPassengers(newPassengers);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (passengers.some(p => p.trim() === '')) {
      alert('Vui lòng nhập tên cho tất cả hành khách');
      return;
    }

    try {
      const response = await axiosInstance.post('/bookings', {
        flightId: flightId,
        passengerNames: passengers
      });
      alert(`Đặt vé thành công! Mã Đặt Chỗ (PNR): ${response.data.bookingReference}`);
      navigate('/');
    } catch (err) {
      console.error(err);
      if (err.response && err.response.status === 401) {
        alert('Bạn cần đăng nhập để đặt vé!');
        navigate('/login');
      } else {
        alert('Lỗi khi đặt vé. Vui lòng thử lại sau.');
      }
    }
  };

  if (loading) return <div className="container mt-4"><p>Đang tải thông tin chuyến bay...</p></div>;
  if (!flight) return null;

  const totalAmount = flight.basePrice * passengers.length;

  return (
    <div className="container animate-fade-in mt-4" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2>Hoàn tất Đặt vé</h2>
      
      <div className="glass-panel mb-4" style={{ padding: '1.5rem', borderLeft: '4px solid var(--primary-color)' }}>
        <h3>Thông tin Chuyến bay</h3>
        <p><strong>Mã chuyến:</strong> {flight.flightNumber}</p>
        <p><strong>Hành trình:</strong> {flight.departureAirportCode} ➔ {flight.arrivalAirportCode}</p>
        <p><strong>Khởi hành:</strong> {new Date(flight.departureTime).toLocaleString('vi-VN')}</p>
        <p><strong>Giá vé / Khách:</strong> {flight.basePrice.toLocaleString('vi-VN')} VNĐ</p>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <h3>Thông tin Hành khách</h3>
        <form onSubmit={handleSubmit}>
          {passengers.map((passenger, index) => (
            <div key={index} className="form-group mb-3" style={{ display: 'flex', gap: '10px', alignItems: 'flex-end' }}>
              <div style={{ flex: 1 }}>
                <label>Hành khách {index + 1} (Họ và Tên)</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="VD: NGUYEN VAN A" 
                  value={passenger} 
                  onChange={(e) => handlePassengerChange(index, e.target.value.toUpperCase())}
                  required
                />
              </div>
              {passengers.length > 1 && (
                <button type="button" className="btn btn-outline" style={{ height: '42px' }} onClick={() => handleRemovePassenger(index)}>
                  Xóa
                </button>
              )}
            </div>
          ))}
          
          <button type="button" className="btn btn-outline mb-4" onClick={handleAddPassenger}>
            + Thêm Hành khách
          </button>

          <div style={{ borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: '1rem', marginTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ fontSize: '1.2rem', margin: 0 }}>Tổng thanh toán:</p>
              <h3 style={{ color: 'var(--accent-color)', margin: 0 }}>{totalAmount.toLocaleString('vi-VN')} VNĐ</h3>
            </div>
            <button type="submit" className="btn btn-primary" style={{ padding: '0.8rem 2rem', fontSize: '1.1rem' }}>
              Thanh Toán & Đặt Vé
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingPage;
