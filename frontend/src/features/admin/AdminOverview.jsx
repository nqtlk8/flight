import React from 'react';

const AdminOverview = () => {
  return (
    <>
      <div className="dashboard-header glass-panel">
        <h2>Tổng quan hệ thống</h2>
        <div className="user-profile">Admin User</div>
      </div>
      
      <div className="dashboard-stats">
        <div className="stat-card glass-panel">
          <h4>Tổng chuyến bay</h4>
          <p className="stat-number">120</p>
        </div>
        <div className="stat-card glass-panel">
          <h4>Tổng doanh thu</h4>
          <p className="stat-number">2.5B VNĐ</p>
        </div>
        <div className="stat-card glass-panel">
          <h4>Khách hàng</h4>
          <p className="stat-number">1,540</p>
        </div>
      </div>
    </>
  );
};

export default AdminOverview;
