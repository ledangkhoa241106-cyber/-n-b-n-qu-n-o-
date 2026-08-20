import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';

export default function Contact() {
  const { addLead } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Tự động phân tích từ khoá (Lead Scoring)
    const hotKeywords = ['mua', 'báo giá', 'giá sỉ', 'đặt hàng', 'chiết khấu'];
    const warmKeywords = ['tư vấn', 'size', 'màu', 'chất liệu', 'ship'];
    
    const msgLower = message.toLowerCase();
    
    let score = 'Cold';
    
    if (hotKeywords.some(kw => msgLower.includes(kw))) {
      score = 'Hot';
    } else if (warmKeywords.some(kw => msgLower.includes(kw))) {
      score = 'Warm';
    }
    
    addLead(name, email, message, score);
    
    alert(`Cảm ơn bạn! Tin nhắn đã được gửi và hệ thống đã ghi nhận. (Phân tích: ${score} Lead)`);
    
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="container" style={{ padding: '4rem 1rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1 className="text-4xl font-extrabold text-gradient" style={{ textAlign: 'center', marginBottom: '2rem' }}>
        Liên Hệ Với Chúng Tôi
      </h1>
      
      <div style={{ background: 'var(--card)', padding: '2rem', borderRadius: '1rem', boxShadow: 'var(--shadow-md)', marginBottom: '2rem' }}>
        <p className="text-muted" style={{ lineHeight: '1.8', marginBottom: '1.5rem', textAlign: 'center' }}>
          Bạn có thắc mắc, yêu cầu hỗ trợ hoặc muốn hợp tác? Đừng ngần ngại liên hệ với FashionStore qua các thông tin bên dưới.
        </p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', justifyContent: 'center' }}>
            <h3 className="font-bold text-xl mb-2" style={{ color: 'var(--primary)' }}>Thông Tin Trực Tiếp</h3>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <span style={{ fontSize: '1.5rem' }}>📍</span>
              <span><strong>Địa chỉ:</strong> 123 Đường Thời Trang, Quận Trung Tâm, TP.HCM</span>
            </div>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <span style={{ fontSize: '1.5rem' }}>📞</span>
              <span><strong>Hotline:</strong> 0123 456 789</span>
            </div>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <span style={{ fontSize: '1.5rem' }}>✉️</span>
              <span><strong>Email:</strong> hotro@fashionstore.vn</span>
            </div>
          </div>

          <div style={{ background: '#f9fafb', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border)' }}>
            <h3 className="font-bold text-xl mb-4 text-center">Gửi Lời Nhắn</h3>
            <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
              <input 
                type="text" 
                placeholder="Họ và tên của bạn" 
                required 
                style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #e5e7eb', outline: 'none', fontFamily: 'inherit' }} 
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <input 
                type="email" 
                placeholder="Email liên hệ" 
                required 
                style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #e5e7eb', outline: 'none', fontFamily: 'inherit' }} 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <textarea 
                placeholder="Bạn cần hỗ trợ gì?" 
                rows="4" 
                required 
                style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #e5e7eb', outline: 'none', fontFamily: 'inherit', resize: 'vertical' }}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              ></textarea>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem', padding: '12px' }}>Gửi Tin Nhắn</button>
            </form>
          </div>
          
        </div>
      </div>
    </div>
  );
}
