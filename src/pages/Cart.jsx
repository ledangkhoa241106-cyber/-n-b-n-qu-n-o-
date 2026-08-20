import { Link, useNavigate } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Cart() {
  const { cart, removeFromCart, updateCartQuantity } = useStore();
  const navigate = useNavigate();

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="container py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Giỏ hàng của bạn đang trống</h2>
        <p className="text-muted mb-8">Hãy chọn thêm những sản phẩm yêu thích nhé!</p>
        <Link to="/products" className="btn btn-primary">Tiếp tục mua sắm</Link>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <h1 className="text-2xl font-bold mb-8">Giỏ Hàng</h1>
      <div className="flex md:flex-col gap-8">
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {cart.map((item, index) => (
            <div key={index} className="card flex md:flex-col p-4 gap-4 items-center md:items-start">
              <img 
                src={item.images[0]} 
                alt={item.name} 
                style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: 'var(--radius)' }}
              />
              <div style={{ flex: 1 }}>
                <h3 className="font-bold mb-1">{item.name}</h3>
                <p className="text-muted mb-2">Màu: {item.color} - Size: {item.size}</p>
                <div className="font-bold text-lg" style={{ color: 'var(--accent)' }}>
                  {item.price.toLocaleString('vi-VN')} đ
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center border rounded">
                  <button 
                    className="p-2"
                    onClick={() => updateCartQuantity(index, -1)}
                    disabled={item.quantity <= 1}
                  >-</button>
                  <span className="font-bold px-4">{item.quantity}</span>
                  <button 
                    className="p-2"
                    onClick={() => updateCartQuantity(index, 1)}
                  >+</button>
                </div>
                <button 
                  style={{ color: 'var(--accent)' }}
                  onClick={() => removeFromCart(index)}
                  title="Xóa"
                >
                  <Trash2 size={24} />
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div style={{ width: '350px', flexShrink: 0 }}>
          <div className="card p-6 position-sticky top-20">
            <h2 className="text-xl font-bold mb-6">Tóm Tắt Đơn Hàng</h2>
            <div className="flex justify-between mb-4">
              <span className="text-muted">Tổng phụ</span>
              <span className="font-bold">{totalAmount.toLocaleString('vi-VN')} đ</span>
            </div>
            <div className="flex justify-between mb-6 pb-6 border-b">
              <span className="text-muted">Giao hàng</span>
              <span className="font-bold">Miễn phí</span>
            </div>
            <div className="flex justify-between mb-8">
              <span className="font-bold text-lg">Tổng cộng</span>
              <span className="font-bold text-xl" style={{ color: 'var(--accent)' }}>
                {totalAmount.toLocaleString('vi-VN')} đ
              </span>
            </div>
            <button 
              className="btn btn-primary w-full" 
              onClick={() => navigate('/checkout')}
            >
              Tiến Hành Thanh Toán
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
