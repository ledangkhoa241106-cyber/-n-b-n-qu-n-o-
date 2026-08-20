import { useAdmin } from './AdminContext';
import { Link } from 'react-router-dom';

const STATUS_LABEL = {
  processing: { label: 'Chờ xử lý', color: '#fbbf24', bg: 'rgba(251,191,36,0.12)' },
  shipping: { label: 'Đang giao', color: '#60a5fa', bg: 'rgba(96,165,250,0.12)' },
  delivered: { label: 'Đã giao', color: '#34d399', bg: 'rgba(52,211,153,0.12)' },
  cancelled: { label: 'Đã huỷ', color: '#f87171', bg: 'rgba(248,113,113,0.12)' },
};

export default function AdminDashboard() {
  const { stats, orders, customers } = useAdmin();

  const recentOrders = [...orders].slice(0, 5);

  const statCards = [
    {
      label: 'Tổng doanh thu',
      value: stats.totalRevenue.toLocaleString('vi-VN') + 'đ',
      icon: '💰',
      gradient: 'linear-gradient(135deg, #f24e2d, #ff8e53)',
      glow: 'rgba(242,78,45,0.3)',
    },
    {
      label: 'Tổng đơn hàng',
      value: stats.totalOrders,
      icon: '📦',
      gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
      glow: 'rgba(99,102,241,0.3)',
    },
    {
      label: 'Khách hàng',
      value: stats.totalCustomers,
      icon: '👥',
      gradient: 'linear-gradient(135deg, #0ea5e9, #38bdf8)',
      glow: 'rgba(14,165,233,0.3)',
    },
    {
      label: 'Chờ xử lý',
      value: stats.pendingOrders,
      icon: '⏳',
      gradient: 'linear-gradient(135deg, #f59e0b, #fbbf24)',
      glow: 'rgba(245,158,11,0.3)',
    },
  ];

  return (
    <div style={styles.page}>
      <div style={styles.pageHeader}>
        <div>
          <h1 style={styles.pageTitle}>Dashboard</h1>
          <p style={styles.pageSubtitle}>Tổng quan hoạt động cửa hàng</p>
        </div>
        <div style={styles.refreshTime}>
          Cập nhật mỗi 3 giây
          <span style={styles.dot} />
        </div>
      </div>

      {/* Stat Cards */}
      <div style={styles.statsGrid}>
        {statCards.map((card, i) => (
          <div key={i} style={styles.statCard}>
            <div style={{ ...styles.statIcon, background: card.gradient, boxShadow: `0 8px 20px ${card.glow}` }}>
              <span style={{ fontSize: '1.25rem' }}>{card.icon}</span>
            </div>
            <div>
              <div style={styles.statValue}>{card.value}</div>
              <div style={styles.statLabel}>{card.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Stats Row */}
      <div style={styles.quickRow}>
        {[
          { label: 'Đang giao', value: stats.shippingOrders, color: '#60a5fa' },
          { label: 'Đã giao', value: stats.deliveredOrders, color: '#34d399' },
          { label: 'Đã xác nhận', value: stats.verifiedCustomers, color: '#a78bfa' },
          { label: 'Bị khoá', value: stats.blockedCustomers, color: '#f87171' },
        ].map((item, i) => (
          <div key={i} style={styles.quickItem}>
            <span style={{ ...styles.quickValue, color: item.color }}>{item.value}</span>
            <span style={styles.quickLabel}>{item.label}</span>
          </div>
        ))}
      </div>

      {/* Recent Orders + Customers preview */}
      <div style={styles.bottomGrid}>
        {/* Recent Orders */}
        <div style={styles.panel}>
          <div style={styles.panelHeader}>
            <h3 style={styles.panelTitle}>Đơn hàng gần đây</h3>
            <Link to="/admin/orders" style={styles.panelLink}>Xem tất cả →</Link>
          </div>
          {recentOrders.length === 0 ? (
            <div style={styles.empty}>Chưa có đơn hàng nào</div>
          ) : (
            <div style={styles.orderList}>
              {recentOrders.map(order => {
                const s = STATUS_LABEL[order.status] || STATUS_LABEL.processing;
                return (
                  <div key={order.id} style={styles.orderRow}>
                    <img 
                      src={`https://ui-avatars.com/api/?name=${encodeURIComponent(order.customer?.name || order.shippingInfo?.name || 'K')}&background=random&color=fff&rounded=true`} 
                      alt="avatar" 
                      style={{ width: '36px', height: '36px', borderRadius: '50%', flexShrink: 0 }}
                    />
                    <div style={styles.orderInfo}>
                      <div style={styles.orderId}>#{order.id}</div>
                      <div style={styles.orderCustomer}>
                        {order.customer?.name || order.shippingInfo?.name || 'Khách'}
                      </div>
                    </div>
                    <div style={styles.orderRight}>
                      <span style={{ ...styles.badge, color: s.color, background: s.bg }}>
                        {s.label}
                      </span>
                      <div style={styles.orderTotal}>{order.total?.toLocaleString('vi-VN')}đ</div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Recent Customers */}
        <div style={styles.panel}>
          <div style={styles.panelHeader}>
            <h3 style={styles.panelTitle}>Khách hàng mới</h3>
            <Link to="/admin/customers" style={styles.panelLink}>Xem tất cả →</Link>
          </div>
          {customers.length === 0 ? (
            <div style={styles.empty}>Chưa có khách hàng nào đăng ký</div>
          ) : (
            <div style={styles.orderList}>
              {customers.slice(0, 5).map(c => (
                <div key={c.username} style={styles.orderRow}>
                  <div style={styles.customerAvatar}>
                    {(c.name || c.username).charAt(0).toUpperCase()}
                  </div>
                  <div style={styles.orderInfo}>
                    <div style={styles.orderId}>{c.name || c.username}</div>
                    <div style={styles.orderCustomer}>@{c.username}</div>
                  </div>
                  <span style={{
                    ...styles.badge,
                    color: c.blocked ? '#f87171' : c.verified ? '#34d399' : '#fbbf24',
                    background: c.blocked ? 'rgba(248,113,113,0.1)' : c.verified ? 'rgba(52,211,153,0.1)' : 'rgba(251,191,36,0.1)',
                  }}>
                    {c.blocked ? 'Đã khoá' : c.verified ? 'Xác nhận' : 'Chờ xét'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { display: 'flex', flexDirection: 'column', gap: '1.5rem' },
  pageHeader: {
    display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
  },
  pageTitle: { fontSize: '1.75rem', fontWeight: 800, margin: '0 0 4px', color: 'white' },
  pageSubtitle: { fontSize: '0.875rem', color: 'rgba(255,255,255,0.4)', margin: 0 },
  refreshTime: {
    display: 'flex', alignItems: 'center', gap: '6px',
    fontSize: '0.75rem', color: 'rgba(255,255,255,0.35)',
  },
  dot: {
    width: '7px', height: '7px', borderRadius: '50%',
    background: '#34d399', boxShadow: '0 0 6px #34d399',
    animation: 'pulse 2s infinite',
    display: 'inline-block',
  },
  statsGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem',
  },
  statCard: {
    background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '16px', padding: '1.25rem',
    display: 'flex', alignItems: 'center', gap: '1rem',
    transition: 'transform 0.2s, border-color 0.2s',
  },
  statIcon: {
    width: '50px', height: '50px', borderRadius: '14px',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
  },
  statValue: { fontSize: '1.4rem', fontWeight: 800, color: 'white', lineHeight: 1.2 },
  statLabel: { fontSize: '0.8rem', color: 'rgba(255,255,255,0.45)', marginTop: '2px' },
  quickRow: {
    display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem',
  },
  quickItem: {
    background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: '12px', padding: '1rem',
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
  },
  quickValue: { fontSize: '1.5rem', fontWeight: 800 },
  quickLabel: { fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)' },
  bottomGrid: {
    display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem',
  },
  panel: {
    background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: '16px', padding: '1.25rem',
  },
  panelHeader: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    marginBottom: '1rem',
  },
  panelTitle: { fontSize: '1rem', fontWeight: 700, color: 'white', margin: 0 },
  panelLink: { fontSize: '0.8rem', color: '#f24e2d', fontWeight: 600 },
  empty: { color: 'rgba(255,255,255,0.3)', fontSize: '0.875rem', textAlign: 'center', padding: '1.5rem 0' },
  orderList: { display: 'flex', flexDirection: 'column', gap: '0.75rem' },
  orderRow: {
    display: 'flex', alignItems: 'center', gap: '0.75rem',
    padding: '0.6rem 0.75rem', borderRadius: '10px',
    background: 'rgba(255,255,255,0.025)',
  },
  orderInfo: { flex: 1, minWidth: 0 },
  orderId: { fontSize: '0.875rem', fontWeight: 700, color: 'white' },
  orderCustomer: { fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginTop: '2px' },
  orderRight: { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' },
  orderTotal: { fontSize: '0.8rem', fontWeight: 700, color: '#ff8e53' },
  badge: {
    fontSize: '0.7rem', fontWeight: 700, borderRadius: '20px',
    padding: '3px 8px', whiteSpace: 'nowrap',
  },
  customerAvatar: {
    width: '32px', height: '32px', borderRadius: '50%', flexShrink: 0,
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '0.875rem', fontWeight: 700,
  },
};
