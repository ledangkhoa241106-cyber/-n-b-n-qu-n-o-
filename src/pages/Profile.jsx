import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { 
  Wallet, Package, Truck, Star, Smartphone, Utensils, 
  Clock, CircleDollarSign, Ticket, HelpCircle, HeadphonesIcon, 
  MessageSquare, ChevronRight, Settings, ShoppingCart
} from 'lucide-react';

export default function Profile() {
  const { user, logout, orders } = useStore();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="container flex justify-center items-center py-16" style={{ background: '#f5f5f5', minHeight: '100vh' }}>
        <div className="card" style={{ padding: '2.5rem', textAlign: 'center', maxWidth: '400px', background: 'white' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔐</div>
          <h2 className="text-2xl font-bold mb-4" style={{ color: '#333' }}>Chưa đăng nhập</h2>
          <p className="text-gray-500 mb-4">Vui lòng đăng nhập để xem thông tin tài khoản</p>
          <Link to="/login" className="btn" style={{ background: '#ee4d2d', color: 'white', padding: '0.75rem 2rem', borderRadius: '4px', fontWeight: 'bold' }}>Đăng nhập ngay</Link>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div style={{ backgroundColor: '#f5f5f5', minHeight: '100vh', paddingBottom: '2rem', color: '#333' }}>
      
      {/* Profile Header */}
      <div style={{ background: 'var(--primary)', padding: '2rem 1rem', display: 'flex', alignItems: 'center', gap: '1rem', color: 'white' }}>
        <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', fontSize: '1.5rem', fontWeight: 'bold' }}>
          {(user.name || user.username).charAt(0).toUpperCase()}
        </div>
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: 0 }}>{user.name || user.username}</h1>
          <div style={{ fontSize: '0.85rem', display: 'flex', gap: '0.5rem', marginTop: '4px' }}>
            <span style={{ background: 'rgba(255,255,255,0.2)', padding: '2px 8px', borderRadius: '12px' }}>Thành viên Bạc</span>
          </div>
        </div>
        <button onClick={handleLogout} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
          <Settings size={24} />
          <span style={{ fontSize: '10px' }}>Đăng xuất</span>
        </button>
      </div>

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '1rem' }}>
        
        {/* Đơn mua (My Purchases) */}
        <div style={{ background: 'white', borderRadius: '8px', marginBottom: '1rem', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', borderBottom: '1px solid #f5f5f5' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: '600', margin: 0, color: '#333' }}>Đơn mua</h2>
            <Link to="/orders" style={{ display: 'flex', alignItems: 'center', fontSize: '0.85rem', color: '#757575', cursor: 'pointer', textDecoration: 'none' }}>
              Xem lịch sử mua hàng <ChevronRight size={16} />
            </Link>
          </div>
          
          <div style={{ display: 'flex', padding: '1.25rem 0.5rem', justifyContent: 'space-around', textAlign: 'center' }}>
            <Link to="/orders" style={{ ...styles.actionItem, textDecoration: 'none' }}>
              <Wallet size={28} strokeWidth={1.5} color="#333" />
              <span style={styles.actionLabel}>Chờ xác nhận</span>
            </Link>
            <Link to="/orders" style={{ ...styles.actionItem, textDecoration: 'none' }}>
              <Package size={28} strokeWidth={1.5} color="#333" />
              <span style={styles.actionLabel}>Chờ lấy hàng</span>
            </Link>
            <Link to="/orders" style={{ ...styles.actionItem, textDecoration: 'none' }}>
              <Truck size={28} strokeWidth={1.5} color="#333" />
              <span style={styles.actionLabel}>Chờ giao hàng</span>
            </Link>
            <Link to="/orders" style={{ ...styles.actionItem, textDecoration: 'none' }}>
              <Star size={28} strokeWidth={1.5} color="#333" />
              <span style={styles.actionLabel}>Đánh giá</span>
            </Link>
          </div>
          

        </div>

        {/* Tiện ích của tôi (My Utilities) */}
        <div style={{ background: 'white', borderRadius: '8px', marginBottom: '1rem', padding: '1rem', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: '600', margin: '0 0 1.25rem 0', color: '#333' }}>Tiện ích của tôi</h2>
          <div style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center', alignItems: 'flex-start' }}>
            <div 
              style={{...styles.utilityItem, cursor: 'pointer', transition: 'opacity 0.2s'}} 
              onClick={() => alert("🏦 PHƯƠNG THỨC THANH TOÁN CỦA BẠN:\n- Thanh toán khi nhận hàng (COD) [Mặc định]\n- Thẻ tín dụng/Ghi nợ: Chưa liên kết\n- Ví điện tử: Chưa liên kết\n\nVui lòng bấm 'Liên kết ngay' để thêm thẻ!")}
              onMouseOver={(e) => e.currentTarget.style.opacity = '0.7'}
              onMouseOut={(e) => e.currentTarget.style.opacity = '1'}
            >
              <div style={styles.iconBox}><Wallet size={24} strokeWidth={1.5} color="#333" /></div>
              <span style={styles.utilityLabel}>Phương thức thanh toán</span>
              <span style={styles.utilityBadgeOutline}>Liên kết ngay</span>
            </div>

            <div 
              style={{...styles.utilityItem, cursor: 'pointer', transition: 'opacity 0.2s'}} 
              onClick={() => alert("🎟️ KHO VOUCHER CỦA BẠN (50+ Voucher):\n\n1. [NEW50] Giảm 50% tối đa 100k cho đơn đầu tiên.\n2. [FREESHIP] Freeship Xtra giảm 15k phí vận chuyển.\n3. [CASHBACK] Hoàn tiền 10% (tối đa 50k xu).\n\nHãy áp dụng mã khi thanh toán để được giảm giá nhé!")}
              onMouseOver={(e) => e.currentTarget.style.opacity = '0.7'}
              onMouseOut={(e) => e.currentTarget.style.opacity = '1'}
            >
              <div style={styles.iconBoxRelative}>
                <Ticket size={24} strokeWidth={1.5} color="#333" />
                <div style={styles.redDot}></div>
              </div>
              <span style={styles.utilityLabel}>Kho Voucher</span>
              <span style={styles.utilitySubText}>50+ Voucher</span>
            </div>
          </div>
        </div>

        {/* Hỗ trợ (Support) */}
        <div style={{ background: 'white', borderRadius: '8px', padding: '1rem', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: '600', margin: '0 0 0.5rem 0', color: '#333' }}>Hỗ trợ</h2>
          
          <div style={styles.listItem}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <HelpCircle size={22} color="#555" strokeWidth={1.5} />
              <span style={{ fontSize: '0.95rem', color: '#333' }}>Trung tâm trợ giúp</span>
            </div>
            <ChevronRight size={20} color="#ccc" />
          </div>
          
          <div style={styles.listItem}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <HeadphonesIcon size={22} color="#555" strokeWidth={1.5} />
              <span style={{ fontSize: '0.95rem', color: '#333' }}>Chăm sóc khách hàng</span>
            </div>
            <ChevronRight size={20} color="#ccc" />
          </div>
          
          <div style={{...styles.listItem, borderBottom: 'none'}}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <MessageSquare size={22} color="#555" strokeWidth={1.5} />
              <span style={{ fontSize: '0.95rem', color: '#333' }}>FashionStore Blog</span>
            </div>
            <ChevronRight size={20} color="#ccc" />
          </div>
        </div>

      </div>
    </div>
  );
}

const styles = {
  actionItem: {
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', flex: 1, cursor: 'pointer'
  },
  actionLabel: {
    fontSize: '0.8rem', color: '#333', marginTop: '4px'
  },
  listItem: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
    padding: '1rem 0', borderBottom: '1px solid #f5f5f5', cursor: 'pointer'
  },
  utilityItem: {
    display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, cursor: 'pointer', padding: '0 4px'
  },
  iconBox: {
    width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '6px'
  },
  iconBoxRelative: {
    width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '6px', position: 'relative'
  },
  redDot: {
    position: 'absolute', top: '4px', right: '4px', width: '8px', height: '8px', background: 'var(--primary)', borderRadius: '50%'
  },
  utilityLabel: {
    fontSize: '0.8rem', color: '#333', marginBottom: '4px'
  },
  utilityBadgeOutline: {
    fontSize: '0.7rem', color: 'var(--primary)', border: '1px solid var(--primary)', borderRadius: '2px', padding: '2px 6px', marginTop: '2px'
  },
  utilitySubText: {
    fontSize: '0.7rem', color: 'var(--primary)', lineHeight: '1.2'
  }
};
