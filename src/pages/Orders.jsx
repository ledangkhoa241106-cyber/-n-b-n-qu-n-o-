import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { ChevronLeft, HelpCircle, Receipt, Star, X, CreditCard, Truck, Package } from 'lucide-react';

export default function Orders() {
  const { orders, user, updateOrderStatus, addReview } = useStore();
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleStepClick = (step, order) => {
    switch(step) {
      case 1:
        alert(`Đơn hàng đã được đặt thành công vào lúc:\n${new Date(order.date).toLocaleString('vi-VN')}`);
        break;
      case 2:
        alert(`Thanh toán đã được xác nhận.\nPhương thức: Thanh toán khi nhận hàng (COD).`);
        break;
      case 3:
        alert(`Đơn hàng đã được giao cho đơn vị vận chuyển J&T Express.`);
        break;
      case 4:
        if (order.status === 'delivered') {
          alert('Giao hàng thành công! Kiện hàng đã đến tay bạn.');
        } else {
          alert(`Đơn hàng đang trên đường giao đến bạn.\nTài xế: Nguyễn Thanh Tú - 0966400535`);
        }
        break;
      case 5:
        if (order.status === 'delivered') {
          setSelectedOrder(order);
          setShowReviewModal(true);
        } else {
          alert('Vui lòng đợi nhận hàng thành công trước khi đánh giá nhé!');
        }
        break;
      default:
        break;
    }
  };


  const userOrders = orders.filter(o => o.customer.username === user.username);

  if (userOrders.length === 0) {
    return (
      <div className="container py-16 text-center">
        <Receipt size={48} className="mx-auto mb-4 text-muted" />
        <h2 className="text-xl font-bold mb-2">Bạn chưa có đơn hàng nào</h2>
        <Link to="/products" className="btn btn-primary mt-4">Bắt đầu mua sắm</Link>
      </div>
    );
  }

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (selectedOrder) {
      // Đổi trạng thái đơn hàng
      updateOrderStatus(selectedOrder.id, 'delivered');
      
      // Thêm đánh giá cho từng sản phẩm trong đơn
      selectedOrder.items.forEach(item => {
        addReview(item.id, rating, comment, user.name || user.username);
      });
      
      setShowReviewModal(false);
      setSelectedOrder(null);
      setRating(5);
      setComment('');
      alert('Cảm ơn bạn đã đánh giá sản phẩm!');
    }
  };

  return (
    <div className="container flex justify-center pb-8" style={{ backgroundColor: 'var(--background)', padding: 0 }}>
      <div className="w-full max-w-lg" style={{ backgroundColor: '#f5f5f5', minHeight: '100vh', position: 'relative' }}>
        
        {/* Header (App like) */}
        <div className="bg-white sticky top-0 z-10 flex items-center justify-between p-4 mb-3 border-b">
          <Link to="/profile" style={{ color: 'var(--accent)' }}>
            <ChevronLeft size={28} />
          </Link>
          <div className="font-semibold text-lg">Chi tiết đơn hàng</div>
          <HelpCircle size={24} style={{ color: 'var(--accent)' }} />
        </div>

        {userOrders.map((order) => {
          const itemTotal = order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
          const shippingFee = 16000;
          const discount = -13000;
          const otherFee = 3000;
          
          let statusLabel = 'Đã đặt đơn';
          if (order.status === 'shipping') statusLabel = 'Đang giao hàng';
          if (order.status === 'delivered') statusLabel = 'Đã giao hàng';
          
          return (
            <div key={order.id} className="mb-6">
              
              {/* Status Section */}
              <div className="bg-white p-4 mx-2 mb-3" style={{ borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                {/* Header of Tracking Frame */}
                <div className="flex justify-between items-start pb-4 border-b mb-6">
                  <div>
                    <h3 className="font-bold text-lg mb-1" style={{ color: 'var(--foreground)' }}>Theo dõi đơn hàng</h3>
                    <div className="text-sm" style={{ color: '#10b981', fontWeight: '500' }}>
                      {order.status === 'delivered' ? 'Đã giao thành công' : 'Đơn hàng đang được giao đến bạn'}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      Dự kiến giao hàng: <strong>{new Date(new Date(order.date).getTime() + 2 * 60 * 60 * 1000).toLocaleTimeString('vi-VN', {hour: '2-digit', minute:'2-digit'})} Hôm nay</strong>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-gray-500 text-xs block mb-1">Mã vận đơn</span>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm">{order.id.toUpperCase()}</span>
                      <button style={{ color: '#10b981', fontWeight: 'bold', fontSize: '10px', padding: '2px 6px', backgroundColor: '#ecfdf5', borderRadius: '4px' }}>SAO CHÉP</button>
                    </div>
                  </div>
                </div>

                {/* Horizontal Progress Bar (Shopee Style) */}
                <div className="flex items-start justify-between relative mb-2 mt-6 px-1">
                  {/* Progress Line */}
                  <div style={{ position: 'absolute', top: '17px', left: '10%', right: '10%', height: '2px', backgroundColor: '#e5e7eb', zIndex: 1 }}></div>
                  <div style={{ position: 'absolute', top: '17px', left: '10%', right: order.status === 'delivered' ? '10%' : '30%', height: '2px', backgroundColor: '#26aa99', zIndex: 2, transition: 'right 0.5s ease' }}></div>
                  
                  {/* Step 1: Đơn Hàng Đã Đặt */}
                  <div className="flex flex-col items-center z-10 bg-white cursor-pointer hover:opacity-80 transition-opacity" style={{ width: '20%' }} onClick={() => handleStepClick(1, order)}>
                    <div style={{ width: 36, height: 36, borderRadius: '50%', backgroundColor: 'white', color: '#26aa99', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #26aa99' }}>
                      <Receipt size={20} strokeWidth={1.5} />
                    </div>
                    <span className="text-[10px] text-center mt-2 text-gray-700">Đơn Hàng<br/>Đã Đặt</span>
                  </div>
                  
                  {/* Step 2: Xác Nhận Thanh Toán */}
                  <div className="flex flex-col items-center z-10 bg-white cursor-pointer hover:opacity-80 transition-opacity" style={{ width: '20%' }} onClick={() => handleStepClick(2, order)}>
                    <div style={{ width: 36, height: 36, borderRadius: '50%', backgroundColor: 'white', color: '#26aa99', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #26aa99' }}>
                      <CreditCard size={20} strokeWidth={1.5} />
                    </div>
                    <span className="text-[10px] text-center mt-2 text-gray-700">Đã Xác Nhận<br/>Thanh Toán</span>
                  </div>
                  
                  {/* Step 3: Đã Giao Cho ĐVVC */}
                  <div className="flex flex-col items-center z-10 bg-white cursor-pointer hover:opacity-80 transition-opacity" style={{ width: '20%' }} onClick={() => handleStepClick(3, order)}>
                    <div style={{ width: 36, height: 36, borderRadius: '50%', backgroundColor: 'white', color: '#26aa99', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #26aa99' }}>
                      <Truck size={20} strokeWidth={1.5} />
                    </div>
                    <span className="text-[10px] text-center mt-2 text-gray-700">Đã Giao Cho<br/>ĐVVC</span>
                  </div>
                  
                  {/* Step 4: Chờ Giao Hàng */}
                  <div className="flex flex-col items-center z-10 bg-white cursor-pointer hover:opacity-80 transition-opacity" style={{ width: '20%' }} onClick={() => handleStepClick(4, order)}>
                    <div style={{ width: 36, height: 36, borderRadius: '50%', backgroundColor: order.status === 'delivered' ? 'white' : '#26aa99', color: order.status === 'delivered' ? '#26aa99' : 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', border: order.status === 'delivered' ? '2px solid #26aa99' : 'none', boxShadow: order.status === 'delivered' ? 'none' : '0 2px 5px rgba(38,170,153,0.4)' }}>
                      <Package size={20} strokeWidth={1.5} />
                    </div>
                    <span className="text-[10px] text-center mt-2" style={{ color: order.status === 'delivered' ? '#374151' : '#26aa99', fontWeight: order.status === 'delivered' ? 'normal' : '600' }}>Chờ Giao<br/>Hàng</span>
                  </div>
                  
                  {/* Step 5: Đánh Giá */}
                  <div className="flex flex-col items-center z-10 bg-white cursor-pointer hover:opacity-80 transition-opacity" style={{ width: '20%' }} onClick={() => handleStepClick(5, order)}>
                    <div style={{ width: 36, height: 36, borderRadius: '50%', backgroundColor: order.status === 'delivered' ? '#26aa99' : 'white', color: order.status === 'delivered' ? 'white' : '#d1d5db', display: 'flex', alignItems: 'center', justifyContent: 'center', border: order.status === 'delivered' ? 'none' : '2px solid #e5e7eb', boxShadow: order.status === 'delivered' ? '0 2px 5px rgba(38,170,153,0.4)' : 'none' }}>
                      <Star size={20} strokeWidth={1.5} />
                    </div>
                    <span className="text-[10px] text-center mt-2" style={{ color: order.status === 'delivered' ? '#26aa99' : '#9ca3af', fontWeight: order.status === 'delivered' ? '600' : 'normal' }}>Đánh Giá</span>
                  </div>
                </div>
              </div>

              {/* Action Section (Đã Nhận Hàng) */}
              {order.status === 'shipping' && (
                <div className="bg-white p-4 mx-2 mb-3" style={{ borderRadius: '12px' }}>
                  <button 
                    className="btn btn-primary animate-pulse-soft" 
                    style={{ width: '100%', padding: '12px', fontSize: '1.1rem', display: 'flex', gap: '8px', justifyContent: 'center' }}
                    onClick={() => { setSelectedOrder(order); setShowReviewModal(true); }}
                  >
                    ✔️ Đã Nhận Được Hàng
                  </button>
                </div>
              )}


              {/* Order Summary */}
              <div className="bg-white p-4 mx-2 mb-3" style={{ borderRadius: '12px' }}>
                <div className="font-bold mb-4 text-sm">Tóm tắt đơn hàng</div>
                
                <div className="flex flex-col gap-4 mb-4 pb-4 border-b">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex gap-3 items-center">
                      <img src={item.images[0]} alt={item.name} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                      <div className="flex-1">
                        <div className="text-sm font-semibold">{item.quantity} x {item.name} ({item.color}, {item.size})</div>
                      </div>
                      <div className="font-semibold text-sm text-right">
                        {(item.price * item.quantity).toLocaleString('vi-VN')}đ
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-2 text-sm text-gray-600 mb-4 border-b pb-4">
                  <div className="flex justify-between font-semibold text-black">
                    <span>Giá món ({order.items.length} món)</span>
                    <span>{itemTotal.toLocaleString('vi-VN')}đ</span>
                  </div>
                  <div className="flex justify-between mt-2">
                    <span>Phí giao hàng (2.6 km)</span>
                    <span>{shippingFee.toLocaleString('vi-VN')}đ</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Giảm phí vận chuyển</span>
                    <span>{discount.toLocaleString('vi-VN')}đ</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Phí áp dụng</span>
                    <span>{otherFee.toLocaleString('vi-VN')}đ</span>
                  </div>
                </div>

                <div className="flex justify-end items-center">
                  <div className="font-bold text-xl" style={{ color: 'var(--foreground)' }}>
                    {order.total.toLocaleString('vi-VN')}đ
                  </div>
                </div>
              </div>

              {/* Order Info */}
              <div className="bg-white p-4 mx-2 mb-8" style={{ borderRadius: '12px' }}>
                <div className="font-bold mb-4 text-sm">Thông tin đơn hàng</div>
                <div className="flex flex-col gap-3 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Ghi chú</span>
                    <span>{order.note || 'Không có'}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Mã đơn hàng</span>
                    <div className="flex items-center gap-2">
                      <span>{order.id}</span>
                      <button style={{ color: 'var(--accent)', fontWeight: '500', fontSize: '12px' }}>Sao chép</button>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <span>Thời gian đặt hàng</span>
                    <span>{new Date(order.date).toLocaleString('vi-VN')}</span>
                  </div>
                </div>
              </div>
              
            </div>
          );
        })}
      </div>

      {/* Review Modal */}
      {showReviewModal && selectedOrder && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 100,
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <div className="bg-white" style={{ width: '90%', maxWidth: '400px', padding: '1.5rem', borderRadius: '12px', position: 'relative' }}>
            <button 
              onClick={() => setShowReviewModal(false)}
              style={{ position: 'absolute', top: '10px', right: '10px', color: '#9ca3af' }}
            >
              <X size={24} />
            </button>
            <h2 className="text-xl font-bold mb-4 text-center">Đánh Giá Sản Phẩm</h2>
            <div className="text-sm text-gray-600 mb-4 text-center">
              Vui lòng để lại đánh giá của bạn về các sản phẩm trong đơn hàng này.
            </div>
            
            <form onSubmit={handleSubmitReview}>
              <div className="flex justify-center gap-2 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button 
                    key={star} 
                    type="button"
                    onClick={() => setRating(star)}
                  >
                    <Star 
                      size={32} 
                      fill={star <= rating ? '#fbbf24' : 'none'} 
                      color={star <= rating ? '#fbbf24' : '#d1d5db'} 
                    />
                  </button>
                ))}
              </div>
              <textarea 
                className="input mb-4" 
                rows="4" 
                placeholder="Chia sẻ cảm nhận của bạn về sản phẩm..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
                style={{ resize: 'vertical' }}
              ></textarea>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px' }}>
                Gửi Đánh Giá
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
