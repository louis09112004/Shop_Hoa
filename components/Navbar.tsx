import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Flower as FlowerIcon, Menu, LogOut } from 'lucide-react';
import { useStore } from '../contexts/StoreContext';
import { UserRole } from '../types';

const Navbar: React.FC = () => {
  const { cart, toggleCart, user, logout } = useStore();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const isActive = (path: string) => location.pathname === path ? 'text-primary font-bold' : 'text-gray-600 hover:text-primary';

  return (
    <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
  <span className="text-3xl">🌷</span>
  <span className="font-display text-2xl text-accent font-bold">Thiên Flower</span>
</Link>


          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link to="/" className={isActive('/')}>Trang chủ</Link>
            <Link to="/shop" className={isActive('/shop')}>Sản phẩm</Link>
            <Link to="/about" className={isActive('/about')}>Giới thiệu</Link>
            <Link to="/contact" className={isActive('/contact')}>Liên hệ</Link>
            {user?.role === UserRole.ADMIN && (
              <Link to="/admin" className="text-red-500 font-semibold hover:text-red-700">Quản trị</Link>
            )}
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-4">
            {/* User Auth */}
            {user ? (
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium hidden sm:block">Hi, {user.username}</span>
                <button onClick={logout} title="Đăng xuất" className="text-gray-600 hover:text-red-500">
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <Link to="/login" className="text-gray-600 hover:text-primary">
                <User size={24} />
              </Link>
            )}

            {/* Cart Trigger */}
            <button onClick={toggleCart} className="relative text-gray-600 hover:text-primary transition-transform active:scale-95">
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>
            
            {/* Mobile Menu Btn */}
            <button className="md:hidden text-gray-600" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              <Menu size={24} />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-100 flex flex-col space-y-3 pt-3">
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className={isActive('/')}>Trang chủ</Link>
            <Link to="/shop" onClick={() => setIsMobileMenuOpen(false)} className={isActive('/shop')}>Sản phẩm</Link>
            <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className={isActive('/about')}>Giới thiệu</Link>
            <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className={isActive('/contact')}>Liên hệ</Link>
            {user?.role === UserRole.ADMIN && (
              <Link to="/admin" onClick={() => setIsMobileMenuOpen(false)} className="text-red-500 font-medium">Quản trị</Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;