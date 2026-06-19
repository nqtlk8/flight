import React, { useState, useEffect } from 'react';
import axiosInstance from '../utils/axiosConfig';
import { useNavigate } from 'react-router-dom';

const FlightsPage = () => {
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAllFlights = async () => {
      try {
        const response = await axiosInstance.get('/flights/all');
        setFlights(response.data);
      } catch (error) {
        console.error('Error fetching flights:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllFlights();
  }, []);

  const handleBooking = (flightId) => {
    navigate(`/booking/${flightId}`);
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '2rem 1rem' }}>
      <h2 style={{ color: 'var(--primary-dark)', marginBottom: '1.5rem', textAlign: 'center' }}>Tất cả Chuyến bay hiện có</h2>
      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem' }}>Đang tải danh sách chuyến bay...</div>
      ) : (
        <div className="search-results">
          {flights.length === 0 ? (
            <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
              Không có chuyến bay nào trong hệ thống.
            </div>
          ) : (
            flights.map(flight => (
              <div key={flight.id} className="flight-card glass-panel animate-fade-in">
                <div className="flight-info">
                  <div className="flight-route">
                    <span className="airport">{flight.departureAirportCode}</span>
                    <span className="route-arrow">✈️</span>
                    <span className="airport">{flight.arrivalAirportCode}</span>
                  </div>
                  <div className="flight-details">
                    <p><strong>Mã CB:</strong> {flight.flightNumber} ({flight.aircraftModel})</p>
                    <p><strong>Khởi hành:</strong> {new Date(flight.departureTime).toLocaleString('vi-VN')}</p>
                  </div>
                </div>
                <div className="flight-action">
                  <div className="flight-price">{flight.basePrice.toLocaleString()} ₫</div>
                  <button className="btn btn-primary" onClick={() => handleBooking(flight.id)}>
                    Chọn chuyến & Đặt vé
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default FlightsPage;
