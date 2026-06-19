import React, { useState } from 'react';
import './Dashboard.css';
import AdminOverview from '../features/admin/AdminOverview';
import ManageAirports from '../features/admin/ManageAirports';
import ManageAircrafts from '../features/admin/ManageAircrafts';
import ManageFlights from '../features/admin/ManageFlights';
import ManageUsers from '../features/admin/ManageUsers';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const renderContent = () => {
    switch (activeTab) {
      case 'overview': return <AdminOverview />;
      case 'airports': return <ManageAirports />;
      case 'aircrafts': return <ManageAircrafts />;
      case 'flights': return <ManageFlights />;
      case 'users': return <ManageUsers />;
      default: return <AdminOverview />;
    }
  };

  return (
    <div className="dashboard-page animate-fade-in">
      <div className="dashboard-container">
        <aside className="dashboard-sidebar glass-panel">
          <h3>Admin Panel</h3>
          <nav>
            <a href="#" className={activeTab === 'overview' ? 'active' : ''} onClick={(e) => { e.preventDefault(); setActiveTab('overview'); }}>Tổng quan</a>
            <a href="#" className={activeTab === 'airports' ? 'active' : ''} onClick={(e) => { e.preventDefault(); setActiveTab('airports'); }}>Quản lý Sân bay</a>
            <a href="#" className={activeTab === 'aircrafts' ? 'active' : ''} onClick={(e) => { e.preventDefault(); setActiveTab('aircrafts'); }}>Quản lý Máy bay</a>
            <a href="#" className={activeTab === 'flights' ? 'active' : ''} onClick={(e) => { e.preventDefault(); setActiveTab('flights'); }}>Quản lý Chuyến bay</a>
            <a href="#" className={activeTab === 'users' ? 'active' : ''} onClick={(e) => { e.preventDefault(); setActiveTab('users'); }}>Quản lý Tài khoản</a>
          </nav>
        </aside>
        
        <main className="dashboard-content">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
