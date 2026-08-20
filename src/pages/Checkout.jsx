import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Store, ChevronRight, FileText, Camera, ScanFace } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Checkout() {
  const { cart, placeOrder, user, updateCartItemVariant } = useStore();
  const navigate = useNavigate();
  
  const [shippingInfo, setShippingInfo] = useState({
    name: user?.name || '',
    phone: '',
    email: '',
    address: 'Bà Điểm, Hóc Môn, TP.HCM',
    faceImage: null
  });

  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // States for Variant Edit
  const [editingVariantIndex, setEditingVariantIndex] = useState(null);
  const [tempVariant, setTempVariant] = useState({ size: '', color: '' });

  const openVariantEdit = (index, item) => {
    setEditingVariantIndex(index);
    setTempVariant({ size: item.size, color: item.color });
  };

  const openCamera = async () => {
    setIsCameraOpen(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Lỗi camera: ", err);
      alert("Không thể truy cập camera. Vui lòng cấp quyền.");
      setIsCameraOpen(false);
    }
  };

  const captureFace = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      canvasRef.current.width = videoRef.current.videoWidth;
      canvasRef.current.height = videoRef.current.videoHeight;
      context.drawImage(videoRef.current, 0, 0, canvasRef.current.width, canvasRef.current.height);
      const imageUrl = canvasRef.current.toDataURL('image/jpeg');
      setShippingInfo({ ...shippingInfo, faceImage: imageUrl });
      
      const stream = videoRef.current.srcObject;
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      setIsCameraOpen(false);
    }
  };

  const retakePhoto = () => {
    setShippingInfo({ ...shippingInfo, faceImage: null });
    openCamera();
  };

  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('Tiền mặt');

  const [note, setNote] = useState('');

  const itemTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee = 16000;
  const discount = -13000;
  const otherFee = 3000;
  const totalAmount = itemTotal + shippingFee + discount + otherFee;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!shippingInfo.name || !shippingInfo.phone || !shippingInfo.email || !shippingInfo.address) {
      alert("Vui lòng nhập đầy đủ thông tin giao hàng (họ tên, sđt, email, địa chỉ).");
      return;
    }
    if (!shippingInfo.faceImage) {
      alert("Vui lòng quét khuôn mặt xác thực trước khi đặt hàng!");
      return;
    }
    setShowConfirmModal(true);
  };

  const confirmOrder = () => {
    const order = placeOrder({...shippingInfo, note, paymentMethod});
    if (order) {
      navigate('/orders');
    }
  };

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="container flex justify-center pb-24" style={{ backgroundColor: 'var(--background)', padding: 0 }}>
      <div className="w-full max-w-lg" style={{ backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
        
        <form onSubmit={handleSubmit}>
          
          {/* Address Section */}
          <div className="bg-white p-4 mb-3 mx-2 mt-2" style={{ borderRadius: '12px' }}>
            <div className="flex gap-2 items-start mb-3">
              <MapPin size={20} style={{ color: 'var(--accent)', marginTop: '2px' }} />
              <div className="font-semibold text-base">Thông tin nhận hàng</div>
            </div>
            
            <div className="flex flex-col gap-3">
              <input 
                type="text" placeholder="Họ và tên khách hàng"
                value={shippingInfo.name} onChange={e => setShippingInfo({...shippingInfo, name: e.target.value})}
                style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #e5e7eb', fontSize: '14px', outline: 'none' }}
              />
              <input 
                type="tel" placeholder="Số điện thoại"
                value={shippingInfo.phone} onChange={e => setShippingInfo({...shippingInfo, phone: e.target.value})}
                style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #e5e7eb', fontSize: '14px', outline: 'none' }}
              />
              <input 
                type="email" placeholder="Email (Gmail)"
                value={shippingInfo.email} onChange={e => setShippingInfo({...shippingInfo, email: e.target.value})}
                style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #e5e7eb', fontSize: '14px', outline: 'none' }}
              />
              <textarea 
                placeholder="Địa chỉ giao hàng" rows="2"
                value={shippingInfo.address} onChange={e => setShippingInfo({...shippingInfo, address: e.target.value})}
                style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #e5e7eb', fontSize: '14px', outline: 'none', resize: 'none' }}
              />
            </div>
            
            <div className="mt-4 pt-4 border-t flex items-center gap-2" style={{ color: '#10b981', fontWeight: '500', fontSize: '14px' }}>
              <span role="img" aria-label="truck">🚚</span> Giao hàng tiêu chuẩn - Dự kiến 2-3 ngày
            </div>
          </div>

          {/* Face Recognition */}
          <div className="bg-white p-4 mb-3 mx-2 mt-2 flex flex-col items-center" style={{ borderRadius: '12px' }}>
            <div className="flex gap-2 items-center w-full mb-3 text-left">
              <ScanFace size={20} style={{ color: '#8b5cf6' }} />
              <div className="font-semibold text-base">Xác thực khuôn mặt (Bắt buộc)</div>
            </div>
            
            {!shippingInfo.faceImage && !isCameraOpen && (
              <button type="button" onClick={openCamera} className="btn w-full" style={{ background: 'rgba(139, 92, 246, 0.1)', color: '#8b5cf6', border: '1px dashed #8b5cf6', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <Camera size={32} />
                <span>Chạm để Mở Camera quét khuôn mặt</span>
              </button>
            )}
            
            {isCameraOpen && (
              <div className="w-full flex flex-col items-center gap-3">
                <div style={{ position: 'relative', width: '100%', maxWidth: '250px', borderRadius: '50%', overflow: 'hidden', border: '4px solid #8b5cf6', aspectRatio: '1/1' }}>
                  <video ref={videoRef} autoPlay playsInline style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scaleX(-1)' }}></video>
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, border: '2px dashed rgba(255,255,255,0.5)', borderRadius: '50%', margin: '10px', animation: 'pulse-soft 2s infinite' }}></div>
                </div>
                <button type="button" onClick={captureFace} className="btn" style={{ background: '#8b5cf6', color: 'white', width: '100%', maxWidth: '250px', fontWeight: 'bold' }}>
                  Chụp Ảnh Xác Thực
                </button>
                <canvas ref={canvasRef} style={{ display: 'none' }}></canvas>
              </div>
            )}
            
            {shippingInfo.faceImage && (
              <div className="w-full flex flex-col items-center gap-3">
                <div style={{ position: 'relative', width: '120px', height: '120px', borderRadius: '50%', overflow: 'hidden', border: '4px solid #10b981' }}>
                  <img src={shippingInfo.faceImage} alt="Face ID" style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scaleX(-1)' }} />
                  <div style={{ position: 'absolute', bottom: 0, right: '0', background: 'white', borderRadius: '50%', width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 5px rgba(0,0,0,0.2)' }}>
                    <span role="img" aria-label="check" style={{fontSize:'16px'}}>✅</span>
                  </div>
                </div>
                <span style={{ color: '#10b981', fontWeight: 'bold' }}>Xác thực thành công!</span>
                <button type="button" onClick={retakePhoto} style={{ color: '#6b7280', fontSize: '13px', textDecoration: 'underline' }}>Chụp lại</button>
              </div>
            )}
          </div>

          {/* Order Items */}
          <div className="bg-white p-4 mb-3 mx-2" style={{ borderRadius: '12px' }}>
            <div className="flex justify-between items-center mb-4 pb-2 border-b">
              <div className="flex items-center gap-2 font-semibold">
                <Store size={18} />
                Fashion Store - Quần Áo
              </div>
              <button type="button" style={{ color: '#2563eb', fontSize: '14px', fontWeight: '500' }}>Thêm món</button>
            </div>
            
            <div className="flex flex-col gap-4">
              {cart.map((item, idx) => (
                <div key={idx} className="flex gap-3">
                  <img src={item.images[0]} alt={item.name} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }} />
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <div className="font-semibold text-sm">{item.name} ({item.color}, {item.size})</div>
                      <button type="button" onClick={() => openVariantEdit(idx, item)} style={{ color: '#2563eb', fontSize: '14px' }}>Sửa</button>
                    </div>
                    <div className="flex justify-between items-end mt-2">
                      <div className="font-bold text-sm" style={{ color: 'var(--accent)' }}>
                        {item.price.toLocaleString('vi-VN')}đ
                      </div>
                      <div className="text-sm font-semibold">x {item.quantity}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Method */}
          <div 
            className="bg-white p-4 mb-3 mx-2 flex justify-between items-center cursor-pointer" 
            style={{ borderRadius: '12px' }}
            onClick={() => setShowPaymentModal(true)}
          >
            <div className="font-semibold text-sm">Phương thức thanh toán</div>
            <div className="flex items-center gap-1 text-sm text-gray-700">
              {paymentMethod} <ChevronRight size={16} color="#999" />
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-white p-4 mb-3 mx-2" style={{ borderRadius: '12px' }}>
            <div className="flex justify-between items-center mb-4">
              <div className="font-semibold text-sm">Tổng thanh toán</div>
              <div className="font-bold text-lg" style={{ color: 'var(--accent)' }}>
                {totalAmount.toLocaleString('vi-VN')}đ
              </div>
            </div>
            
            <div className="flex flex-col gap-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Tổng giá món ({cart.length} món)</span>
                <span>{itemTotal.toLocaleString('vi-VN')}đ</span>
              </div>
              <div className="flex justify-between">
                <span>Phí giao hàng</span>
                <span>{shippingFee.toLocaleString('vi-VN')}đ</span>
              </div>
              <div className="flex justify-between">
                <span>Giảm phí vận chuyển</span>
                <span>{discount.toLocaleString('vi-VN')}đ</span>
              </div>
              <div className="flex justify-between">
                <span>Phí khác</span>
                <span>{otherFee.toLocaleString('vi-VN')}đ</span>
              </div>
            </div>
          </div>

          {/* Note Section */}
          <div className="bg-white p-4 mb-6 mx-2 flex items-center gap-2" style={{ borderRadius: '12px' }}>
            <FileText size={18} />
            <span className="font-semibold text-sm mr-auto">Ghi chú:</span>
            <input 
              type="text" 
              placeholder="Thêm ghi chú" 
              className="text-sm text-right outline-none bg-transparent"
              value={note}
              onChange={e => setNote(e.target.value)}
              style={{ width: '150px' }}
            />
          </div>

          {/* Sticky Bottom Bar */}
          <div 
            style={{ 
              position: 'fixed', bottom: 0, left: 0, right: 0, 
              backgroundColor: 'white', padding: '12px 16px',
              borderTop: '1px solid var(--border)',
              display: 'flex', justifyContent: 'center', zIndex: 50
            }}
          >
            <div className="w-full max-w-lg flex justify-between items-center">
              <div className="flex flex-col">
                <span className="text-xs text-muted">Tổng thanh toán</span>
                <span className="font-bold text-xl" style={{ color: 'var(--accent)' }}>
                  {totalAmount.toLocaleString('vi-VN')}đ
                </span>
              </div>
              <button 
                type="submit" 
                style={{ 
                  backgroundColor: '#f24e2d', 
                  color: 'white',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  padding: '12px 32px',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                Đặt đơn
              </button>
            </div>
          </div>

        </form>

        {/* Confirmation Modal */}
        {showConfirmModal && (
          <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 9999,
            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem'
          }}>
            <div style={{
              background: 'white', borderRadius: '16px', padding: '1.5rem', width: '100%', maxWidth: '420px',
              maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
            }}>
              <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                <h3 className="text-xl font-extrabold text-gray-900">Xác Nhận Đặt Hàng</h3>
                <p className="text-sm text-gray-500 mt-1">Vui lòng kiểm tra lại thông tin trước khi đặt</p>
              </div>
              
              <div className="mb-4 bg-gray-50 p-3 rounded-lg border border-gray-100">
                <h4 className="font-bold text-sm text-gray-700 mb-2 flex items-center gap-1"><MapPin size={16}/> Khách hàng</h4>
                <div className="text-sm">
                  <p><span className="text-gray-500">Họ tên:</span> <strong>{shippingInfo.name}</strong></p>
                  <p><span className="text-gray-500">SĐT:</span> <strong>{shippingInfo.phone}</strong></p>
                  <p><span className="text-gray-500">Email:</span> <strong>{shippingInfo.email}</strong></p>
                  <p><span className="text-gray-500">Địa chỉ:</span> <strong>{shippingInfo.address}</strong></p>
                </div>
              </div>

              {shippingInfo.faceImage && (
                <div className="mb-4 bg-gray-50 p-3 rounded-lg border border-gray-100 flex items-center gap-3">
                  <img src={shippingInfo.faceImage} alt="Khách hàng" style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #10b981', transform: 'scaleX(-1)' }} />
                  <div>
                    <h4 className="font-bold text-sm text-gray-700">Đã xác thực khuôn mặt</h4>
                    <p className="text-xs text-gray-500">Khuôn mặt đã được lưu để bảo mật.</p>
                  </div>
                </div>
              )}

              <div className="mb-5">
                <h4 className="font-bold text-sm text-gray-700 mb-2 flex items-center gap-1"><Store size={16}/> Sản phẩm đã chọn</h4>
                <div className="flex flex-col gap-3">
                  {cart.map((item, idx) => (
                    <div key={idx} className="flex gap-3 items-center border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                      <img src={item.images[0]} alt={item.name} style={{ width: '45px', height: '45px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #eee' }} />
                      <div className="flex-1">
                        <p className="font-bold text-sm leading-tight text-gray-800" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{item.name}</p>
                        <p className="text-xs text-gray-500 mt-1 font-medium">Size: <span className="text-gray-700">{item.size}</span> | SL: <span className="text-gray-700">{item.quantity}</span></p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-gray-100 mb-5">
                <span className="font-bold text-gray-700">Tổng cộng:</span>
                <span className="font-extrabold text-xl" style={{ color: 'var(--accent)' }}>{totalAmount.toLocaleString('vi-VN')}đ</span>
              </div>

              <div className="flex gap-3">
                <button 
                  type="button" 
                  onClick={() => setShowConfirmModal(false)}
                  style={{ flex: 1, padding: '0.8rem', borderRadius: '999px', border: '2px solid #e5e7eb', fontWeight: 'bold', color: '#4b5563', transition: 'all 0.2s' }}
                  onMouseOver={e => e.currentTarget.style.backgroundColor = '#f9fafb'}
                  onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  Sửa thông tin
                </button>
                <button 
                  type="button" 
                  onClick={confirmOrder}
                  style={{ flex: 1, padding: '0.8rem', borderRadius: '999px', background: 'var(--accent)', color: 'white', fontWeight: 'bold', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                >
                  Xác Nhận Đặt
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Variant Edit Modal */}
        {editingVariantIndex !== null && (
          <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 9999,
            display: 'flex', alignItems: 'flex-end', justifyContent: 'center'
          }}>
            <div style={{
              background: 'white', borderTopLeftRadius: '16px', borderTopRightRadius: '16px', 
              padding: '1.5rem', width: '100%', maxWidth: '420px',
              boxShadow: '0 -4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-900">Chọn phân loại hàng</h3>
                <button type="button" onClick={() => setEditingVariantIndex(null)} className="text-gray-500 font-bold text-2xl">&times;</button>
              </div>
              
              {/* Color selection */}
              <div className="mb-4">
                <div className="font-semibold mb-2">Màu sắc</div>
                <div className="flex gap-2 flex-wrap">
                  {cart[editingVariantIndex].colors?.map(c => (
                    <button 
                      type="button"
                      key={c}
                      onClick={() => setTempVariant({...tempVariant, color: c})}
                      style={{ padding: '6px 12px', border: tempVariant.color === c ? '1px solid var(--accent)' : '1px solid #e5e7eb', backgroundColor: tempVariant.color === c ? '#ecfdf5' : 'white', color: tempVariant.color === c ? 'var(--accent)' : '#4b5563', borderRadius: '4px', fontSize: '14px', fontWeight: tempVariant.color === c ? '600' : '400' }}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Size selection */}
              <div className="mb-6">
                <div className="font-semibold mb-2">Kích cỡ</div>
                <div className="flex gap-2 flex-wrap">
                  {cart[editingVariantIndex].sizes?.map(s => (
                    <button 
                      type="button"
                      key={s}
                      onClick={() => setTempVariant({...tempVariant, size: s})}
                      style={{ padding: '6px 12px', border: tempVariant.size === s ? '1px solid var(--accent)' : '1px solid #e5e7eb', backgroundColor: tempVariant.size === s ? '#ecfdf5' : 'white', color: tempVariant.size === s ? 'var(--accent)' : '#4b5563', borderRadius: '4px', fontSize: '14px', fontWeight: tempVariant.size === s ? '600' : '400' }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              
              <button 
                type="button"
                className="btn btn-primary w-full"
                onClick={() => {
                  updateCartItemVariant(editingVariantIndex, tempVariant.size, tempVariant.color);
                  setEditingVariantIndex(null);
                }}
              >
                Xác nhận
              </button>
            </div>
          </div>
        )}

        {/* Payment Method Modal */}
        {showPaymentModal && (
          <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 9999,
            display: 'flex', alignItems: 'flex-end', justifyContent: 'center'
          }}>
            <div style={{
              background: 'white', borderTopLeftRadius: '16px', borderTopRightRadius: '16px', 
              padding: '1.5rem', width: '100%', maxWidth: '420px',
              boxShadow: '0 -4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-900">Phương thức thanh toán</h3>
                <button type="button" onClick={() => setShowPaymentModal(false)} className="text-gray-500 font-bold text-2xl">&times;</button>
              </div>
              
              <div className="flex flex-col gap-3 pb-4">
                <label className="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50" style={{ borderColor: paymentMethod === 'Tiền mặt' ? 'var(--accent)' : '#e5e7eb' }}>
                  <input 
                    type="radio" 
                    name="paymentMethod" 
                    value="Tiền mặt" 
                    checked={paymentMethod === 'Tiền mặt'}
                    onChange={(e) => {
                      setPaymentMethod(e.target.value);
                      setTimeout(() => setShowPaymentModal(false), 150);
                    }}
                    style={{ width: '20px', height: '20px', accentColor: 'var(--accent)' }}
                  />
                  <div className="flex flex-col">
                    <span className="font-bold text-gray-800">Tiền mặt khi nhận hàng (COD)</span>
                    <span className="text-xs text-gray-500">Thanh toán bằng tiền mặt khi giao hàng</span>
                  </div>
                </label>
                <label className="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50" style={{ borderColor: paymentMethod === 'Chuyển khoản' ? 'var(--accent)' : '#e5e7eb' }}>
                  <input 
                    type="radio" 
                    name="paymentMethod" 
                    value="Chuyển khoản" 
                    checked={paymentMethod === 'Chuyển khoản'}
                    onChange={(e) => {
                      setPaymentMethod(e.target.value);
                      setTimeout(() => setShowPaymentModal(false), 150);
                    }}
                    style={{ width: '20px', height: '20px', accentColor: 'var(--accent)' }}
                  />
                  <div className="flex flex-col">
                    <span className="font-bold text-gray-800">Chuyển khoản ngân hàng</span>
                    <span className="text-xs text-gray-500">Chuyển tiền qua tài khoản ngân hàng</span>
                  </div>
                </label>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
