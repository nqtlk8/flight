import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ManageAircrafts = () => {
  const [aircrafts, setAircrafts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAircrafts = async () => {
      try {
        const response = await axios.get('http://localhost:8080/api/v1/admin/aircrafts');
        setAircrafts(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching aircrafts:', error);
        setLoading(false);
      }
    };
    fetchAircrafts();
  }, []);

  return (
    <div className="glass-panel" style={{ padding: '2rem' }}>
      <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary-dark)' }}>Quản lý Máy bay</h2>
      {loading ? (
        <p>Đang tải dữ liệu...</p>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Mẫu Máy Bay</th>
              <th>Tổng Số Ghế</th>
              <th>Hành Động</th>
            </tr>
          </thead>
          <tbody>
            {aircrafts.map((aircraft) => (
              <tr key={aircraft.id}>
                <td>{aircraft.id}</td>
                <td><strong>{aircraft.model}</strong></td>
                <td>{aircraft.totalSeats}</td>
                <td>
                  <button className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.875rem' }}>Sửa</button>
                </td>
              </tr>
            ))}
            {aircrafts.length === 0 && (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center' }}>Không có dữ liệu máy bay</td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ManageAircrafts;
