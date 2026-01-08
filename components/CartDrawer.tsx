import React from 'react';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { useStore } from '../contexts/StoreContext';
import { Link } from 'react-router-dom';

const CartDrawer: React.FC = () => {
  const { isCartOpen, toggleCart, cart, updateCartQuantity, removeFromCart, cartTotal, flowers } = useStore();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={toggleCart}></div>
      
      <div className="absolute inset-y-0 right-0 max-w-md w-full flex">
        <div className="h-full w-full flex flex-col bg-white shadow-xl animate-slide-in-right">
          
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-6 bg-secondary">
            <h2 className="text-lg font-bold text-gray-900">Giỏ hàng của bạn ({cart.length})</h2>
            <button onClick={toggleCart} className="text-gray-500 hover:text-gray-700">
              <X size={24} />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                <p className="mb-4 text-lg">Giỏ hàng trống</p>
                <button onClick={toggleCart} className="text-primary font-medium hover:underline">Tiếp tục mua sắm</button>
              </div>
            ) : (
              cart.map((item) => {
                const flowerStock = flowers.find(f => f.id === item.id)?.stock || 0;
                const isOutOfStock = flowerStock === 0;
                const canIncrease = item.quantity < flowerStock;
                
                return (
                  <div key={item.id} className="flex bg-white border rounded-lg p-3 shadow-sm hover:shadow-md transition-shadow">
                    <img src={item.imageUrl} alt={item.name} className="h-20 w-20 object-cover rounded-md" />
                    <div className="ml-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">{item.name}</h3>
                        <p className="text-sm text-gray-500">{item.price.toLocaleString('vi-VN')} đ</p>
                        {isOutOfStock && (
                          <span className="inline-block mt-1 px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-700">
                            Hết hàng
                          </span>
                        )}
                        {!isOutOfStock && flowerStock <= 5 && (
                          <span className="inline-block mt-1 px-2 py-0.5 rounded text-xs font-medium bg-yellow-100 text-yellow-700">
                            Còn {flowerStock} sản phẩm
                          </span>
                        )}
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border rounded-md">
                          <button 
                            onClick={() => updateCartQuantity(item.id, -1)}
                            className="p-1 hover:bg-gray-100 text-gray-600"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="px-3 text-sm font-medium">{item.quantity}</span>
                          <button 
                            onClick={() => updateCartQuantity(item.id, 1)}
                            disabled={!canIncrease}
                            className={`p-1 hover:bg-gray-100 ${
                              canIncrease ? 'text-gray-600' : 'text-gray-300 cursor-not-allowed'
                            }`}
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-400 hover:text-red-600"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer */}
          {cart.length > 0 && (
            <div className="border-t border-gray-200 p-4 bg-gray-50">
              <div className="flex justify-between text-base font-medium text-gray-900 mb-4">
                <p>Tổng cộng</p>
                <p className="text-primary text-xl">{cartTotal.toLocaleString('vi-VN')} đ</p>
              </div>
              <p className="mt-0.5 text-sm text-gray-500 mb-4">
                Phí vận chuyển sẽ được tính khi thanh toán.
              </p>
              <Link 
                to="/checkout" 
                onClick={toggleCart}
                className="w-full flex justify-center items-center px-6 py-3 border border-transparent rounded-full shadow-sm text-base font-medium text-white bg-primary hover:bg-pink-600 transition-colors"
              >
                Thanh toán ngay
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
