import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function Register() {
  const [username, setUsername] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  
  const { register } = useStore();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Mật khẩu xác nhận không khớp.');
      return;
    }
    const result = register(username, password, name);
    if (result.success) {
      navigate('/');
    } else {
      setError(result.message || 'Đăng ký thất bại. Vui lòng thử lại.');
    }
  };

  return (
    <div className="container flex justify-center items-center py-16">
      <div className="card" style={{ width: '100%', maxWidth: '400px', padding: '2rem' }}>
        <h2 className="text-2xl font-bold text-center mb-6">Đăng Ký</h2>
        {error && <div style={{ color: 'var(--accent)', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="font-semibold block mb-2">Họ và tên</label>
            <input
              type="text"
              className="input"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Nhập họ và tên"
            />
          </div>
          <div>
            <label className="font-semibold block mb-2">Tên đăng nhập</label>
            <input 
              type="text" 
              className="input" 
              required
              value={username} 
              onChange={e => setUsername(e.target.value)}
              placeholder="Nhập tên đăng nhập"
            />
          </div>
          <div>
            <label className="font-semibold block mb-2">Mật khẩu</label>
            <input 
              type="password" 
              className="input" 
              required
              value={password} 
              onChange={e => setPassword(e.target.value)}
              placeholder="Nhập mật khẩu"
            />
          </div>
          <div>
            <label className="font-semibold block mb-2">Xác nhận mật khẩu</label>
            <input 
              type="password" 
              className="input" 
              required
              value={confirmPassword} 
              onChange={e => setConfirmPassword(e.target.value)}
              placeholder="Nhập lại mật khẩu"
            />
          </div>
          <button type="submit" className="btn btn-primary mt-2">Đăng Ký</button>
        </form>
        <p className="text-center text-muted mt-4">
          Đã có tài khoản? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 'bold' }}>Đăng nhập</Link>
        </p>
      </div>
    </div>
  );
}
