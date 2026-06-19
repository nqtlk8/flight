import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h3>✈️ SkyTickets</h3>
          <p>Hệ thống đặt vé máy bay hiện đại, nhanh chóng và bảo mật.</p>
        </div>
        <div className="footer-links">
          <a href="#">Về chúng tôi</a>
          <a href="#">Điều khoản</a>
          <a href="#">Bảo mật</a>
        </div>
        <div className="footer-copyright">
          <p>&copy; 2026 SkyTickets. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
