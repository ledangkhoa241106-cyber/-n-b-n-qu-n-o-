import { useState } from 'react';
import { useAdmin } from './AdminContext';

const STATUS_OPTIONS = [
  { value: 'all', label: 'Tất cả' },
  { value: 'processing', label: 'Chờ xử lý' },
  { value: 'shipping', label: 'Đang giao' },
  { value: 'delivered', label: 'Đã giao' },
  { value: 'cancelled', label: 'Đã huỷ' },
];

const STATUS_STYLE = {
  processing: { label: 'Chờ xử lý', color: '#fbbf24', bg: 'rgba(251,191,36,0.12)' },
  shipping:   { label: 'Đang giao', color: '#60a5fa', bg: 'rgba(96,165,250,0.12)' },
  delivered:  { label: 'Đã giao',   color: '#34d399', bg: 'rgba(52,211,153,0.12)' },
  cancelled:  { label: 'Đã huỷ',   color: '#f87171', bg: 'rgba(248,113,113,0.12)' },
};

const NEXT_STATUS = {
  processing: 'shipping',
  shipping: 'delivered',
};

export default function AdminOrders() {
  const { orders, updateOrderStatus } = useAdmin();
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState(null);

  const filtered = orders.filter(o => {
    const matchStatus = filter === 'all' || o.status === filter;
    const q = search.toLowerCase();
    const matchSearch = !q ||
      o.id?.toLowerCase().includes(q) ||
      o.customer?.name?.toLowerCase().includes(q) ||
      o.shippingInfo?.name?.toLowerCase().includes(q) ||
      o.shippingInfo?.phone?.includes(q);
    return matchStatus && matchSearch;
  });

  return (
    <div style={styles.page}>
      <div style={styles.pageHeader}>
        <div>
          <h1 style={styles.pageTitle}>Quản lý đơn hàng</h1>
          <p style={styles.pageSubtitle}>{orders.length} đơn hàng · {filtered.length} hiển thị</p>
        </div>
      </div>

      {/* Filters */}
      <div style={styles.toolbar}>
        <div style={styles.filterTabs}>
          {STATUS_OPTIONS.map(opt => (
            <button
              key={opt.value}
              onClick={() => setFilter(opt.value)}
              style={{
                ...styles.filterTab,
                background: filter === opt.value ? 'rgba(242,78,45,0.15)' : 'transparent',
                color: filter === opt.value ? '#ff6b4a' : 'rgba(255,255,255,0.45)',
                border: filter === opt.value ? '1px solid rgba(242,78,45,0.35)' : '1px solid transparent',
              }}
            >
              {opt.label}
              <span style={{ ...styles.filterCount, opacity: filter === opt.value ? 1 : 0.5 }}>
                {opt.value === 'all' ? orders.length : orders.filter(o => o.status === opt.value).length}
              </span>
            </button>
          ))}
        </div>
        <input
          type="text"
          placeholder="Tìm mã đơn, tên, SĐT..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={styles.searchInput}
        />
      </div>

      {/* Orders table */}
      {filtered.length === 0 ? (
        <div style={styles.empty}>
          <span style={{ fontSize: '2.5rem' }}>📦</span>
          <p>Không có đơn hàng nào</p>
        </div>
      ) : (
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr style={styles.thead}>
                {['Mã đơn', 'Khách hàng', 'Sản phẩm', 'Tổng tiền', 'Ngày đặt', 'Trạng thái', 'Thao tác'].map(h => (
                  <th key={h} style={styles.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(order => {
                const s = STATUS_STYLE[order.status] || STATUS_STYLE.processing;
                const isExpanded = expandedId === order.id;
                return (
                  <>
                    <tr
                      key={order.id}
                      style={{ ...styles.tr, background: isExpanded ? 'rgba(255,255,255,0.04)' : 'transparent' }}
                      onClick={() => setExpandedId(isExpanded ? null : order.id)}
                    >
                      <td style={styles.td}>
                        <span style={styles.orderId}>#{order.id}</span>
                      </td>
                      <td style={styles.td}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <img 
                            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(order.customer?.name || order.shippingInfo?.name || 'K')}&background=random&color=fff&rounded=true`} 
                            alt="avatar" 
                            style={{ width: '36px', height: '36px', borderRadius: '50%', flexShrink: 0 }}
                          />
                          <div>
                            <div style={styles.customerName}>{order.customer?.name || order.shippingInfo?.name || 'Khách vãng lai'}</div>
                            <div style={styles.customerSub}>{order.shippingInfo?.phone}</div>
                          </div>
                        </div>
                      </td>
                      <td style={styles.td}>
                        <div style={styles.itemsPreview}>
                          {order.items?.slice(0, 2).map((item, i) => (
                            <img key={i} src={item.images?.[0]} alt={item.name}
                              style={styles.itemThumb} title={item.name} />
                          ))}
                          {order.items?.length > 2 && (
                            <div style={styles.moreItems}>+{order.items.length - 2}</div>
                          )}
                        </div>
                      </td>
                      <td style={styles.td}>
                        <span style={styles.total}>{order.total?.toLocaleString('vi-VN')}đ</span>
                      </td>
                      <td style={styles.td}>
                        <span style={styles.date}>
                          {new Date(order.date).toLocaleDateString('vi-VN')}
                        </span>
                        <div style={styles.time}>{new Date(order.date).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}</div>
                      </td>
                      <td style={styles.td}>
                        <span style={{ ...styles.badge, color: s.color, background: s.bg }}>
                          {s.label}
                        </span>
                      </td>
                      <td style={styles.td} onClick={e => e.stopPropagation()}>
                        <div style={styles.actions}>
                          {NEXT_STATUS[order.status] && (
                            <button
                              style={styles.actionBtn}
                              onClick={() => updateOrderStatus(order.id, NEXT_STATUS[order.status])}
                              title={`Chuyển sang: ${STATUS_STYLE[NEXT_STATUS[order.status]]?.label}`}
                            >
                              {NEXT_STATUS[order.status] === 'shipping' ? '🚚 Giao hàng' : '✅ Xác nhận giao'}
                            </button>
                          )}
                          {order.status !== 'cancelled' && order.status !== 'delivered' && (
                            <button
                              style={styles.cancelBtn}
                              onClick={() => updateOrderStatus(order.id, 'cancelled')}
                              title="Huỷ đơn"
                            >
                              Huỷ
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                    {isExpanded && (
                      <tr key={order.id + '_detail'}>
                        <td colSpan={7} style={styles.detailTd}>
                          <div style={styles.detailBox}>
                            <div style={styles.detailGrid}>
                              <div>
                                <h4 style={styles.detailTitle}>Thông tin giao hàng</h4>
                                <p style={styles.detailText}>👤 {order.shippingInfo?.name}</p>
                                <p style={styles.detailText}>📞 {order.shippingInfo?.phone}</p>
                                {order.shippingInfo?.email && <p style={styles.detailText}>📧 {order.shippingInfo.email}</p>}
                                <p style={styles.detailText}>📍 {order.shippingInfo?.address}</p>
                                {order.shippingInfo?.note && <p style={styles.detailText}>📝 {order.shippingInfo.note}</p>}
                                {order.shippingInfo?.faceImage && (
                                  <div style={{ marginTop: '1rem' }}>
                                    <h4 style={styles.detailTitle}>Ảnh xác thực khuôn mặt</h4>
                                    <img src={order.shippingInfo.faceImage} alt="Face ID" style={{ width: '100px', height: '100px', borderRadius: '12px', objectFit: 'cover', border: '2px solid rgba(255,255,255,0.1)', transform: 'scaleX(-1)' }} />
                                  </div>
                                )}
                              </div>
                              <div>
                                <h4 style={styles.detailTitle}>Chi tiết sản phẩm</h4>
                                {order.items?.map((item, i) => (
                                  <div key={i} style={styles.detailItem}>
                                    <img src={item.images?.[0]} alt={item.name} style={styles.detailThumb} />
                                    <div style={{ flex: 1 }}>
                                      <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{item.name}</div>
                                      <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)' }}>
                                        {item.color} · {item.size} · SL: {item.quantity}
                                      </div>
                                    </div>
                                    <div style={{ fontWeight: 700, color: '#ff8e53', fontSize: '0.875rem' }}>
                                      {(item.price * item.quantity).toLocaleString('vi-VN')}đ
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </>
                );
              })}
            </tbody>
          </table>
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
    fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer',
    transition: 'all 0.2s',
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
  tableWrapper: {
    background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: '16px', overflow: 'hidden', overflowX: 'auto',
  },
  table: { width: '100%', borderCollapse: 'collapse', minWidth: '800px' },
  thead: { background: 'rgba(255,255,255,0.04)' },
  th: {
    padding: '0.85rem 1rem', textAlign: 'left',
    fontSize: '0.75rem', fontWeight: 700, color: 'rgba(255,255,255,0.45)',
    textTransform: 'uppercase', letterSpacing: '0.05em',
    borderBottom: '1px solid rgba(255,255,255,0.06)',
  },
  tr: {
    borderBottom: '1px solid rgba(255,255,255,0.05)',
    transition: 'background 0.15s', cursor: 'pointer',
  },
  td: { padding: '0.85rem 1rem', fontSize: '0.875rem', verticalAlign: 'middle' },
  orderId: { fontFamily: 'monospace', fontWeight: 700, color: '#ff8e53', fontSize: '0.8rem' },
  customerName: { fontWeight: 600, color: 'white' },
  customerSub: { fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginTop: '2px' },
  itemsPreview: { display: 'flex', gap: '4px', alignItems: 'center' },
  itemThumb: { width: '36px', height: '36px', borderRadius: '8px', objectFit: 'cover', border: '1px solid rgba(255,255,255,0.1)' },
  moreItems: {
    width: '36px', height: '36px', borderRadius: '8px',
    background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)',
  },
  total: { fontWeight: 700, color: '#34d399' },
  date: { fontWeight: 600, color: 'white' },
  time: { fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginTop: '2px' },
  badge: {
    fontSize: '0.75rem', fontWeight: 700, borderRadius: '20px',
    padding: '4px 10px', whiteSpace: 'nowrap',
  },
  actions: { display: 'flex', gap: '6px', alignItems: 'center', flexWrap: 'wrap' },
  actionBtn: {
    padding: '0.4rem 0.75rem', borderRadius: '8px', cursor: 'pointer',
    background: 'rgba(96,165,250,0.12)', border: '1px solid rgba(96,165,250,0.25)',
    color: '#60a5fa', fontSize: '0.75rem', fontWeight: 700, whiteSpace: 'nowrap',
    transition: 'background 0.2s',
  },
  cancelBtn: {
    padding: '0.4rem 0.65rem', borderRadius: '8px', cursor: 'pointer',
    background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.25)',
    color: '#f87171', fontSize: '0.75rem', fontWeight: 700,
    transition: 'background 0.2s',
  },
  detailTd: { padding: 0 },
  detailBox: {
    background: 'rgba(255,255,255,0.025)', padding: '1.25rem 1.5rem',
    borderBottom: '1px solid rgba(255,255,255,0.06)',
  },
  detailGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' },
  detailTitle: { fontSize: '0.8rem', fontWeight: 700, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' },
  detailText: { fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)', margin: '0.25rem 0' },
  detailItem: { display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' },
  detailThumb: { width: '40px', height: '40px', borderRadius: '8px', objectFit: 'cover' },
};
