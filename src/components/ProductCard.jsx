import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Check, Heart, ShoppingCart, Star } from 'lucide-react';

export default function ProductCard({ product }) {
  const { addToCart } = useStore();
  const [isAdding, setIsAdding] = useState(false);
  const [isWishlist, setIsWishlist] = useState(false);
  
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');

  // A small badge randomly assigned for demo
  const isNew = product.id % 3 === 0;
  const isHot = product.id % 4 === 0;
  
  // Rating and sold count demo
  const rating = (4.0 + (product.id % 10) / 10).toFixed(1);
  const sold = 100 + product.id * 50;

  const handleAddToCart = (e) => {
    e.preventDefault(); // Prevent navigating to product detail
    
    if (!selectedSize || !selectedColor) {
      alert('Vui lòng chọn Kích cỡ và Màu sắc trước khi thêm vào giỏ hàng!');
      return;
    }

    setIsAdding(true);
    addToCart(product, selectedSize, selectedColor, 1);
    
    setTimeout(() => {
      setIsAdding(false);
    }, 1000);
  };

  const toggleWishlist = (e) => {
    e.preventDefault();
    setIsWishlist(!isWishlist);
  };

  return (
    <Link to={`/product/${product.id}`} className="product-card" style={{ display: 'flex', flexDirection: 'column', height: '100%', position: 'relative' }}>
      
      {/* Badges */}
      <div style={{ position: 'absolute', top: 12, left: 12, zIndex: 10, display: 'flex', gap: '0.5rem', flexDirection: 'column' }}>
        {isNew && (
          <span style={{ background: 'var(--gradient-2)', color: 'white', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold', boxShadow: 'var(--shadow-sm)' }}>
            NEW
          </span>
        )}
        {isHot && (
          <span style={{ background: 'var(--gradient-1)', color: 'white', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold', boxShadow: 'var(--shadow-sm)' }}>
            HOT 🔥
          </span>
        )}
      </div>

      {/* Wishlist Button */}
      <button 
        onClick={toggleWishlist}
        style={{
          position: 'absolute', top: 12, right: 12, zIndex: 10,
          background: 'rgba(255, 255, 255, 0.8)', padding: '6px', borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: 'var(--shadow-sm)', color: isWishlist ? 'var(--accent)' : 'var(--muted)'
        }}
      >
        <Heart size={20} fill={isWishlist ? 'var(--accent)' : 'none'} />
      </button>

      <div className="product-img-wrapper" style={{ position: 'relative', paddingTop: '100%', borderRadius: 'var(--radius) var(--radius) 0 0', backgroundColor: 'var(--secondary-hover)' }}>
        <img 
          src={product.images[0]} 
          alt={product.name}
          style={{
            position: 'absolute',
            top: 0, left: 0, width: '100%', height: '100%',
            objectFit: 'cover'
          }}
        />
        {/* Hover overlay quick add button */}
        <div style={{ position: 'absolute', bottom: '10px', left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: 0, transition: 'opacity 0.3s ease' }} className="quick-add">
           {/* Add custom CSS to show on hover if possible, but for simplicity we rely on index.css or inline JS */}
        </div>
      </div>
      
      <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div className="text-muted" style={{ fontSize: '0.875rem', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: '600' }}>
          {product.category}
        </div>
        
        <h3 className="font-bold mb-1" style={{ fontSize: '1.1rem', lineHeight: '1.4', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {product.name}
        </h3>
        
        {/* Rating and Sold */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontSize: '0.875rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '2px', color: '#fbbf24' }}>
            <Star size={14} fill="#fbbf24" />
            <span style={{ fontWeight: 'bold' }}>{rating}</span>
          </div>
          <span style={{ color: 'var(--muted)' }}>|</span>
          <span style={{ color: 'var(--muted)' }}>Đã bán {sold > 1000 ? (sold/1000).toFixed(1) + 'k' : sold}</span>
        </div>

        {/* Quick Options Selection */}
        <div style={{ marginTop: '8px', marginBottom: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {/* Colors */}
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {product.colors.map(color => (
              <button
                key={color}
                onClick={(e) => { e.preventDefault(); setSelectedColor(color); }}
                style={{
                  fontSize: '0.7rem', padding: '2px 6px', borderRadius: '4px',
                  border: selectedColor === color ? '1px solid var(--primary)' : '1px solid #e5e7eb',
                  backgroundColor: selectedColor === color ? 'var(--primary)' : 'white',
                  color: selectedColor === color ? 'white' : '#6b7280',
                  cursor: 'pointer'
                }}
              >
                {color}
              </button>
            ))}
          </div>
          {/* Sizes */}
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {product.sizes.map(size => (
              <button
                key={size}
                onClick={(e) => { e.preventDefault(); setSelectedSize(size); }}
                style={{
                  fontSize: '0.7rem', padding: '2px 6px', borderRadius: '4px',
                  border: selectedSize === size ? '1px solid var(--accent)' : '1px solid #e5e7eb',
                  backgroundColor: selectedSize === size ? '#ecfdf5' : 'white',
                  color: selectedSize === size ? 'var(--accent)' : '#6b7280',
                  fontWeight: selectedSize === size ? 'bold' : 'normal',
                  cursor: 'pointer'
                }}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div style={{ flex: 1 }}></div>

        <div className="flex items-center justify-between mt-2">
          <div className="font-extrabold text-xl" style={{ color: 'var(--accent)' }}>
            {product.price.toLocaleString('vi-VN')} đ
          </div>
          <button 
            onClick={handleAddToCart}
            className={isAdding ? 'btn btn-primary animate-pop-success' : 'btn btn-primary'}
            title="Thêm vào giỏ"
            style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            {isAdding ? <Check size={18} color="white" /> : <ShoppingCart size={18} />}
            <span style={{ fontSize: '0.875rem' }}>{isAdding ? 'Đã thêm' : 'Mua'}</span>
          </button>
        </div>
      </div>
    </Link>
  );
}
