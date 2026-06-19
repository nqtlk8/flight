import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Auth.css';

const RegisterPage = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8080/api/v1/auth/register', { username, email, password });
      alert('Đăng ký thành công! Đang chuyển hướng đến đăng nhập.');
      navigate('/login');
    } catch (err) {
      if (err.response && err.response.data && typeof err.response.data === 'string') {
        setError(err.response.data);
      } else {
        setError('Lỗi kết nối khi đăng ký');
      }
    }
  };

  return (
    <div className="auth-page animate-fade-in">
      <div className="auth-card glass-panel">
        <h2>Đăng ký</h2>
        <p>Tạo tài khoản SkyTickets mới</p>
        {error && <p style={{color: 'red', marginBottom: '1rem'}}>{error}</p>}
        <form className="auth-form" onSubmit={handleRegister}>
          <div className="form-group">
            <label>Tên đăng nhập</label>
            <input type="text" className="form-input" placeholder="Nhập tên đăng nhập" value={username} onChange={e => setUsername(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" className="form-input" placeholder="Nhập email" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Mật khẩu</label>
            <input type="password" className="form-input" placeholder="Nhập mật khẩu" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn btn-primary w-100 mt-2">Đăng ký</button>
        </form>
        <div className="auth-footer">
          <p>Đã có tài khoản? <Link to="/login">Đăng nhập</Link></p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
