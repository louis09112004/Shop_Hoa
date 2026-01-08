import React, { useState } from 'react';
import { useStore } from '../contexts/StoreContext';
import { CheckCircle, CreditCard, Banknote, Copy, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const Checkout: React.FC = () => {
  // Lấy hàm placeOrder từ Store để lưu đơn hàng
  const { cart, placeOrder } = useStore();
  
  const [isSuccess, setIsSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('cod'); // cod | bank

  // State để lưu thông tin người dùng nhập vào
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: ''
  });

  // Tính tổng tiền
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    
    // 1. Kiểm tra dữ liệu
    if (!formData.name || !formData.phone || !formData.address) {
      alert("Vui lòng điền đầy đủ thông tin giao hàng!");
      return;
    }

    // 2. Gọi hàm placeOrder (ĐÃ SỬA: Truyền đủ 3 tham số Name, Phone, Address)
    placeOrder(formData.name, formData.phone, formData.address);

    // 3. Hiển thị thông báo thành công
    setIsSuccess(true);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Đã sao chép số tài khoản!');
  };

  // --- MÀN HÌNH THÀNH CÔNG ---
  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 animate-fade-in-up py-10">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6 shadow-sm">
          <CheckCircle size={48} />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Đặt hàng thành công!</h2>
        <p className="text-gray-600 mb-2 font-medium">Cảm ơn {formData.name} đã ủng hộ cửa hàng.</p>
        <p className="text-gray-500 mb-8 max-w-md">
          {paymentMethod === 'cod' 
            ? 'Chúng tôi sẽ sớm liên hệ qua số điện thoại để xác nhận đơn hàng.' 
            : 'Đơn hàng đang được xử lý. Vui lòng kiểm tra email để xem chi tiết.'}
        </p>
        <div className="space-x-4">
          <Link to="/" className="bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-pink-600 transition-colors shadow-lg">
            Quay lại trang chủ
          </Link>
          <Link to="/" className="text-primary font-medium hover:underline">
            Tiếp tục mua sắm
          </Link>
        </div>
      </div>
    );
  }

  // --- GIỎ HÀNG TRỐNG ---
  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 mb-4">
            <ArrowLeft size={32} />
        </div>
        <p className="text-xl text-gray-500 mb-4">Giỏ hàng của bạn đang trống.</p>
        <Link to="/" className="bg-primary text-white px-6 py-2 rounded-full hover:bg-pink-700 transition-colors">
            Mua sắm ngay
        </Link>
      </div>
    );
  }

  // --- MÀN HÌNH FORM THANH TOÁN ---
  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">Thanh Toán</h1>
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* CỘT TRÁI: Form thông tin & Phương thức thanh toán */}
        <div className="flex-1 space-y-6">
          {/* 1. Thông tin giao hàng */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold mb-6 flex items-center text-gray-900">
              <span className="bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">1</span>
              Thông tin giao hàng
            </h2>
            <form id="checkout-form" onSubmit={handlePayment} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Họ và tên</label>
                <input 
                    type="text" 
                    name="name"
                    required 
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" 
                    placeholder="Nguyễn Văn A" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Số điện thoại</label>
                <input 
                    type="tel" 
                    name="phone"
                    required 
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" 
                    placeholder="0901234567" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Địa chỉ nhận hàng</label>
                <textarea 
                    name="address"
                    required 
                    rows={3} 
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" 
                    placeholder="Số nhà, tên đường, phường/xã..."
                ></textarea>
              </div>
            </form>
          </div>

          {/* 2. Phương thức thanh toán */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold mb-6 flex items-center text-gray-900">
              <span className="bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">2</span>
              Phương thức thanh toán
            </h2>
            <div className="space-y-3">
              {/* COD */}
              <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all ${paymentMethod === 'cod' ? 'border-primary bg-pink-50 ring-1 ring-primary' : 'border-gray-200 hover:border-primary'}`}>
                <input 
                  type="radio" 
                  name="payment" 
                  value="cod" 
                  checked={paymentMethod === 'cod'} 
                  onChange={() => setPaymentMethod('cod')} 
                  className="mr-4 w-5 h-5 text-primary focus:ring-primary accent-primary" 
                />
                <Banknote className="mr-3 text-gray-500" />
                <span className="font-medium text-gray-900">Thanh toán khi nhận hàng (COD)</span>
              </label>

              {/* Bank Transfer */}
              <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all ${paymentMethod === 'bank' ? 'border-primary bg-pink-50 ring-1 ring-primary' : 'border-gray-200 hover:border-primary'}`}>
                <input 
                  type="radio" 
                  name="payment" 
                  value="bank" 
                  checked={paymentMethod === 'bank'} 
                  onChange={() => setPaymentMethod('bank')} 
                  className="mr-4 w-5 h-5 text-primary focus:ring-primary accent-primary" 
                />
                <CreditCard className="mr-3 text-blue-600" />
                <span className="font-medium text-gray-900">Chuyển khoản ngân hàng</span>
              </label>

              {/* Chi tiết chuyển khoản */}
              {paymentMethod === 'bank' && (
                <div className="ml-0 md:ml-9 p-4 bg-blue-50 rounded-lg border border-blue-100 text-sm animate-fade-in-down">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="text-gray-500 mb-1">Ngân hàng:</p>
                      <p className="font-bold text-gray-900 text-lg">MB Bank (Quân Đội)</p>
                    </div>
                    {/* QR Code giả lập */}
                    <div className="w-24 h-24 bg-white border rounded p-1 flex items-center justify-center">
                        <img src="https://img.vietqr.io/image/MB-0389987459-compact.png" alt="QR Code" className="w-full h-full object-contain" />
                    </div>
                  </div>
                  <div className="mb-3">
                    <p className="text-gray-500 mb-1">Số tài khoản:</p>
                    <div className="flex items-center">
                      <p className="font-bold text-primary text-xl mr-2">0389 987 459</p>
                      <button onClick={() => copyToClipboard('0389987459')} className="text-gray-400 hover:text-primary" title="Sao chép">
                        <Copy size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="mb-3">
                    <p className="text-gray-500 mb-1">Chủ tài khoản:</p>
                    <p className="font-bold text-gray-900 uppercase">VO VAN THIEN</p>
                  </div>
                  <p className="text-xs text-blue-600 italic">Nội dung chuyển khoản: {formData.name ? formData.name : "Tên của bạn"} + SĐT</p>
                </div>
              )}
            </div>
          </div>

          <button 
            type="submit" 
            form="checkout-form"
            className="w-full bg-primary text-white font-bold py-4 rounded-xl hover:bg-pink-600 transition-colors shadow-lg hover:shadow-xl transform active:scale-[0.99]"
          >
            Xác nhận đặt hàng ({cartTotal.toLocaleString('vi-VN')} đ)
          </button>
        </div>

        {/* CỘT PHẢI: Tóm tắt đơn hàng */}
        <div className="w-full lg:w-96 h-fit">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
            <h2 className="text-xl font-bold mb-6 text-gray-900">Đơn hàng của bạn</h2>
            <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <img src={item.imageUrl} alt={item.name} className="w-16 h-16 object-cover rounded-md border border-gray-100" />
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 text-sm line-clamp-2">{item.name}</h4>
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-xs text-gray-500">x{item.quantity}</span>
                      <span className="font-semibold text-sm">{(item.price * item.quantity).toLocaleString('vi-VN')} đ</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="border-t border-dashed border-gray-200 pt-4 space-y-2">
              <div className="flex justify-between text-gray-600">
                <span>Tạm tính</span>
                <span>{cartTotal.toLocaleString('vi-VN')} đ</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Phí vận chuyển</span>
                <span className="text-green-600 font-medium">Miễn phí</span>
              </div>
              <div className="flex justify-between items-center font-bold text-xl text-primary pt-2 border-t border-gray-100 mt-2">
                <span>Tổng cộng</span>
                <span>{cartTotal.toLocaleString('vi-VN')} đ</span>
              </div>
            </div>

            <div className="mt-6 bg-yellow-50 p-3 rounded-lg text-xs text-yellow-800 border border-yellow-100">
              <p>🎁 Đặt hàng ngay để nhận ưu đãi giảm giá 10% cho lần mua tiếp theo!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;