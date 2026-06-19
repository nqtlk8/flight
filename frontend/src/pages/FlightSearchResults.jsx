import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const FlightSearchResults = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);

  const from = searchParams.get('from');
  const to = searchParams.get('to');
  const date = searchParams.get('date');

  useEffect(() => {
    const fetchFlights = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/api/v1/flights?departureCode=${from}&arrivalCode=${to}&departureDate=${date}`);
        setFlights(response.data);
      } catch (err) {
        console.error('Lỗi khi tải chuyến bay:', err);
      } finally {
        setLoading(false);
      }
    };
    if (from && to && date) {
      fetchFlights();
    } else {
      setLoading(false);
    }
  }, [from, to, date]);

  return (
    <div className="container animate-fade-in mt-4">
      <h2>Kết quả tìm kiếm</h2>
      <p>Chuyến bay từ {from} đến {to} vào ngày {date}</p>
      
      {loading ? (
        <p>Đang tìm chuyến bay...</p>
      ) : flights.length > 0 ? (
        <div className="flight-list">
          {flights.map(flight => (
            <div key={flight.id} className="glass-panel mb-3" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ color: 'var(--primary-color)' }}>{flight.flightNumber} - {flight.aircraftModel || 'Máy bay tiêu chuẩn'}</h3>
                <p style={{ margin: '0.5rem 0' }}><strong>Khởi hành:</strong> {new Date(flight.departureTime).toLocaleString('vi-VN')}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <h4 style={{ color: 'var(--accent-color)', marginBottom: '1rem' }}>
                  {flight.basePrice.toLocaleString('vi-VN')} VNĐ
                </h4>
                <button 
                  className="btn btn-primary"
                  onClick={() => navigate(`/booking/${flight.id}`)}
                >
                  Chọn chuyến & Đặt vé
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
          <p>Không tìm thấy chuyến bay nào phù hợp với yêu cầu của bạn.</p>
          <button className="btn btn-outline" onClick={() => navigate('/')}>Quay lại tìm kiếm</button>
        </div>
      )}
    </div>
  );
};

export default FlightSearchResults;
