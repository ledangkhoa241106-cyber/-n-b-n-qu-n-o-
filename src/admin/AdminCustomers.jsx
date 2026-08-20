import { useState } from 'react';
import { useAdmin } from './AdminContext';

const FILTER_OPTIONS = [
  { value: 'all', label: 'Tất cả' },
  { value: 'pending', label: 'Chờ xác nhận' },
  { value: 'verified', label: 'Đã xác nhận' },
  { value: 'blocked', label: 'Đã khoá' },
];

export default function AdminCustomers() {
  const { customers, verifyCustomer, blockCustomer, unblockCustomer, orders } = useAdmin();
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = customers.filter(c => {
    let match = true;
    if (filter === 'pending') match = !c.verified && !c.blocked;
    else if (filter === 'verified') match = c.verified && !c.blocked;
    else if (filter === 'blocked') match = c.blocked;
    if (!match) return false;
    const q = search.toLowerCase();
    return !q || c.username?.toLowerCase().includes(q) || c.name?.toLowerCase().includes(q);
  });

  const getOrderCount = (username) =>
    orders.filter(o => o.customer?.username === username).length;

  const getTotalSpent = (username) =>
    orders
      .filter(o => o.customer?.username === username)
      .reduce((sum, o) => sum + (o.total || 0), 0);

  return (
    <div style={styles.page}>
      <div style={styles.pageHeader}>
        <div>
          <h1 style={styles.pageTitle}>Quản lý khách hàng</h1>
          <p style={styles.pageSubtitle}>{customers.length} khách hàng · {filtered.length} hiển thị</p>
        </div>
      </div>

      {/* Filters */}
      <div style={styles.toolbar}>
        <div style={styles.filterTabs}>
          {FILTER_OPTIONS.map(opt => (
            <button
              key={opt.value}
              onClick={() => setFilter(opt.value)}
              style={{
                ...styles.filterTab,
                background: filter === opt.value ? 'rgba(99,102,241,0.15)' : 'transparent',
                color: filter === opt.value ? '#a78bfa' : 'rgba(255,255,255,0.45)',
                border: filter === opt.value ? '1px solid rgba(99,102,241,0.35)' : '1px solid transparent',
              }}
            >
              {opt.label}
              <span style={styles.filterCount}>
                {opt.value === 'all' ? customers.length
                  : opt.value === 'pending' ? customers.filter(c => !c.verified && !c.blocked).length
                  : opt.value === 'verified' ? customers.filter(c => c.verified && !c.blocked).length
                  : customers.filter(c => c.blocked).length}
              </span>
            </button>
          ))}
        </div>
        <input
          type="text"
          placeholder="Tìm tên, username..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={styles.searchInput}
        />
      </div>

      {filtered.length === 0 ? (
        <div style={styles.empty}>
          <span style={{ fontSize: '2.5rem' }}>👥</span>
          <p>Không tìm thấy khách hàng nào</p>
          {customers.length === 0 && (
            <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.25)' }}>
              Khách hàng sẽ xuất hiện ở đây sau khi đăng ký tài khoản
            </p>
          )}
        </div>
      ) : (
        <div style={styles.cardGrid}>
          {filtered.map(c => {
            const orderCount = getOrderCount(c.username);
            const totalSpent = getTotalSpent(c.username);
            const statusColor = c.blocked ? '#f87171' : c.verified ? '#34d399' : '#fbbf24';
            const statusBg = c.blocked ? 'rgba(248,113,113,0.1)' : c.verified ? 'rgba(52,211,153,0.1)' : 'rgba(251,191,36,0.1)';
            const statusLabel = c.blocked ? '🔒 Đã khoá' : c.verified ? '✅ Đã xác nhận' : '⏳ Chờ xác nhận';

            return (
              <div key={c.username} style={styles.customerCard}>
                {/* Avatar + Name */}
                <div style={styles.cardTop}>
                  <div style={styles.avatar}>
                    {(c.name || c.username).charAt(0).toUpperCase()}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={styles.customerName}>{c.name || c.username}</div>
                    <div style={styles.customerUsername}>@{c.username}</div>
                  </div>
                  <span style={{ ...styles.badge, color: statusColor, background: statusBg }}>
                    {statusLabel}
                  </span>
                </div>

                {/* Stats */}
                <div style={styles.cardStats}>
                  <div style={styles.statItem}>
                    <span style={styles.statVal}>{orderCount}</span>
                    <span style={styles.statLbl}>Đơn hàng</span>
                  </div>
                  <div style={styles.statDivider} />
                  <div style={styles.statItem}>
                    <span style={{ ...styles.statVal, color: '#34d399' }}>{totalSpent.toLocaleString('vi-VN')}đ</span>
                    <span style={styles.statLbl}>Tổng chi</span>
                  </div>
                  <div style={styles.statDivider} />
                  <div style={styles.statItem}>
                    <span style={styles.statVal}>{c.createdAt ? new Date(c.createdAt).toLocaleDateString('vi-VN') : '—'}</span>
                    <span style={styles.statLbl}>Ngày đăng ký</span>
                  </div>
                </div>

                {/* Actions */}
                <div style={styles.cardActions}>
                  {!c.verified && !c.blocked && (
                    <button
                      style={styles.verifyBtn}
                      onClick={() => verifyCustomer(c.username)}
                    >
                      ✅ Xác nhận tài khoản
                    </button>
                  )}
                  {c.verified && !c.blocked && (
                    <span style={styles.verifiedTag}>✓ Đã xác nhận</span>
                  )}
                  {c.blocked ? (
                    <button
                      style={styles.unblockBtn}
                      onClick={() => unblockCustomer(c.username)}
                    >
                      🔓 Mở khoá
                    </button>
                  ) : (
                    <button
                      style={styles.blockBtn}
                      onClick={() => blockCustomer(c.username)}
                    >
                      🔒 Khoá
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { display: 'flex', flexDirection: 'column', gap: '1.25rem' },
  pageHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' },
  pageTitle: { fontSize: '1.75rem', fontWeight: 800, margin: '0 0 4px', color: 'white' },
  pageSubtitle: { fontSize: '0.875rem', color: 'rgba(255,255,255,0.4)', margin: 0 },
  toolbar: { display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' },
  filterTabs: { display: 'flex', gap: '6px', flexWrap: 'wrap' },
  filterTab: {
    display: 'flex', alignItems: 'center', gap: '6px',
    padding: '0.45rem 0.85rem', borderRadius: '20px',
    fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s',
  },
  filterCount: {
    background: 'rgba(255,255,255,0.1)', borderRadius: '10px',
    padding: '1px 6px', fontSize: '0.7rem',
  },
  searchInput: {
    padding: '0.5rem 1rem',
    background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '10px', color: 'white', fontSize: '0.875rem',
    outline: 'none', fontFamily: "'Outfit', sans-serif",
    minWidth: '220px', marginLeft: 'auto',
  },
  empty: {
    textAlign: 'center', color: 'rgba(255,255,255,0.35)',
    padding: '4rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
  },
  cardGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1rem',
  },
  customerCard: {
    background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: '16px', padding: '1.25rem',
    display: 'flex', flexDirection: 'column', gap: '1rem',
    transition: 'border-color 0.2s, transform 0.2s',
  },
  cardTop: { display: 'flex', alignItems: 'center', gap: '0.75rem' },
  avatar: {
    width: '44px', height: '44px', borderRadius: '50%', flexShrink: 0,
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '1.1rem', fontWeight: 700,
  },
  customerName: { fontWeight: 700, color: 'white', fontSize: '0.95rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  customerUsername: { fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginTop: '2px' },
  badge: { fontSize: '0.7rem', fontWeight: 700, borderRadius: '20px', padding: '4px 8px', whiteSpace: 'nowrap', flexShrink: 0 },
  cardStats: {
    display: 'flex', alignItems: 'center',
    background: 'rgba(255,255,255,0.03)', borderRadius: '10px', padding: '0.75rem',
    gap: '0.5rem',
  },
  statItem: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' },
  statVal: { fontSize: '0.9rem', fontWeight: 700, color: 'white' },
  statLbl: { fontSize: '0.65rem', color: 'rgba(255,255,255,0.35)' },
  statDivider: { width: '1px', height: '30px', background: 'rgba(255,255,255,0.08)' },
  cardActions: { display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' },
  verifyBtn: {
    flex: 1, padding: '0.55rem 0.75rem', borderRadius: '10px', cursor: 'pointer',
    background: 'rgba(52,211,153,0.12)', border: '1px solid rgba(52,211,153,0.3)',
    color: '#34d399', fontSize: '0.8rem', fontWeight: 700, transition: 'background 0.2s',
  },
  verifiedTag: {
    flex: 1, textAlign: 'center', fontSize: '0.8rem', color: '#34d399', fontWeight: 600,
  },
  unblockBtn: {
    padding: '0.55rem 0.75rem', borderRadius: '10px', cursor: 'pointer',
    background: 'rgba(96,165,250,0.1)', border: '1px solid rgba(96,165,250,0.25)',
    color: '#60a5fa', fontSize: '0.8rem', fontWeight: 700, transition: 'background 0.2s',
  },
  blockBtn: {
    padding: '0.55rem 0.75rem', borderRadius: '10px', cursor: 'pointer',
    background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.25)',
    color: '#f87171', fontSize: '0.8rem', fontWeight: 700, transition: 'background 0.2s',
  },
};
