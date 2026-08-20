import { Link } from 'react-router-dom';
import { products } from '../data';
import ProductCard from '../components/ProductCard';
import { Sparkles, Zap, ShieldCheck, Truck } from 'lucide-react';

export default function Home() {
  const featuredProducts = products.slice(0, 4);
  const newArrivals = products.slice(4, 8);

  return (
    <div>
      {/* Hero Section */}
      <section className="animate-fade-in-up" style={{ 
        background: 'url(https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=2000&q=80) center/cover no-repeat', 
        padding: '8rem 1rem',
        textAlign: 'center',
        color: 'white',
        position: 'relative',
        overflow: 'hidden',
        marginBottom: '4rem'
      }}>
        {/* Overlay */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.4)' }}></div>
        
        {/* Decorative elements */}
        <div style={{ position: 'absolute', top: '15%', left: '10%', opacity: 0.6 }} className="animate-float">
          <Sparkles size={48} color="#10b981" />
        </div>

        <div className="container relative z-10">
          <div className="animate-fade-in-up delay-100" style={{ 
            display: 'inline-block', 
            padding: '8px 24px', 
            background: 'var(--primary)', 
            borderRadius: '50px',
            marginBottom: '1.5rem',
            fontWeight: '600',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            fontSize: '0.85rem'
          }}>
            Bộ Sưu Tập Mùa Hè 2026
          </div>
          
          <h1 className="font-extrabold mb-6 animate-fade-in-up delay-200" style={{ fontSize: '4.5rem', textShadow: '0 4px 20px rgba(0,0,0,0.3)', lineHeight: '1.1' }}>
            Nâng Tầm Phong Cách<br />Của Riêng Bạn
          </h1>
          <p className="text-xl mb-10 max-w-2xl mx-auto animate-fade-in-up delay-300" style={{ maxWidth: '650px', margin: '0 auto 2.5rem', textShadow: '0 2px 10px rgba(0,0,0,0.2)' }}>
            Khám phá những thiết kế quần áo, giày dép dẫn đầu xu hướng, mang đậm tinh thần trẻ trung và thanh lịch.
          </p>
          <div className="flex justify-center gap-4 animate-fade-in-up delay-300">
            <Link to="/products" className="btn btn-primary" style={{ fontSize: '1.125rem', padding: '1rem 2.5rem' }}>
              Mua Sắm Ngay
            </Link>
            <Link to="/products" className="btn" style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', color: 'white', fontSize: '1.125rem', border: '1px solid rgba(255,255,255,0.4)', padding: '1rem 2.5rem' }}>
              Khám Phá
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mb-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-extrabold text-gradient">🔥 Sản Phẩm Nổi Bật</h2>
          <Link to="/products" style={{ color: 'var(--accent)', fontWeight: 'bold' }}>Xem tất cả</Link>
        </div>
        
        <div className="grid grid-cols-4 md:grid-cols-2 gap-6">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* New Arrivals Banner */}
      <section className="container mb-16 animate-fade-in-up">
        <div style={{
          background: 'linear-gradient(135deg, #064e3b 0%, #022c22 100%)', /* Dark Forest Green Gradient */
          borderRadius: 'var(--radius)',
          padding: '5rem 2rem',
          color: 'white',
          textAlign: 'center',
          boxShadow: 'var(--shadow-xl)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Decorative circles */}
          <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.2)', filter: 'blur(20px)' }}></div>
          <div style={{ position: 'absolute', bottom: '-50px', left: '-50px', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.2)', filter: 'blur(20px)' }}></div>
          
          <div className="relative z-10">
            <h2 className="text-4xl font-extrabold mb-4" style={{ color: 'white', letterSpacing: '1px' }}>Săn Deal Giờ Vàng!</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.9)', fontWeight: '400' }}>Giảm đến 50% cho các sản phẩm thời trang và giày dép mới nhất trong tuần này.</p>
            <Link to="/products" className="btn" style={{ background: 'var(--primary)', color: 'white', padding: '1rem 2.5rem', fontSize: '1.125rem', border: 'none', boxShadow: '0 4px 15px rgba(16, 185, 129, 0.4)' }}>
              Xem Bộ Sưu Tập
            </Link>
          </div>
        </div>
      </section>

      {/* New Products */}
      <section className="container mb-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-extrabold text-gradient" style={{ background: 'var(--gradient-3)', WebkitBackgroundClip: 'text' }}>✨ Hàng Mới Về</h2>
        </div>
        
        <div className="grid grid-cols-4 md:grid-cols-2 gap-6">
          {newArrivals.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
      
      {/* Features */}
      <section className="container py-8 mt-8 mb-16">
        <div className="grid grid-cols-3 md:grid-cols-1 gap-8 text-center">
          <Link to="/policy/delivery" className="card card-hover p-8" style={{ border: 'none', background: 'white', display: 'block', textDecoration: 'none', color: 'inherit' }}>
            <div style={{ width: 64, height: 64, margin: '0 auto 1rem', background: 'var(--gradient-1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
              <Truck size={32} />
            </div>
            <h3 className="font-bold text-xl mb-2">Giao Hàng Siêu Tốc</h3>
            <p className="text-muted">Nhận hàng trong 2H tại nội thành</p>
          </Link>
          <Link to="/policy/return" className="card card-hover p-8" style={{ border: 'none', background: 'white', display: 'block', textDecoration: 'none', color: 'inherit' }}>
            <div style={{ width: 64, height: 64, margin: '0 auto 1rem', background: 'var(--gradient-2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
              <Zap size={32} />
            </div>
            <h3 className="font-bold text-xl mb-2">Đổi Trả Dễ Dàng</h3>
            <p className="text-muted">Miễn phí đổi trả trong 30 ngày</p>
          </Link>
          <Link to="/policy/privacy" className="card card-hover p-8" style={{ border: 'none', background: 'white', display: 'block', textDecoration: 'none', color: 'inherit' }}>
            <div style={{ width: 64, height: 64, margin: '0 auto 1rem', background: 'var(--gradient-3)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
              <ShieldCheck size={32} />
            </div>
            <h3 className="font-bold text-xl mb-2">Bảo Mật Tuyệt Đối</h3>
            <p className="text-muted">Thanh toán an toàn 100%</p>
          </Link>
        </div>
      </section>
    </div>
  );
}
