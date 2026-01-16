import React, { useState } from 'react';
import Button from '../components/ui/Button';
import Icon from '../components/ui/Icon';
import { faqData } from '../data/mockData';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [activeFaq, setActiveFaq] = useState(0);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Gửi tin nhắn thành công! Chúng tôi sẽ phản hồi trong thời gian sớm nhất.');
    setFormData({
      name: '',
      phone: '',
      email: '',
      message: ''
    });
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#1a1a1a] to-gray-900 text-white py-12 md:py-16">
        <div className="container-responsive text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Liên Hệ Với Chúng Tôi
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Mọi thắc mắc và yêu cầu đặt lịch, xin vui lòng liên hệ
          </p>
        </div>
      </section>

      <div className="container-responsive section-spacing">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            <div className="card p-6">
              <h2 className="text-2xl font-bold mb-6 text-[#1a1a1a]">
                Thông tin liên hệ
              </h2>
              
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center">
                      <Icon name="location" className="text-[#dc2626]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#1a1a1a]">Địa chỉ studio</h3>
                    </div>
                  </div>
                  <address className="text-gray-600 pl-13 not-italic">
                    467, TL825, Ấp Bình Tiền 2<br />
                    Xã Đức Hòa, Tỉnh Tây Ninh
                  </address>
                  <div className="mt-3">
                    <Button
                      as="a"
                      href="https://maps.app.goo.gl/?link=467-TL825-Ap-Binh-Tien-2"
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                      size="small"
                      icon="externalLink"
                    >
                      Mở Google Maps
                    </Button>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center">
                      <Icon name="phone" className="text-[#dc2626]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#1a1a1a]">Điện thoại / Zalo</h3>
                    </div>
                  </div>
                  <div className="pl-13">
                    <a 
                      href="tel:0983832373" 
                      className="text-xl font-bold text-[#1a1a1a] hover:text-[#dc2626] transition-colors block"
                    >
                      0983 83 23 73
                    </a>
                    <p className="text-sm text-gray-500 mt-1">
                      Gọi hoặc nhắn tin Zalo để được tư vấn
                    </p>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center">
                      <Icon name="clock" className="text-[#dc2626]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#1a1a1a]">Giờ làm việc</h3>
                    </div>
                  </div>
                  <div className="pl-13 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Thứ 2 - Thứ 7:</span>
                      <span className="font-medium">9:00 - 19:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Chủ nhật:</span>
                      <span className="font-medium">Theo lịch hẹn</span>
                    </div>
                    <p className="text-sm text-gray-500 pt-2">
                      Liên hệ trước khi đến để được tư vấn
                    </p>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center">
                      <Icon name="facebook" className="text-[#dc2626]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#1a1a1a]">Facebook</h3>
                    </div>
                  </div>
                  <div className="pl-13">
                    <a 
                      href="https://www.facebook.com/ttthanhtattoolongan"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1a1a1a] hover:text-[#dc2626] transition-colors inline-flex items-center gap-2"
                    >
                      <span>ttthanhtattoolongan</span>
                      <Icon name="externalLink" size="sm" />
                    </a>
                    <p className="text-sm text-gray-500 mt-1">
                      Theo dõi để xem hình ảnh mới nhất
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="card p-6">
              <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                    <Icon name="map" size="2xl" className="text-[#1a1a1a]" />
                  </div>
                  <p className="text-gray-600 mb-4">
                    Studio của chúng tôi tại Tây Ninh
                  </p>
                  <Button 
                    as="a"
                    href="https://maps.app.goo.gl/?link=467-TL825-Ap-Binh-Tien-2"
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="accent"
                    size="small"
                    icon="externalLink"
                  >
                    Xem trên Google Maps
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form & FAQ */}
          <div className="lg:col-span-2 space-y-8">
            {/* Contact Form */}
            <div className="card p-6">
              <h2 className="text-2xl font-bold mb-6 text-[#1a1a1a]">
                Gửi tin nhắn cho chúng tôi
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Họ và tên *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#dc2626] focus:border-transparent outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Số điện thoại *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#dc2626] focus:border-transparent outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#dc2626] focus:border-transparent outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nội dung tin nhắn *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="6"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#dc2626] focus:border-transparent outline-none"
                    placeholder="Mô tả chi tiết về yêu cầu của bạn..."
                    required
                  />
                </div>

                <Button
                  type="submit"
                  variant="accent"
                  fullWidth
                  size="large"
                  icon="envelope"
                >
                  Gửi tin nhắn
                </Button>

                <p className="text-sm text-gray-500 text-center">
                  Chúng tôi sẽ phản hồi trong vòng 24 giờ làm việc
                </p>
              </form>
            </div>

            {/* FAQ Section */}
            <div className="card p-6">
              <h2 className="text-2xl font-bold mb-6 text-[#1a1a1a]">
                Câu hỏi thường gặp
              </h2>
              
              <div className="space-y-4">
                {faqData.map((faq, index) => (
                  <div 
                    key={index}
                    className="border border-gray-200 rounded-lg overflow-hidden"
                  >
                    <button
                      onClick={() => setActiveFaq(activeFaq === index ? -1 : index)}
                      className="w-full px-4 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                    >
                      <span className="font-medium text-[#1a1a1a] pr-4">
                        {faq.question}
                      </span>
                      <Icon 
                        name={activeFaq === index ? "chevronDown" : "chevronRight"} 
                        className="text-gray-500 flex-shrink-0"
                      />
                    </button>
                    
                    <div className={`px-4 overflow-hidden transition-all duration-300 ${
                      activeFaq === index ? 'py-4 border-t' : 'max-h-0 py-0'
                    }`}>
                      <div className="text-gray-600">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t">
                <p className="text-gray-600 text-sm mb-4">
                  Chưa tìm thấy câu trả lời bạn cần?
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    as="a"
                    href="tel:0983832373"
                    variant="secondary"
                    size="small"
                    icon="phone"
                  >
                    Gọi ngay để được tư vấn
                  </Button>
                  <Button
                    as="a"
                    href="https://zalo.me/0983832373"
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    size="small"
                    icon="whatsapp"
                  >
                    Nhắn tin Zalo
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <section className="section-spacing bg-gray-50">
        <div className="container-responsive text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-[#1a1a1a]">
            Cần hỗ trợ ngay lập tức?
          </h2>
          <p className="text-gray-600 mb-6 max-w-xl mx-auto">
            Liên hệ trực tiếp qua điện thoại để được tư vấn nhanh nhất
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href="tel:0983832373" 
              className="text-2xl font-bold text-[#1a1a1a] hover:text-[#dc2626] transition-colors flex items-center gap-3"
            >
              <Icon name="phone" className="text-[#dc2626]" />
              <span>0983 83 23 73</span>
            </a>
            <span className="text-gray-400">|</span>
            <p className="text-gray-600">
              Thứ 2 - Thứ 7: 9:00 - 19:00
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;