import { MapPin, Phone, Mail } from 'lucide-react';

const FacebookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
  </svg>
);

const TwitterIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M4 4l16 16M4 20L20 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none"/>
    <path d="M2 3h6.5L21 20.5H14.5L2 3z"/>
    <path d="M14.5 3h4L9.5 20.5h-4L14.5 3z" fill="var(--secondary)"/>
  </svg>
);

export default function Footer() {
  return (
    <footer style={{ background: 'var(--secondary)', padding: '4rem 0 2rem', marginTop: 'auto' }}>
      <div className="container grid grid-cols-4 gap-8 md:grid-cols-2" style={{ marginBottom: '3rem' }}>

        {/* Brand */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h3 className="text-2xl font-extrabold" style={{ color: 'var(--primary)' }}>
            FASHION<span style={{ color: 'var(--accent)' }}>STORE</span>
          </h3>
          <p className="text-muted" style={{ lineHeight: '1.6' }}>
            Mang đến cho bạn những xu hướng thời trang mới nhất với chất lượng tuyệt vời và giá cả phải chăng.
          </p>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
            <a href="#" className="text-muted hover:text-primary"><FacebookIcon /></a>
            <a href="#" className="text-muted hover:text-primary"><InstagramIcon /></a>
            <a href="#" className="text-muted hover:text-primary"><TwitterIcon /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold mb-4 text-lg">Liên kết nhanh</h4>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <li><a href="/" className="text-muted hover:text-primary">Trang chủ</a></li>
            <li><a href="/products" className="text-muted hover:text-primary">Sản phẩm</a></li>
            <li><a href="/about" className="text-muted hover:text-primary">Giới thiệu</a></li>
            <li><a href="/blog" className="text-muted hover:text-primary">Tin tức & Blog</a></li>
          </ul>
        </div>

        {/* Policies */}
        <div>
          <h4 className="font-bold mb-4 text-lg">Chính sách</h4>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <li><a href="/policy/payment" className="text-muted hover:text-primary">Chính sách thanh toán</a></li>
            <li><a href="/policy/return" className="text-muted hover:text-primary">Chính sách đổi trả</a></li>
            <li><a href="/policy/warranty" className="text-muted hover:text-primary">Chính sách bảo hành</a></li>
            <li><a href="/policy/privacy" className="text-muted hover:text-primary">Bảo mật thông tin</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-bold mb-4 text-lg">Liên hệ</h4>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <li className="text-muted flex items-center gap-2"><MapPin size={16} /> 123 Đường ABC, TP.HCM</li>
            <li className="text-muted flex items-center gap-2"><Phone size={16} /> 0123 456 789</li>
            <li className="text-muted flex items-center gap-2"><Mail size={16} /> contact@fashionstore.vn</li>
          </ul>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="container flex items-center justify-between md:flex-col gap-4" style={{ borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
        <div className="text-muted">
          &copy; 2026 Fashion Store. All rights reserved.
        </div>

        {/* Payment Methods Placeholder */}
        <div style={{ display: 'flex', gap: '0.5rem', color: 'var(--muted)', fontSize: '0.875rem' }}>
          <span style={{ padding: '4px 8px', border: '1px solid var(--border)', borderRadius: '4px' }}>VISA</span>
          <span style={{ padding: '4px 8px', border: '1px solid var(--border)', borderRadius: '4px' }}>MasterCard</span>
          <span style={{ padding: '4px 8px', border: '1px solid var(--border)', borderRadius: '4px' }}>MoMo</span>
          <span style={{ padding: '4px 8px', border: '1px solid var(--border)', borderRadius: '4px' }}>COD</span>
        </div>
      </div>
    </footer>
  );
}
