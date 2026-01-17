import React, { useState } from 'react';
import Button from '../components/ui/Button';
import Icon from '../components/ui/Icon';
import { faqData } from '../data/mockData';
import Modal from '../components/ui/Modal';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import FAQAccordion from '../components/shared/FAQAccordion';
import ContactCard from '../components/shared/ContactCard';
import WorkingHours from '../components/shared/WorkingHours';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [activeFaq, setActiveFaq] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);
  
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // Show success modal instead of alert
  setShowSuccessModal(true);
  setIsSubmitting(false);
  
  // Reset form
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
            <ContactCard 
              title="Thông tin liên hệ"
              variant="default"
              showActionButtons={true}
            />
            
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
                  icon={isSubmitting ? null : "envelope"}
                  isLoading={isSubmitting}
                  loadingComponent={<LoadingSpinner size="sm" variant="white" />}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Đang gửi...' : 'Gửi tin nhắn'}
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
              
              <FAQAccordion 
                faqs={faqData}
                defaultOpen={[0]} // Mở câu đầu tiên mặc định
              />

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

      <Modal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        title="Gửi tin nhắn thành công!"
        size="sm"
      >
        <div className="text-center py-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="check" size="xl" className="text-green-600" />
          </div>
          <p className="text-gray-600 mb-6">
            Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi trong thời gian sớm nhất.
          </p>
          <Button
            onClick={() => setShowSuccessModal(false)}
            variant="accent"
            fullWidth
          >
            Đóng
          </Button>
        </div>
      </Modal>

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