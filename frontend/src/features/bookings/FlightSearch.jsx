import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './FlightSearch.css';

const FlightSearch = () => {
  const [tripType, setTripType] = useState('one-way');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (!from || !to || !date) {
      alert('Vui lòng nhập đầy đủ Điểm đi, Điểm đến và Ngày đi');
      return;
    }
    navigate(`/search?from=${from}&to=${to}&date=${date}`);
  };

  return (
    <div className="flight-search glass-panel">
      <div className="search-tabs">
        <button 
          className={`tab-btn ${tripType === 'one-way' ? 'active' : ''}`}
          onClick={() => setTripType('one-way')}
        >
          Một chiều
        </button>
        <button 
          className={`tab-btn ${tripType === 'round-trip' ? 'active' : ''}`}
          onClick={() => setTripType('round-trip')}
        >
          Khứ hồi
        </button>
      </div>

      <form className="search-form" onSubmit={handleSearch}>
        <div className="form-group">
          <label>Điểm đi (Mã Sân bay)</label>
          <input type="text" placeholder="HAN" className="form-input" value={from} onChange={e => setFrom(e.target.value.toUpperCase())} required />
        </div>
        
        <div className="form-group">
          <label>Điểm đến (Mã Sân bay)</label>
          <input type="text" placeholder="SGN" className="form-input" value={to} onChange={e => setTo(e.target.value.toUpperCase())} required />
        </div>

        <div className="form-group">
          <label>Ngày đi</label>
          <input type="date" className="form-input" value={date} onChange={e => setDate(e.target.value)} required />
        </div>

        {tripType === 'round-trip' && (
          <div className="form-group animate-fade-in">
            <label>Ngày về</label>
            <input type="date" className="form-input" />
          </div>
        )}

        <div className="form-group">
          <label>Hành khách</label>
          <select className="form-input">
            <option>1 Người lớn</option>
            <option>2 Người lớn</option>
            <option>Gia đình</option>
          </select>
        </div>

        <div className="form-submit">
          <button type="submit" className="btn btn-primary search-btn">
            Tìm Chuyến Bay
          </button>
        </div>
      </form>
    </div>
  );
};

export default FlightSearch;
