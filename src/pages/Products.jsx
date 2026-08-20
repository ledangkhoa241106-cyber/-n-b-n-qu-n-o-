import { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { products, categories } from '../data';
import ProductCard from '../components/ProductCard';
import { ChevronRight } from 'lucide-react';

export default function Products() {
  const [searchParams] = useSearchParams();
  const urlSearch = searchParams.get('search') || '';
  const [searchTerm, setSearchTerm] = useState(urlSearch);

  useEffect(() => {
    setSearchTerm(urlSearch);
  }, [urlSearch]);
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  
  // New Filters
  const [priceRange, setPriceRange] = useState(2000000); // Max price
  const [selectedSize, setSelectedSize] = useState('All');
  const [selectedColor, setSelectedColor] = useState('All');
  const [sortBy, setSortBy] = useState('newest'); // newest, price-asc, price-desc, best-selling
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6;

  // Extract all available sizes and colors from products for filter options
  const allSizes = ['All', ...new Set(products.flatMap(p => p.sizes || []))];
  const allColors = ['All', ...new Set(products.flatMap(p => p.colors || []))];

  const filteredAndSortedProducts = useMemo(() => {
    let result = products.filter(product => {
      const matchCategory = selectedCategory === 'Tất cả' || product.category === selectedCategory;
      const matchSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchPrice = product.price <= priceRange;
      const matchSize = selectedSize === 'All' || (product.sizes && product.sizes.includes(selectedSize));
      const matchColor = selectedColor === 'All' || (product.colors && product.colors.includes(selectedColor));
      
      return matchCategory && matchSearch && matchPrice && matchSize && matchColor;
    });

    // Sort
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'best-selling') {
      // Mock best selling sort by descending ID for demo
      result.sort((a, b) => b.id - a.id);
    } else {
      // newest
      result.sort((a, b) => b.id - a.id);
    }

    return result;
  }, [searchTerm, selectedCategory, priceRange, selectedSize, selectedColor, sortBy]);

  // Pagination logic
  const totalPages = Math.ceil(filteredAndSortedProducts.length / productsPerPage);
  const currentProducts = filteredAndSortedProducts.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  );

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="container py-8">
      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--muted)', fontSize: '0.875rem' }}>
        <Link to="/" className="hover:text-primary">Trang chủ</Link>
        <ChevronRight size={14} />
        <Link to="/products" className="hover:text-primary">Sản phẩm</Link>
        <ChevronRight size={14} />
        <span style={{ color: 'var(--foreground)' }}>{selectedCategory}</span>
      </div>

      <div className="flex items-center justify-between mb-8 md:flex-col md:items-start md:gap-4">
        <h1 className="text-3xl font-bold">Tất Cả Sản Phẩm</h1>
        
        {/* Sort By */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span className="font-semibold">Sắp xếp:</span>
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            style={{ 
              background: 'var(--secondary)', color: 'var(--foreground)', 
              border: '1px solid var(--border)', padding: '0.5rem 1rem', 
              borderRadius: '8px', outline: 'none'
            }}
          >
            <option value="newest">Mới nhất</option>
            <option value="best-selling">Bán chạy nhất</option>
            <option value="price-asc">Giá: Thấp đến Cao</option>
            <option value="price-desc">Giá: Cao đến Thấp</option>
          </select>
        </div>
      </div>
      
      <div className="flex md:flex-col gap-8">
        {/* Sidebar */}
        <aside style={{ width: '260px', flexShrink: 0 }}>
          <div className="card" style={{ padding: '1.5rem', position: 'sticky', top: '90px' }}>
            <div className="mb-6">
              <h3 className="font-bold mb-3">Tìm kiếm</h3>
              <input 
                type="text" 
                className="input" 
                placeholder="Tên sản phẩm..."
                value={searchTerm}
                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              />
            </div>
            
            <div className="mb-6">
              <h3 className="font-bold mb-3">Danh mục</h3>
              <div className="flex flex-col gap-2">
                {categories.map(category => (
                  <label key={category} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                    <input 
                      type="radio" 
                      name="category"
                      checked={selectedCategory === category}
                      onChange={() => { setSelectedCategory(category); setCurrentPage(1); }}
                    />
                    <span style={{ color: selectedCategory === category ? 'var(--accent)' : 'inherit' }}>{category}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-bold mb-3">Khoảng giá</h3>
              <div style={{ marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                Đến: <span style={{ color: 'var(--accent)', fontWeight: 'bold' }}>{priceRange.toLocaleString('vi-VN')} đ</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="2000000" 
                step="50000"
                value={priceRange}
                onChange={(e) => { setPriceRange(Number(e.target.value)); setCurrentPage(1); }}
                style={{ width: '100%', accentColor: 'var(--accent)' }}
              />
            </div>

            <div className="mb-6">
              <h3 className="font-bold mb-3">Kích thước</h3>
              <select 
                value={selectedSize} 
                onChange={(e) => { setSelectedSize(e.target.value); setCurrentPage(1); }}
                style={{ width: '100%', background: 'var(--background)', color: 'var(--foreground)', border: '1px solid var(--border)', padding: '0.5rem', borderRadius: '8px', outline: 'none' }}
              >
                {allSizes.map(size => (
                  <option key={size} value={size}>{size === 'All' ? 'Tất cả' : size}</option>
                ))}
              </select>
            </div>

            <div>
              <h3 className="font-bold mb-3">Màu sắc</h3>
              <select 
                value={selectedColor} 
                onChange={(e) => { setSelectedColor(e.target.value); setCurrentPage(1); }}
                style={{ width: '100%', background: 'var(--background)', color: 'var(--foreground)', border: '1px solid var(--border)', padding: '0.5rem', borderRadius: '8px', outline: 'none' }}
              >
                {allColors.map(color => (
                  <option key={color} value={color}>{color === 'All' ? 'Tất cả' : color}</option>
                ))}
              </select>
            </div>

          </div>
        </aside>
        
        {/* Product Grid */}
        <div style={{ flex: 1 }}>
          <div className="grid grid-cols-3 md:grid-cols-2 gap-4">
            {currentProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          {filteredAndSortedProducts.length === 0 && (
            <div className="text-center py-16 text-muted card mt-4">
              Không tìm thấy sản phẩm nào phù hợp với bộ lọc.
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '3rem' }}>
              <button 
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="btn btn-outline"
                style={{ padding: '0.5rem 1rem', borderRadius: '8px' }}
              >
                Trước
              </button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={currentPage === page ? 'btn btn-primary' : 'btn btn-outline'}
                  style={{ padding: '0.5rem 1rem', borderRadius: '8px', minWidth: '40px' }}
                >
                  {page}
                </button>
              ))}

              <button 
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="btn btn-outline"
                style={{ padding: '0.5rem 1rem', borderRadius: '8px' }}
              >
                Sau
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
