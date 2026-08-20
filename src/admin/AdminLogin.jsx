import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdmin } from './AdminContext';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { adminLogin } = useAdmin();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    await new Promise(r => setTimeout(r, 600)); // UX delay
    const result = adminLogin(username, password);
    setLoading(false);
    if (result.success) {
      navigate('/admin');
    } else {
      setError(result.message);
    }
  };

  return (
    <div style={styles.page}>
      {/* Background glow */}
      <div style={styles.glow1} />
      <div style={styles.glow2} />

      <div style={styles.card}>
        {/* Logo */}
        <div style={styles.logoArea}>
          <div style={styles.logoIcon}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
          </div>
          <div>
            <h1 style={styles.logoTitle}>FASHION<span style={{ color: '#f24e2d' }}>ADMIN</span></h1>
            <p style={styles.logoSub}>Hệ thống quản trị cửa hàng</p>
          </div>
        </div>

        <h2 style={styles.title}>Đăng nhập Admin</h2>
        <p style={styles.subtitle}>Chỉ dành cho quản trị viên</p>

        {error && (
          <div style={styles.errorBox}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Tên đăng nhập</label>
            <input
              type="text"
              style={styles.input}
              value={username}
              onChange={e => setUsername(e.target.value)}
              placeholder="admin"
              required
              autoComplete="username"
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Mật khẩu</label>
            <input
              type="password"
              style={styles.input}
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              autoComplete="current-password"
            />
          </div>
          <button type="submit" style={{ ...styles.btn, opacity: loading ? 0.7 : 1 }} disabled={loading}>
            {loading ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
                <span style={styles.spinner} /> Đang xử lý...
              </span>
            ) : 'Đăng nhập →'}
          </button>
        </form>

        <p style={styles.hint}>
          💡 Demo: <code style={styles.code}>admin</code> / <code style={styles.code}>admin123</code>
        </p>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#0a0a0f',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
    fontFamily: "'Outfit', system-ui, sans-serif",
    padding: '1rem',
  },
  glow1: {
    position: 'absolute', top: '-20%', left: '-10%',
    width: '600px', height: '600px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(242,78,45,0.15) 0%, transparent 70%)',
    pointerEvents: 'none',
  },
  glow2: {
    position: 'absolute', bottom: '-20%', right: '-10%',
    width: '500px', height: '500px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)',
    pointerEvents: 'none',
  },
  card: {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.08)',
    backdropFilter: 'blur(20px)',
    borderRadius: '24px',
    padding: '2.5rem',
    width: '100%',
    maxWidth: '420px',
    position: 'relative',
    zIndex: 1,
    animation: 'fadeInUp 0.6s ease-out',
    boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
  },
  logoArea: {
    display: 'flex', alignItems: 'center', gap: '12px',
    marginBottom: '2rem',
  },
  logoIcon: {
    width: '52px', height: '52px', borderRadius: '14px',
    background: 'linear-gradient(135deg, #f24e2d, #ff8e53)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
    boxShadow: '0 8px 20px rgba(242,78,45,0.4)',
  },
  logoTitle: {
    fontSize: '1.3rem', fontWeight: 800, color: 'white',
    letterSpacing: '-0.5px', margin: 0,
  },
  logoSub: {
    fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', margin: 0,
  },
  title: {
    fontSize: '1.6rem', fontWeight: 700, color: 'white',
    margin: '0 0 0.25rem',
  },
  subtitle: {
    fontSize: '0.875rem', color: 'rgba(255,255,255,0.4)',
    margin: '0 0 1.75rem',
  },
  errorBox: {
    background: 'rgba(242,78,45,0.12)', border: '1px solid rgba(242,78,45,0.3)',
    borderRadius: '10px', padding: '0.75rem 1rem',
    color: '#ff6b4a', fontSize: '0.875rem',
    display: 'flex', alignItems: 'center', gap: '8px',
    marginBottom: '1.25rem',
  },
  form: { display: 'flex', flexDirection: 'column', gap: '1.25rem' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '0.5rem' },
  label: { fontSize: '0.875rem', fontWeight: 600, color: 'rgba(255,255,255,0.7)' },
  input: {
    padding: '0.85rem 1rem',
    background: 'rgba(255,255,255,0.06)',
    border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: '12px',
    color: 'white',
    fontSize: '0.95rem',
    fontFamily: "'Outfit', sans-serif",
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
  },
  btn: {
    padding: '0.9rem',
    background: 'linear-gradient(135deg, #f24e2d, #ff8e53)',
    border: 'none',
    borderRadius: '12px',
    color: 'white',
    fontSize: '1rem',
    fontWeight: 700,
    cursor: 'pointer',
    marginTop: '0.5rem',
    transition: 'transform 0.2s, box-shadow 0.2s',
    boxShadow: '0 8px 20px rgba(242,78,45,0.35)',
  },
  spinner: {
    width: '18px', height: '18px', borderRadius: '50%',
    border: '2px solid rgba(255,255,255,0.3)',
    borderTopColor: 'white',
    display: 'inline-block',
    animation: 'spin 0.7s linear infinite',
  },
  hint: {
    textAlign: 'center', color: 'rgba(255,255,255,0.3)',
    fontSize: '0.8rem', marginTop: '1.5rem',
  },
  code: {
    background: 'rgba(255,255,255,0.1)', borderRadius: '4px',
    padding: '2px 6px', fontFamily: 'monospace', color: 'rgba(255,255,255,0.6)',
  },
};
