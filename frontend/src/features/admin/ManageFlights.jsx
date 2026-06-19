import React, { useState, useEffect } from 'react';
import axiosInstance from '../../utils/axiosConfig';

const ManageFlights = () => {
  const [flights, setFlights] = useState([]);
  const [airports, setAirports] = useState([]);
  const [aircrafts, setAircrafts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [formData, setFormData] = useState({
    flightNumber: '', departureAirportCode: '', arrivalAirportCode: '', aircraftId: '', departureTime: '', basePrice: ''
  });
  const [msg, setMsg] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [flightsRes, airportsRes, aircraftsRes] = await Promise.all([
        axiosInstance.get('/admin/flights'),
        axiosInstance.get('/airports'), // public
        axiosInstance.get('/admin/aircrafts')
      ]);
      setFlights(flightsRes.data);
      setAirports(airportsRes.data);
      setAircrafts(aircraftsRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post('/admin/flights', formData);
      setMsg('Tạo chuyến bay thành công!');
      fetchData(); // refresh list
    } catch (error) {
      setMsg('Lỗi khi tạo chuyến bay!');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary-dark)' }}>Thêm Chuyến Bay Mới</h3>
        {msg && <p style={{ color: msg.includes('lỗi') ? 'red' : 'green', marginBottom: '1rem' }}>{msg}</p>}
        <form onSubmit={handleCreate} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <div className="form-group">
            <label>Mã Chuyến bay</label>
            <input type="text" className="form-input" placeholder="VD: VN123" value={formData.flightNumber} onChange={e => setFormData({...formData, flightNumber: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Máy bay</label>
            <select className="form-input" value={formData.aircraftId} onChange={e => setFormData({...formData, aircraftId: e.target.value})} required>
              <option value="">-- Chọn máy bay --</option>
              {aircrafts.map(a => <option key={a.id} value={a.id}>{a.model} ({a.totalSeats} ghế)</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Sân bay Đi</label>
            <select className="form-input" value={formData.departureAirportCode} onChange={e => setFormData({...formData, departureAirportCode: e.target.value})} required>
              <option value="">-- Chọn Sân bay đi --</option>
              {airports.map(a => <option key={a.code} value={a.code}>{a.code} - {a.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Sân bay Đến</label>
            <select className="form-input" value={formData.arrivalAirportCode} onChange={e => setFormData({...formData, arrivalAirportCode: e.target.value})} required>
              <option value="">-- Chọn Sân bay đến --</option>
              {airports.map(a => <option key={a.code} value={a.code}>{a.code} - {a.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Khởi hành (YYYY-MM-DDTHH:mm)</label>
            <input type="datetime-local" className="form-input" value={formData.departureTime} onChange={e => setFormData({...formData, departureTime: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Giá vé cơ bản (VNĐ)</label>
            <input type="number" className="form-input" value={formData.basePrice} onChange={e => setFormData({...formData, basePrice: e.target.value})} required />
          </div>
          <button type="submit" className="btn btn-primary" style={{ gridColumn: 'span 2' }}>Thêm Chuyến Bay</button>
        </form>
      </div>

      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary-dark)' }}>Danh sách Chuyến bay</h3>
        {loading ? <p>Đang tải...</p> : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Mã CB</th>
                <th>Lịch Trình</th>
                <th>Khởi Hành</th>
                <th>Máy Bay</th>
                <th>Giá Vé (VNĐ)</th>
              </tr>
            </thead>
            <tbody>
              {flights.map(f => (
                <tr key={f.id}>
                  <td><strong>{f.flightNumber}</strong></td>
                  <td>{f.departureAirportCode} ➔ {f.arrivalAirportCode}</td>
                  <td>{new Date(f.departureTime).toLocaleString('vi-VN')}</td>
                  <td>{f.aircraftModel}</td>
                  <td>{f.basePrice.toLocaleString()} ₫</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ManageFlights;
