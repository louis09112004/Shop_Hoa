import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { useStore } from '../contexts/StoreContext';

const Home: React.FC = () => {
  const { availableFlowers, addToCart } = useStore();
  // Increased slice to 8 to show more products as requested
  // Sử dụng availableFlowers để tự động ẩn sản phẩm hết hạn
  const featuredFlowers = availableFlowers.filter(f => f.isPopular).slice(0, 8);

  return (
    <div className="pb-10">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center text-center px-4 bg-gradient-to-r from-sky-200 to-pink-200 overflow-hidden">
        <div className="absolute inset-0 bg-white/30 backdrop-blur-[2px]"></div>
        <div className="relative z-10 max-w-2xl animate-fade-in-up">
          <h1 className="font-display text-5xl md:text-7xl text-accent mb-6">Trao Gửi Yêu Thương</h1>
          <p className="text-lg md:text-xl text-gray-700 mb-8 font-light">
            Mỗi bông hoa là một câu chuyện. Hãy để Thiên Flower giúp bạn kể câu chuyện đó.
          </p>
          <Link to="/shop" className="inline-flex items-center px-8 py-3 bg-primary text-white rounded-full font-semibold shadow-lg hover:bg-pink-600 transition-transform hover:-translate-y-1">
            Đặt Hoa Ngay <ArrowRight className="ml-2" size={20} />
          </Link>
        </div>
      </section>

      {/* Featured Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Sản phẩm nổi bật</h2>
            <p className="text-gray-500 mt-2">Những mẫu hoa được yêu thích nhất tháng này</p>
          </div>
          <Link to="/shop" className="text-primary font-medium hover:underline hidden sm:block">Xem tất cả</Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredFlowers.map((flower) => (
            <div key={flower.id} className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col">
              <div className="relative overflow-hidden h-64">
                <img 
                  src={flower.imageUrl} 
                  alt={flower.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" 
                />
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur rounded-full px-2 py-1 text-xs font-bold text-yellow-600 flex items-center shadow-sm">
                  <Star size={12} className="mr-1 fill-yellow-500" /> Hot
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <p className="text-xs text-primary font-bold uppercase tracking-wide mb-1">{flower.category}</p>
                <h3 className="text-lg font-bold text-gray-900 mb-2 truncate">{flower.name}</h3>
                <p className="text-gray-500 text-sm line-clamp-2 mb-3 flex-1">{flower.description}</p>
                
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
                    }
                    return null;
                  })()}
                </div>
                
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-xl font-bold text-gray-900">{flower.price.toLocaleString('vi-VN')} đ</span>
                  <button 
                    onClick={() => addToCart(flower)}
                    disabled={(flower.stock || 0) <= 0}
                    className={`p-2 rounded-full transition-colors ${
                      (flower.stock || 0) <= 0
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-accent text-white hover:bg-pink-800'
                    }`}
                  >
                    <ArrowRight size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center sm:hidden">
            <Link to="/shop" className="text-primary font-medium hover:underline">Xem tất cả sản phẩm</Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-secondary py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Tại sao chọn Thiên Flower?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 bg-white rounded-xl shadow-sm">
              <div className="w-16 h-16 bg-pink-100 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Star size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">Hoa tươi 100%</h3>
              <p className="text-gray-600">Cam kết hoa nhập mới mỗi ngày, giữ độ tươi lâu.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-sm">
              <div className="w-16 h-16 bg-pink-100 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <ArrowRight size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">Giao hàng siêu tốc</h3>
              <p className="text-gray-600">Giao hàng trong vòng 2h tại khu vực nội thành.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-sm">
              <div className="w-16 h-16 bg-pink-100 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Star size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">Tư vấn tận tâm</h3>
              <p className="text-gray-600">Đội ngũ nhân viên và Chatbot AI hỗ trợ 24/7.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;