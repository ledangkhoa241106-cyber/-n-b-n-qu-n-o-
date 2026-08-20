import { useState } from 'react';
import { NavLink, useNavigate, Outlet, Navigate } from 'react-router-dom';
import { useAdmin } from './AdminContext';

const NAV_ITEMS = [
  {
    to: '/admin',
    end: true,
    label: 'Dashboard',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
        <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
      </svg>
    ),
  },
  {
    to: '/admin/orders',
    label: 'Đơn hàng',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/>
        <path d="M16 10a4 4 0 01-8 0"/>
      </svg>
    ),
  },
  {
    to: '/admin/customers',
    label: 'Khách hàng',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>
      </svg>
    ),
  },
];

export default function AdminLayout() {
  const { adminUser, adminLogout, stats } = useAdmin();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  if (!adminUser && !localStorage.getItem('fashion_admin_user')) {
    return <Navigate to="/admin/login" replace />;
  }

  // Sync from localStorage if state not yet updated (timing fix)
  const effectiveAdmin = adminUser || JSON.parse(localStorage.getItem('fashion_admin_user') || 'null');

  const handleLogout = () => {
    adminLogout();
    navigate('/admin/login');
  };

  return (
    <div style={styles.root}>
      {/* Sidebar */}
      <aside style={{ ...styles.sidebar, width: sidebarOpen ? '240px' : '70px' }}>
        {/* Logo */}
        <div style={styles.sidebarLogo}>
          <div style={styles.logoIcon}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
            </svg>
          </div>
          {sidebarOpen && <span style={styles.logoText}>FASHION<span style={{ color: '#f24e2d' }}>ADMIN</span></span>}
        </div>

        {/* Nav */}
        <nav style={styles.nav}>
          {NAV_ITEMS.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              style={({ isActive }) => ({
                ...styles.navItem,
                background: isActive ? 'rgba(242,78,45,0.15)' : 'transparent',
                color: isActive ? '#ff6b4a' : 'rgba(255,255,255,0.55)',
                borderLeft: isActive ? '3px solid #f24e2d' : '3px solid transparent',
              })}
            >
              <span style={{ flexShrink: 0 }}>{item.icon}</span>
              {sidebarOpen && <span style={styles.navLabel}>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Stats preview */}
        {sidebarOpen && (
          <div style={styles.sidebarStats}>
            <div style={styles.statChip}>
              <span style={{ color: '#fbbf24', fontSize: '1rem' }}>⚡</span>
              <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)' }}>
                {stats.pendingOrders} chờ xử lý
              </span>
            </div>
          </div>
        )}

        {/* Collapse toggle */}
        <button onClick={() => setSidebarOpen(!sidebarOpen)} style={styles.collapseBtn} title="Thu gọn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            style={{ transform: sidebarOpen ? 'rotate(0deg)' : 'rotate(180deg)', transition: 'transform 0.3s' }}>
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
      </aside>

      {/* Main area */}
      <div style={styles.main}>
        {/* Header */}
        <header style={styles.header}>
          <div style={styles.headerLeft}>
            <h2 style={styles.headerTitle}>Trang quản trị</h2>
            <span style={styles.headerBadge}>Admin Panel</span>
          </div>
          <div style={styles.headerRight}>
            <a href="/" target="_blank" rel="noopener" style={styles.viewSiteBtn}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
                <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
              Xem website
            </a>
            <div style={styles.adminInfo}>
              <div style={styles.adminAvatar}>
                {effectiveAdmin.name.charAt(0).toUpperCase()}
              </div>
              {effectiveAdmin.name}
            </div>
            <button onClick={handleLogout} style={styles.logoutBtn} title="Đăng xuất">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/>
                <polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
              Đăng xuất
            </button>
          </div>
        </header>

        {/* Page content */}
        <main style={styles.content}>
          <Outlet />
        </main>
      </div>

      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; }
        a { text-decoration: none; }
        .admin-nav-item:hover { background: rgba(255,255,255,0.06) !important; color: rgba(255,255,255,0.85) !important; }
      `}</style>
    </div>
  );
}

const styles = {
  root: {
    display: 'flex', minHeight: '100vh',
    background: '#0d0d14',
    fontFamily: "'Outfit', system-ui, sans-serif",
    color: 'white',
  },
  sidebar: {
    background: 'rgba(255,255,255,0.03)',
    borderRight: '1px solid rgba(255,255,255,0.07)',
    display: 'flex', flexDirection: 'column',
    transition: 'width 0.3s ease',
    overflow: 'hidden', flexShrink: 0,
    position: 'sticky', top: 0, height: '100vh',
  },
  sidebarLogo: {
    display: 'flex', alignItems: 'center', gap: '10px',
    padding: '1.25rem 1rem',
    borderBottom: '1px solid rgba(255,255,255,0.07)',
    whiteSpace: 'nowrap',
  },
  logoIcon: {
    width: '38px', height: '38px', borderRadius: '10px',
    background: 'linear-gradient(135deg, #f24e2d, #ff8e53)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
    boxShadow: '0 4px 12px rgba(242,78,45,0.35)',
  },
  logoText: {
    fontSize: '1rem', fontWeight: 800, color: 'white',
  },
  nav: { display: 'flex', flexDirection: 'column', gap: '4px', padding: '1rem 0.5rem', flex: 1 },
  navItem: {
    display: 'flex', alignItems: 'center', gap: '12px',
    padding: '0.75rem 0.85rem', borderRadius: '10px',
    fontWeight: 600, fontSize: '0.9rem', transition: 'all 0.2s',
    whiteSpace: 'nowrap', cursor: 'pointer',
  },
  navLabel: { overflow: 'hidden', whiteSpace: 'nowrap' },
  sidebarStats: {
    padding: '0.75rem 1rem',
    borderTop: '1px solid rgba(255,255,255,0.07)',
  },
  statChip: {
    display: 'flex', alignItems: 'center', gap: '8px',
    background: 'rgba(251,191,36,0.08)', borderRadius: '8px',
    padding: '0.5rem 0.75rem',
  },
  collapseBtn: {
    margin: '0.75rem 0.5rem',
    padding: '0.6rem', borderRadius: '8px', cursor: 'pointer',
    background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
    color: 'rgba(255,255,255,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center',
    transition: 'background 0.2s',
  },
  main: { flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 },
  header: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '1rem 1.5rem',
    background: 'rgba(255,255,255,0.02)',
    borderBottom: '1px solid rgba(255,255,255,0.07)',
    position: 'sticky', top: 0, zIndex: 10,
    backdropFilter: 'blur(10px)',
  },
  headerLeft: { display: 'flex', alignItems: 'center', gap: '12px' },
  headerTitle: { fontSize: '1.1rem', fontWeight: 700, margin: 0 },
  headerBadge: {
    background: 'rgba(242,78,45,0.15)', color: '#ff6b4a',
    border: '1px solid rgba(242,78,45,0.3)',
    borderRadius: '20px', padding: '3px 10px', fontSize: '0.75rem', fontWeight: 600,
  },
  headerRight: { display: 'flex', alignItems: 'center', gap: '12px' },
  viewSiteBtn: {
    display: 'flex', alignItems: 'center', gap: '6px',
    padding: '0.5rem 0.85rem', borderRadius: '8px',
    background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
    color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', fontWeight: 600,
    transition: 'background 0.2s', cursor: 'pointer',
  },
  adminInfo: {
    display: 'flex', alignItems: 'center', gap: '8px',
    fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)', fontWeight: 600,
  },
  adminAvatar: {
    width: '32px', height: '32px', borderRadius: '50%',
    background: 'linear-gradient(135deg, #f24e2d, #ff8e53)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '0.875rem', fontWeight: 700,
  },
  logoutBtn: {
    display: 'flex', alignItems: 'center', gap: '6px',
    padding: '0.5rem 0.85rem', borderRadius: '8px', cursor: 'pointer',
    background: 'rgba(242,78,45,0.1)', border: '1px solid rgba(242,78,45,0.25)',
    color: '#ff6b4a', fontSize: '0.8rem', fontWeight: 600,
    transition: 'background 0.2s',
  },
  content: { flex: 1, padding: '1.5rem', overflowY: 'auto' },
};
