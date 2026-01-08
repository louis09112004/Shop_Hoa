import React from 'react';
import { Flower, Facebook, Instagram, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-primary p-1.5 rounded-full">
                <Flower size={20} className="text-white" />
              </div>
              <span className="font-display text-2xl font-bold">Thiên Flower</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Nơi cảm xúc thăng hoa cùng những đóa hoa tươi thắm. Chúng tôi mang đến vẻ đẹp thiên nhiên cho cuộc sống của bạn.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Liên kết nhanh</h3>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/" className="hover:text-primary transition-colors">Trang chủ</Link></li>
              <li><Link to="/shop" className="hover:text-primary transition-colors">Sản phẩm</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">Giới thiệu</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Liên hệ</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Chính sách</h3>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="#" className="hover:text-primary transition-colors">Chính sách giao hàng</Link></li>
              <li><Link to="#" className="hover:text-primary transition-colors">Bảo mật thông tin</Link></li>
              <li><Link to="#" className="hover:text-primary transition-colors">Đổi trả hàng hóa</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Kết nối</h3>
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-primary transition-colors"><Facebook size={20} /></a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-primary transition-colors"><Instagram size={20} /></a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-primary transition-colors"><Twitter size={20} /></a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-6 text-center text-gray-500 text-sm">
          <p>&copy; 2025 Thiên Flower Shop. All rights reserved.</p>
          <p className="mt-1">Thiết kế bởi Võ Văn Thiên</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;