import React from 'react';
import { MapPin, Phone, Mail, Heart } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="h-64 bg-cover bg-center" style={{ backgroundImage: 'url("https://picsum.photos/id/106/1000/400")' }}>
          <div className="w-full h-full bg-black/40 flex items-center justify-center">
            <h1 className="text-5xl font-display text-white font-bold">Về Thiên Flower</h1>
          </div>
        </div>
        
        <div className="p-8 md:p-12 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Câu chuyện của chúng tôi</h2>
            <p className="text-gray-600 leading-relaxed">
              Thành lập với niềm đam mê bất tận dành cho cái đẹp của thiên nhiên, Thiên Flower Shop mong muốn trở thành cầu nối yêu thương giữa mọi người. 
              Chúng tôi tin rằng, mỗi bông hoa đều mang một linh hồn và một thông điệp riêng. Sứ mệnh của chúng tôi là giúp bạn truyền tải những thông điệp ấy một cách trọn vẹn nhất.
            </p>
          </section>

          <div className="grid md:grid-cols-2 gap-8">
            <section className="bg-pink-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Heart className="mr-2 text-primary" size={20} /> Cam kết chất lượng
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Hoa tươi nhập mới mỗi ngày từ Đà Lạt.</li>
                <li>• Thiết kế độc đáo, sáng tạo.</li>
                <li>• Giao hàng đúng hẹn, bảo quản kỹ càng.</li>
              </ul>
            </section>

            <section className="bg-gray-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <MapPin className="mr-2 text-primary" size={20} /> Liên hệ
              </h3>
              <div className="space-y-3 text-gray-700">
                <div className="flex items-center"><MapPin size={18} className="mr-3 text-gray-400" /> 123 Đường Hoa Hồng, TP. HCM</div>
                <div className="flex items-center"><Phone size={18} className="mr-3 text-gray-400" /> 0389 987 459</div>
                <div className="flex items-center"><Mail size={18} className="mr-3 text-gray-400" /> vanthien4114@gmail.com</div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;