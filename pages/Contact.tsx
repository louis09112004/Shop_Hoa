import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send, MessageCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Logic gửi form sẽ ở đây
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <h1 className="text-4xl font-bold text-center text-gray-900 mb-4">Liên Hệ Với Chúng Tôi</h1>
      <p className="text-center text-gray-500 mb-12 max-w-2xl mx-auto">
        Chúng tôi luôn sẵn sàng lắng nghe bạn. Hãy liên hệ với chúng tôi qua các kênh bên dưới hoặc gửi tin nhắn trực tiếp.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Thông tin liên hệ */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 h-full">
            <h2 className="text-2xl font-bold mb-6 text-primary">Thông tin liên lạc</h2>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-sky-100 p-3 rounded-full mr-4 text-primary">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Địa chỉ cửa hàng</h3>
                  <p className="text-gray-600">123 Đường Hoa Hồng, Quận 1, TP. Hồ Chí Minh</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-sky-100 p-3 rounded-full mr-4 text-primary">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Điện thoại</h3>
                  <p className="text-gray-600 mb-1">Hotline tư vấn và đặt hàng:</p>
                  <a href="tel:0389987459" className="text-xl font-bold text-primary hover:underline">
                    0389 987 459
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-sky-100 p-3 rounded-full mr-4 text-primary">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Email</h3>
                  <p className="text-gray-600 mb-1">Gửi thắc mắc cho chúng tôi:</p>
                  <a href="mailto:vanthien4114@gmail.com" className="text-lg font-medium text-primary hover:underline">
                    vanthien4114@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-blue-100 p-3 rounded-full mr-4 text-blue-600">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Zalo</h3>
                  <p className="text-gray-600 mb-1">Chat trực tiếp qua Zalo:</p>
                  <a 
                    href="https://zalo.me/0389987459" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
                  >
                    Chat Zalo ngay
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Form liên hệ */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">Gửi tin nhắn</h2>
          {submitted ? (
            <div className="bg-green-50 text-green-700 p-6 rounded-lg text-center">
              <h3 className="text-xl font-bold mb-2">Đã gửi thành công!</h3>
              <p>Cảm ơn bạn đã liên hệ. Chúng tôi sẽ phản hồi sớm nhất có thể.</p>
              <button onClick={() => setSubmitted(false)} className="mt-4 text-sm font-semibold underline">Gửi tin nhắn khác</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Họ và tên</label>
                <input type="text" required className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" placeholder="Nguyễn Văn A" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" required className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" placeholder="email@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Số điện thoại</label>
                <input type="tel" className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" placeholder="0389 987 459" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nội dung</label>
                <textarea required rows={4} className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" placeholder="Bạn cần tư vấn gì?"></textarea>
              </div>
              <button 
                type="submit" 
                className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-pink-600 transition-colors flex items-center justify-center"
              >
                <Send size={18} className="mr-2" /> Gửi tin nhắn
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;