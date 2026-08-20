import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { products } from '../data';
import { useStore } from '../context/StoreContext';
import { Check, Star, User } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));
  const { addToCart, reviews } = useStore();
  const navigate = useNavigate();
  
  const productReviews = reviews ? reviews.filter(r => r.productId === product?.id) : [];

  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  if (!product) {
    return <div className="container py-16 text-center text-xl font-bold">Không tìm thấy sản phẩm.</div>;
  }

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      alert('Vui lòng chọn Kích cỡ và Màu sắc trước khi thêm vào giỏ hàng!');
      return;
    }

    setIsAdding(true);
    addToCart(product, selectedSize, selectedColor, quantity);
    
    setTimeout(() => {
      setIsAdding(false);
      navigate('/cart');
    }, 1000); // Đợi hiệu ứng xong mới chuyển trang
  };

  return (
    <div className="container py-8 flex md:flex-col gap-12 animate-fade-in-up">
      <div style={{ flex: 1, position: 'relative' }}>
        <img 
          src={product.images[0]} 
          alt={product.name} 
          style={{ width: '100%', borderRadius: 'var(--radius)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-xl)', transition: 'transform 0.3s ease' }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        />
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <div className="text-muted mb-3" style={{ textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.875rem', fontWeight: 'bold' }}>{product.category}</div>
          <h1 className="text-4xl font-extrabold mb-4" style={{ lineHeight: '1.2' }}>{product.name}</h1>
          <div className="font-extrabold" style={{ color: 'var(--accent)', fontSize: '2.5rem' }}>
            {product.price.toLocaleString('vi-VN')} đ
          </div>
        </div>

        <p className="text-muted leading-relaxed">
          {product.description}
        </p>

        <div>
          <h3 className="font-bold mb-3">Màu sắc: {selectedColor}</h3>
          <div className="flex gap-2">
            {product.colors.map(color => (
              <button 
                key={color}
                className={`btn ${selectedColor === color ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => setSelectedColor(color)}
                style={{ 
                  padding: '0.5rem 1rem'
                }}
              >
                {color}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-bold mb-3">Kích cỡ: {selectedSize}</h3>
          <div className="flex gap-2">
            {product.sizes.map(size => (
              <button 
                key={size}
                className={`btn ${selectedSize === size ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => setSelectedSize(size)}
                style={{ 
                  padding: '0.5rem 1rem'
                }}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-bold mb-3">Số lượng</h3>
          <div className="flex items-center gap-4">
            <button 
              className="btn btn-outline" 
              style={{ width: '40px', height: '40px', padding: 0 }}
              onClick={() => setQuantity(q => Math.max(1, q - 1))}
            >
              -
            </button>
            <span className="font-bold text-lg w-8 text-center">{quantity}</span>
            <button 
              className="btn btn-outline" 
              style={{ width: '40px', height: '40px', padding: 0 }}
              onClick={() => setQuantity(q => q + 1)}
            >
              +
            </button>
          </div>
        </div>

        <button 
          className={`btn btn-primary ${isAdding ? 'animate-pop-success' : ''}`} 
          style={{ padding: '1rem', fontSize: '1.125rem', marginTop: '1rem', display: 'flex', gap: '8px' }}
          onClick={handleAddToCart}
          disabled={isAdding}
        >
          {isAdding ? (
            <>
              <Check size={24} /> Đã thêm vào giỏ!
            </>
          ) : (
            'Thêm Vào Giỏ Hàng'
          )}
        </button>
      </div>
      
      {/* Reviews Section */}
      <div className="w-full mt-12 mb-8" style={{ gridColumn: '1 / -1' }}>
        <h2 className="text-2xl font-bold mb-6 border-b pb-4">Đánh Giá Từ Khách Hàng</h2>
        
        {productReviews.length === 0 ? (
          <p className="text-gray-500 italic">Chưa có đánh giá nào cho sản phẩm này.</p>
        ) : (
          <div className="flex flex-col gap-6">
            {productReviews.map(review => (
              <div key={review.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-gray-200 rounded-full w-10 h-10 flex items-center justify-center text-gray-500 font-bold">
                    <User size={20} />
                  </div>
                  <div>
                    <div className="font-semibold">{review.username}</div>
                    <div className="text-xs text-gray-500">{new Date(review.date).toLocaleDateString('vi-VN')}</div>
                  </div>
                </div>
                <div className="flex mb-3">
                  {[1, 2, 3, 4, 5].map(star => (
                    <Star 
                      key={star} 
                      size={16} 
                      fill={star <= review.rating ? '#fbbf24' : 'none'} 
                      color={star <= review.rating ? '#fbbf24' : '#d1d5db'} 
                    />
                  ))}
                </div>
                <p className="text-gray-700">{review.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
