import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Package, Search } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useState } from 'react';

export default function Navbar() {
  const { user, logout, cart } = useStore();
  const navigate = useNavigate();
  const [navSearch, setNavSearch] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (navSearch.trim()) {
      navigate(`/products?search=${encodeURIComponent(navSearch.trim())}`);
      setNavSearch('');
    }
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 50, backgroundColor: 'var(--primary)', color: 'white', boxShadow: 'var(--shadow-sm)' }}>
      <div className="container flex items-center justify-between" style={{ height: '76px' }}>
        <Link to="/" className="text-2xl font-extrabold" style={{ color: 'white' }}>
          FASHIONSTORE
        </Link>
        
        <nav className="flex items-center gap-6">
          <Link to="/" className="font-semibold" style={{ color: 'white', opacity: 0.9 }}>Trang chủ</Link>
          <Link to="/products" className="font-semibold" style={{ color: 'white', opacity: 0.9 }}>Sản phẩm</Link>
          <Link to="/about" className="font-semibold" style={{ color: 'white', opacity: 0.8 }}>Giới thiệu</Link>
          <Link to="/contact" className="font-semibold" style={{ color: 'white', opacity: 0.8 }}>Liên hệ</Link>
          <Link to="/blog" className="font-semibold" style={{ color: 'white', opacity: 0.8 }}>Tin tức</Link>
        </nav>
        
        <div className="flex items-center gap-4">
          <form onSubmit={handleSearch} style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <input 
              type="text" 
              placeholder="Tìm sản phẩm..." 
              value={navSearch}
              onChange={(e) => setNavSearch(e.target.value)}
              style={{
                padding: '0.5rem 1rem 0.5rem 2.5rem',
                borderRadius: '999px',
                border: '1px solid var(--border)',
                background: 'var(--background)',
                color: 'var(--foreground)',
                outline: 'none',
                width: '200px'
              }}
            />
            <Search size={16} style={{ position: 'absolute', left: '10px', color: 'var(--muted)' }} />
          </form>

          <Link to="/cart" style={{ position: 'relative' }}>
            <ShoppingCart size={24} />
            <span style={{
              position: 'absolute', top: -8, right: -10,
              background: 'white', color: 'var(--primary)',
              borderRadius: '12px', padding: '0 6px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 11, fontWeight: 'bold', minWidth: 20, height: 20,
              boxShadow: 'var(--shadow-sm)'
            }}>
              {cartCount}
            </span>
          </Link>
          
          {user ? (
            <div className="flex items-center gap-4">
              <Link to="/orders" title="Đơn hàng" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Package size={24} />
              </Link>
              <Link to="/profile" style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: 'white',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 14, fontWeight: 800, color: 'var(--primary)', flexShrink: 0,
                }}>
                  {(user.name || user.username).charAt(0).toUpperCase()}
                </div>
                <span className="font-semibold" style={{ color: 'white' }}>{user.name || user.username}</span>
              </Link>
              <button onClick={handleLogout} title="Đăng xuất" style={{ color: 'white', opacity: 0.9 }}>
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn" style={{ padding: '0.5rem 1.2rem', background: 'white', color: 'var(--primary)', fontWeight: 'bold' }}>
              Đăng nhập
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
