import React from 'react';

export default function About() {
  return (
    <div className="container" style={{ padding: '4rem 1rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1 className="text-4xl font-extrabold text-gradient" style={{ textAlign: 'center', marginBottom: '2rem' }}>
        Về FashionStore
      </h1>
      
      <div style={{ background: 'var(--card)', padding: '2rem', borderRadius: '1rem', boxShadow: 'var(--shadow-md)', marginBottom: '2rem' }}>
        <h2 className="text-2xl font-bold" style={{ marginBottom: '1rem' }}>Mục Đích Thành Lập</h2>
        <p className="text-muted" style={{ lineHeight: '1.8', marginBottom: '1rem' }}>
          Được thành lập từ năm 2026, FashionStore bắt đầu với một niềm đam mê cháy bỏng: mang đến những sản phẩm thời trang, quần áo và giày dép chất lượng cao, bắt kịp xu hướng mới nhất nhưng với mức giá phải chăng nhất cho người tiêu dùng Việt Nam.
        </p>
        <p className="text-muted" style={{ lineHeight: '1.8' }}>
          Chúng tôi tin rằng thời trang không chỉ là những món đồ khoác lên người, mà còn là ngôn ngữ không lời thể hiện cá tính, sự tự tin và cái tôi độc đáo của mỗi cá nhân. Đó là lý do FashionStore không ngừng tìm kiếm và chọn lọc tỉ mỉ từng mẫu thiết kế.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div style={{ background: 'var(--card)', padding: '1.5rem', borderRadius: '1rem', textAlign: 'center', boxShadow: 'var(--shadow-sm)' }}>
          <h3 className="font-bold text-xl" style={{ marginBottom: '0.5rem', color: 'var(--primary)' }}>Tầm Nhìn</h3>
          <p className="text-muted text-sm" style={{ lineHeight: '1.6' }}>Trở thành thương hiệu bán lẻ thời trang hàng đầu dành cho giới trẻ tại Việt Nam.</p>
        </div>
        <div style={{ background: 'var(--card)', padding: '1.5rem', borderRadius: '1rem', textAlign: 'center', boxShadow: 'var(--shadow-sm)' }}>
          <h3 className="font-bold text-xl" style={{ marginBottom: '0.5rem', color: 'var(--primary)' }}>Sứ Mệnh</h3>
          <p className="text-muted text-sm" style={{ lineHeight: '1.6' }}>Mang đến sự tự tin và niềm vui cho mọi khách hàng thông qua những sản phẩm chất lượng.</p>
        </div>
        <div style={{ background: 'var(--card)', padding: '1.5rem', borderRadius: '1rem', textAlign: 'center', boxShadow: 'var(--shadow-sm)' }}>
          <h3 className="font-bold text-xl" style={{ marginBottom: '0.5rem', color: 'var(--primary)' }}>Cam Kết</h3>
          <p className="text-muted text-sm" style={{ lineHeight: '1.6' }}>Sản phẩm chất lượng, dịch vụ tận tâm và trải nghiệm mua sắm tuyệt vời nhất.</p>
        </div>
      </div>

      <div style={{ 
        background: 'linear-gradient(135deg, #FF6B6B, #4ECDC4)', 
        padding: '3rem 2rem', 
        borderRadius: '1.5rem', 
        color: 'white', 
        textAlign: 'center',
        boxShadow: '0 20px 40px -15px rgba(255,107,107,0.5)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <h2 className="text-3xl font-extrabold" style={{ marginBottom: '1rem', textShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>Sẵn sàng thay đổi phong cách?</h2>
        <p style={{ marginBottom: '2rem', fontSize: '1.1rem', opacity: 0.9, textShadow: '0 1px 2px rgba(0,0,0,0.1)' }}>Khám phá những bộ sưu tập mới nhất của chúng tôi ngay hôm nay.</p>
        <a href="/products" className="btn" style={{ 
          background: 'white', 
          color: '#FF6B6B', 
          fontWeight: '900', 
          padding: '1rem 2.5rem', 
          fontSize: '1.1rem',
          borderRadius: '999px',
          boxShadow: '0 10px 20px -10px rgba(0,0,0,0.3)',
          transition: 'all 0.3s ease',
          display: 'inline-block'
        }}
        onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 15px 25px -10px rgba(0,0,0,0.4)'; e.currentTarget.style.color = '#ff5252'; }}
        onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 10px 20px -10px rgba(0,0,0,0.3)'; e.currentTarget.style.color = '#FF6B6B'; }}
        >
          Mua Sắm Ngay
        </a>
      </div>
    </div>
  );
}
