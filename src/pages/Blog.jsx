import React from 'react';

export default function Blog() {
  const dummyPosts = [
    {
      id: 1,
      title: "Xu Hướng Thời Trang Mùa Hè 2026",
      excerpt: "Khám phá những gam màu rực rỡ và họa tiết nhiệt đới sẽ làm chủ đạo trong mùa hè năm nay. Đừng bỏ lỡ!",
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80",
      date: "20 Tháng 8, 2026",
      tag: "Xu hướng"
    },
    {
      id: 2,
      title: "Bí Quyết Phối Đồ Với Quần Jeans",
      excerpt: "Quần jeans là item không thể thiếu. Học cách mix&match để luôn trông sành điệu trong mọi hoàn cảnh.",
      image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80",
      date: "15 Tháng 8, 2026",
      tag: "Mẹo vặt"
    },
    {
      id: 3,
      title: "Cách Chăm Sóc Giày Thể Thao Luôn Mới",
      excerpt: "Bạn đã biết cách giặt và bảo quản giày thể thao đúng cách để chúng luôn bền đẹp như mới chưa?",
      image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=600&q=80",
      date: "10 Tháng 8, 2026",
      tag: "Chăm sóc"
    }
  ];

  return (
    <div style={{ paddingBottom: '4rem' }}>
      {/* Hero Section */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(255, 107, 107, 0.9), rgba(78, 205, 196, 0.9)), url("https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1200&q=80") center/cover',
        padding: '6rem 1rem',
        textAlign: 'center',
        color: 'white',
        marginBottom: '3rem',
        borderRadius: '0 0 2rem 2rem',
        boxShadow: '0 10px 30px -10px rgba(0,0,0,0.3)'
      }}>
        <h1 className="text-5xl font-extrabold" style={{ marginBottom: '1rem', textShadow: '0 4px 6px rgba(0,0,0,0.2)' }}>
          FashionStore Blog
        </h1>
        <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto', opacity: 0.9, textShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>
          Nơi cập nhật những xu hướng thời trang mới nhất, mẹo phối đồ cực chất và các ưu đãi đặc quyền dành riêng cho bạn.
        </p>
      </div>

      <div className="container" style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 1rem' }}>
        <h2 className="text-3xl font-bold" style={{ marginBottom: '2rem', textAlign: 'center' }}>
          Bài Viết Mới Nhất
        </h2>

        {/* Blog Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {dummyPosts.map(post => (
            <div key={post.id} style={{
              background: 'var(--card)',
              borderRadius: '1rem',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-md)',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column'
            }}
            onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; }}
            onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
            >
              <div style={{ height: '200px', overflow: 'hidden', position: 'relative' }}>
                <img src={post.image} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} 
                     onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                     onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                />
                <span style={{
                  position: 'absolute', top: '1rem', right: '1rem',
                  background: 'var(--primary)', color: 'white',
                  padding: '0.25rem 0.75rem', borderRadius: '999px',
                  fontSize: '0.8rem', fontWeight: 'bold',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                }}>
                  {post.tag}
                </span>
              </div>
              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>{post.date}</p>
                <h3 className="font-bold text-xl" style={{ marginBottom: '1rem', lineHeight: '1.4' }}>{post.title}</h3>
                <p className="text-muted" style={{ lineHeight: '1.6', marginBottom: '1.5rem', flex: 1 }}>
                  {post.excerpt}
                </p>
                <button className="text-primary font-bold" style={{ textAlign: 'left', background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  Đọc tiếp <span style={{ transition: 'transform 0.2s ease' }}>→</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter Section */}
        <div style={{
          marginTop: '4rem',
          background: 'var(--card)',
          padding: '3rem 2rem',
          borderRadius: '1.5rem',
          boxShadow: 'var(--shadow-md)',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <h2 className="text-2xl font-bold" style={{ marginBottom: '1rem' }}>Đăng Ký Nhận Bản Tin</h2>
          <p className="text-muted" style={{ marginBottom: '2rem', maxWidth: '500px', margin: '0 auto 2rem auto' }}>
            Đừng bỏ lỡ những tin tức thời trang và mã giảm giá độc quyền. Nhập email của bạn để nhận thông báo mới nhất!
          </p>
          <form style={{ display: 'flex', gap: '0.5rem', maxWidth: '400px', margin: '0 auto' }} onSubmit={(e) => { e.preventDefault(); alert('Cảm ơn bạn đã đăng ký!'); }}>
            <input type="email" placeholder="Email của bạn..." required style={{
              flex: 1, padding: '0.75rem 1rem', borderRadius: '999px',
              border: '1px solid var(--border)', background: 'var(--background)',
              color: 'var(--foreground)', outline: 'none'
            }} />
            <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem 1.5rem', borderRadius: '999px', fontWeight: 'bold' }}>
              Đăng Ký
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
