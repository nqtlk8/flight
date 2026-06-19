import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ManageAirports = () => {
  const [airports, setAirports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAirports = async () => {
      try {
        const response = await axios.get('http://localhost:8080/api/v1/airports');
        setAirports(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching airports:', error);
        setLoading(false);
      }
    };
    fetchAirports();
  }, []);

  return (
    <div className="glass-panel" style={{ padding: '2rem' }}>
      <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary-dark)' }}>Quản lý Sân bay</h2>
      {loading ? (
        <p>Đang tải dữ liệu...</p>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>Mã Sân Bay (IATA)</th>
              <th>Tên Sân Bay</th>
              <th>Hành Động</th>
            </tr>
          </thead>
          <tbody>
            {airports.map((airport) => (
              <tr key={airport.code}>
                <td><strong>{airport.code}</strong></td>
                <td>{airport.name}</td>
                <td>
                  <button className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.875rem' }}>Sửa</button>
                </td>
              </tr>
            ))}
            {airports.length === 0 && (
              <tr>
                <td colSpan="3" style={{ textAlign: 'center' }}>Không có dữ liệu sân bay</td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ManageAirports;
