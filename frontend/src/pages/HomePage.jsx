import React from 'react';
import FlightSearch from '../features/bookings/FlightSearch';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-page animate-fade-in">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Khám phá thế giới, bắt đầu từ đây</h1>
          <p>Tìm kiếm và đặt vé máy bay nhanh chóng, tiện lợi với mức giá tốt nhất.</p>
        </div>
        
        {/* Search Widget */}
        <div className="search-widget-container">
          <FlightSearch />
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="destinations-section">
        <h2>Điểm đến phổ biến</h2>
        <div className="destinations-grid">
          <div className="destination-card glass-panel">
            <div className="card-image bg-blue"></div>
            <div className="card-info">
              <h3>Hà Nội (HAN)</h3>
              <p>Từ 1.200.000 VNĐ</p>
            </div>
          </div>
          <div className="destination-card glass-panel">
            <div className="card-image bg-teal"></div>
            <div className="card-info">
              <h3>Hồ Chí Minh (SGN)</h3>
              <p>Từ 1.500.000 VNĐ</p>
            </div>
          </div>
          <div className="destination-card glass-panel">
            <div className="card-image bg-cyan"></div>
            <div className="card-info">
              <h3>Đà Nẵng (DAD)</h3>
              <p>Từ 900.000 VNĐ</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
