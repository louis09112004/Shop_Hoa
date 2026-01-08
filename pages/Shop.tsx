import React, { useState, useMemo } from 'react';
import { Search, ShoppingBag, Calendar, Clock } from 'lucide-react';
import { useStore } from '../contexts/StoreContext';
import { CATEGORIES } from '../constants';
// Import type Season để dùng cho việc so sánh nếu cần, hoặc chỉ cần string
import { Season } from '../types';

// Danh sách mùa để hiển thị bộ lọc
const SEASONS: (Season | 'Tất cả')[] = ['Tất cả', 'Xuân', 'Hạ', 'Thu', 'Đông', 'Quanh năm'];

const Shop: React.FC = () => {
  const { availableFlowers, addToCart } = useStore();
  
  // States cho bộ lọc
  const [activeCategory, setActiveCategory] = useState('Tất cả');
  const [activeSeason, setActiveSeason] = useState<Season | 'Tất cả'>('Tất cả');
  const [searchTerm, setSearchTerm] = useState('');

  // Logic lọc sản phẩm kết hợp: Category + Season + Search
  // Sử dụng availableFlowers để tự động ẩn sản phẩm hết hạn
  const filteredFlowers = useMemo(() => {
    return availableFlowers.filter(flower => {
      const matchesCategory = activeCategory === 'Tất cả' || flower.category === activeCategory;
      const matchesSeason = activeSeason === 'Tất cả' || flower.season === activeSeason;
      const matchesSearch = flower.name.toLowerCase().includes(searchTerm.toLowerCase());
      
      return matchesCategory && matchesSeason && matchesSearch;
    });
  }, [availableFlowers, activeCategory, activeSeason, searchTerm]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">Cửa hàng hoa</h1>

      {/* --- Filter & Search Section --- */}
      <div className="flex flex-col gap-6 mb-8">
        
        {/* Top Bar: Search & Season Filter */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Search Bar */}
          <div className="relative w-full md:w-96">
            <input
              type="text"
              placeholder="Tìm tên hoa..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-sm"
            />
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          </div>

          {/* Season Filter Dropdown */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <span className="text-gray-600 font-medium whitespace-nowrap">Theo mùa:</span>
            <select
              value={activeSeason}
              onChange={(e) => setActiveSeason(e.target.value as Season | 'Tất cả')}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary bg-white cursor-pointer hover:border-primary transition-colors w-full md:w-48"
            >
              {SEASONS.map(season => (
                <option key={season} value={season}>{season}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Categories (Pills) */}
        <div className="flex flex-wrap gap-2 justify-center md:justify-start border-b pb-4 border-gray-100">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all transform hover:-translate-y-0.5 ${
                activeCategory === cat 
                  ? 'bg-primary text-white shadow-md' 
                  : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* --- Product Grid --- */}
      {filteredFlowers.length === 0 ? (
        <div className="text-center py-20 text-gray-500 bg-gray-50 rounded-xl">
          <p className="text-lg">Không tìm thấy bó hoa nào phù hợp với lựa chọn của bạn.</p>
          <button 
            onClick={() => {setActiveCategory('Tất cả'); setActiveSeason('Tất cả'); setSearchTerm('')}}
            className="mt-4 text-primary underline hover:text-primary-dark"
          >
            Xóa bộ lọc
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredFlowers.map((flower) => (
            <div key={flower.id} className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col">
              
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={flower.imageUrl} 
                  alt={flower.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                {/* Season Badge */}
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-700 shadow-sm flex items-center gap-1">
                   <Calendar size={12} className="text-primary" />
                   {flower.season}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 flex-1 flex flex-col">
                <div className="text-xs text-gray-500 mb-1 uppercase tracking-wider">{flower.category}</div>
                <h3 className="font-bold text-gray-900 text-lg mb-2 group-hover:text-primary transition-colors">{flower.name}</h3>
                
                {/* Freshness Info */}
                <div className="flex items-center gap-1.5 text-xs text-green-600 font-medium mb-3 bg-green-50 w-fit px-2 py-1 rounded">
                  <Clock size={14} />
                  <span>Tươi lâu: {flower.freshnessDuration}</span>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{flower.description}</p>
                
                {/* Stock Info */}
                <div className="mb-3">
                  {(() => {
                    const stock = Math.max(0, flower.stock || 0);
                    if (stock === 0) {
                      return (
                        <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-red-100 text-red-700">
                          Hết hàng
                        </span>
                      );
                    } else if (stock <= 5) {
                      return (
                        <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-yellow-100 text-yellow-700">
                          Còn {stock} sản phẩm
                        </span>
                      );
                    } else {
                      return (
                        <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-700">
                          Còn hàng
                        </span>
                      );
                    }
                  })()}
                </div>
                
                {/* Footer: Price & Add Button */}
                <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-50">
                  <span className="font-bold text-primary text-xl">{flower.price.toLocaleString('vi-VN')} đ</span>
                  <button 
                    onClick={() => addToCart(flower)}
                    disabled={(flower.stock || 0) <= 0}
                    className={`flex items-center space-x-1 px-4 py-2 rounded-full transition-colors text-sm font-medium shadow-md hover:shadow-lg transform active:scale-95 ${
                      (flower.stock || 0) <= 0
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-gray-900 text-white hover:bg-primary'
                    }`}
                  >
                    <ShoppingBag size={16} />
                    <span>{(flower.stock || 0) <= 0 ? 'Hết hàng' : 'Thêm'}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Shop;