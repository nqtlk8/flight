import React, { useState, useEffect } from 'react';
import axiosInstance from '../utils/axiosConfig';

const MyTickets = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const response = await axiosInstance.get('/bookings/my-tickets');
        setTickets(response.data);
      } catch (error) {
        console.error('Error fetching tickets:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTickets();
  }, []);

  return (
    <div className="container animate-fade-in" style={{ padding: '2rem 1rem' }}>
      <h2 style={{ color: 'var(--primary-dark)', marginBottom: '1.5rem', textAlign: 'center' }}>Vé Của Tôi</h2>
      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem' }}>Đang tải danh sách vé...</div>
      ) : (
        <div className="search-results">
          {tickets.length === 0 ? (
            <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
              Bạn chưa mua vé nào.
            </div>
          ) : (
            tickets.map(ticket => (
              <div key={ticket.id} className="flight-card glass-panel animate-fade-in" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', alignItems: 'center' }}>
                <div className="flight-info" style={{ borderRight: '1px dashed #ccc', paddingRight: '1rem' }}>
                  <div className="flight-route">
                    <span className="airport">{ticket.departureAirportCode}</span>
                    <span className="route-arrow">✈️</span>
                    <span className="airport">{ticket.arrivalAirportCode}</span>
                  </div>
                  <div className="flight-details">
                    <p><strong>Mã CB:</strong> {ticket.flightNumber}</p>
                    <p><strong>Khởi hành:</strong> {new Date(ticket.departureTime).toLocaleString('vi-VN')}</p>
                  </div>
                </div>
                <div style={{ paddingLeft: '1rem' }}>
                  <p><strong>Hành khách:</strong> {ticket.passengerName}</p>
                  <p><strong>Mã Đặt chỗ (PNR):</strong> <span style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>{ticket.bookingReference}</span></p>
                  <p><strong>Số ghế:</strong> {ticket.seatNumber}</p>
                  <p><strong>Trạng thái:</strong> <span style={{ color: 'green', fontWeight: 'bold' }}>{ticket.ticketStatus}</span></p>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default MyTickets;
