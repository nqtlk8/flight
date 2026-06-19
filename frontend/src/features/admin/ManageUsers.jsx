import React, { useState, useEffect } from 'react';
import axiosInstance from '../../utils/axiosConfig';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ username: '', email: '', password: '', role: 'CS_STAFF' });
  const [msg, setMsg] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axiosInstance.get('/admin/users');
      setUsers(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching users:', error);
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post('/admin/users', formData);
      setMsg('Tạo tài khoản thành công!');
      setFormData({ username: '', email: '', password: '', role: 'CS_STAFF' });
      fetchUsers();
    } catch (error) {
      setMsg('Lỗi khi tạo tài khoản!');
    }
  };

  return (
    <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
      <div className="glass-panel" style={{ padding: '2rem', flex: 1, minWidth: '300px' }}>
        <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary-dark)' }}>Tạo Tài khoản Nội bộ</h3>
        {msg && <p style={{ color: msg.includes('lỗi') ? 'red' : 'green', marginBottom: '1rem' }}>{msg}</p>}
        <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="form-group">
            <label>Tên đăng nhập</label>
            <input type="text" className="form-input" value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" className="form-input" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Mật khẩu</label>
            <input type="password" className="form-input" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Vai trò (Role)</label>
            <select className="form-input" value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})}>
              <option value="CS_STAFF">Nhân viên CSKH</option>
              <option value="PILOT">Phi công</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary">Tạo mới</button>
        </form>
      </div>

      <div className="glass-panel" style={{ padding: '2rem', flex: 2, minWidth: '400px' }}>
        <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary-dark)' }}>Danh sách Tài khoản</h3>
        {loading ? <p>Đang tải...</p> : (
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Username</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td><strong>{u.username}</strong></td>
                  <td>{u.email}</td>
                  <td>{u.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ManageUsers;
