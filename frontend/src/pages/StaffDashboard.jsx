import React from 'react';
import './Dashboard.css';

const StaffDashboard = () => {
  return (
    <div className="dashboard-page animate-fade-in">
      <div className="dashboard-container">
        <aside className="dashboard-sidebar glass-panel">
          <h3>Staff Portal</h3>
          <nav>
            <a href="#" className="active">Quản lý Đặt vé</a>
            <a href="#">Hỗ trợ Khách hàng</a>
            <a href="#">Check-in Vé</a>
          </nav>
        </aside>
        
        <main className="dashboard-content">
          <div className="dashboard-header glass-panel">
            <h2>Tra cứu Giao dịch (Bookings)</h2>
            <div className="user-profile">CS Staff</div>
          </div>
          
          <div className="glass-panel" style={{ padding: '2rem', marginTop: '2rem' }}>
            <div className="form-group" style={{ maxWidth: '400px', margin: '0 auto 2rem auto' }}>
              <label>Mã tra cứu vé (Booking Reference)</label>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <input type="text" className="form-input" placeholder="Nhập mã vé..." style={{ flex: 1 }} />
                <button className="btn btn-primary">Tìm kiếm</button>
              </div>
            </div>
            
            <table className="data-table">
              <thead>
                <tr>
                  <th>Mã Vé</th>
                  <th>Khách Hàng</th>
                  <th>Chuyến Bay</th>
                  <th>Trạng Thái</th>
                  <th>Hành Động</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', padding: '2rem' }}>Nhập mã để tìm kiếm vé</td>
                </tr>
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
};
export default StaffDashboard;
