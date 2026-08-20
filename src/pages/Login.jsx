import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useStore();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = login(username, password);
    if (result.success) {
      navigate(from, { replace: true });
    } else {
      setError(result.message || 'Đăng nhập thất bại.');
    }
  };

  return (
    <div className="container flex justify-center items-center py-16">
      <div className="card" style={{ width: '100%', maxWidth: '400px', padding: '2rem' }}>
        <h2 className="text-2xl font-bold text-center mb-6">Đăng Nhập</h2>
        {error && <div style={{ color: 'var(--accent)', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="font-semibold block mb-2">Tên đăng nhập</label>
            <input 
              type="text" 
              className="input" 
              value={username} 
              onChange={e => setUsername(e.target.value)} 
              placeholder="Nhập tên đăng nhập (bất kỳ)"
            />
          </div>
          <div>
            <label className="font-semibold block mb-2">Mật khẩu</label>
            <input 
              type="password" 
              className="input" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              placeholder="Nhập mật khẩu (bất kỳ)"
            />
          </div>
          <button type="submit" className="btn btn-primary mt-2">Đăng Nhập</button>
        </form>
        <p className="text-center text-muted mt-4">
          Chưa có tài khoản? <Link to="/register" style={{ color: 'var(--primary)', fontWeight: 'bold' }}>Đăng ký</Link>
        </p>
      </div>
    </div>
  );
}
