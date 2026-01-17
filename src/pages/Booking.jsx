import React, { useState } from 'react';
import Button from '../components/ui/Button';
import Icon from '../components/ui/Icon';
import { tattooStyles, pricingData } from '../data/mockData';
import LoadingSpinner from '../components/ui/LoadingSpinner';

const Booking = () => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    style: '',
    description: '',
    date: '',
    size: '',
    placement: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const nextStep = () => setStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    alert('Đặt lịch thành công! Chúng tôi sẽ liên hệ xác nhận trong vòng 24 giờ.');
    
    // Reset form
    setFormData({
      name: '',
      phone: '',
      email: '',
      style: '',
      description: '',
      date: '',
      size: '',
      placement: ''
    });
    setStep(1);
    setIsSubmitting(false);
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-[#dc2626] text-white rounded-full flex items-center justify-center font-bold">
                1
              </div>
              <h3 className="text-xl font-bold text-[#1a1a1a]">
                Thông tin cá nhân
              </h3>
            </div>
            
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
                  placeholder="Nguyễn Văn A"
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
                  placeholder="0983 83 23 73"
                  required
                />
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
                  placeholder="example@gmail.com"
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-[#dc2626] text-white rounded-full flex items-center justify-center font-bold">
                2
              </div>
              <h3 className="text-xl font-bold text-[#1a1a1a]">
                Thông tin hình xăm
              </h3>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phong cách xăm *
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {tattooStyles.map((style) => (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, style: style.name }))}
                    className={`p-4 border rounded-lg text-center transition-all ${
                      formData.style === style.name
                        ? 'border-[#dc2626] bg-red-50'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <div className="flex flex-col items-center">
                      <Icon name={style.icon} className="w-6 h-6 mb-2 text-[#1a1a1a]" />
                      <span className="font-medium">{style.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Kích thước dự kiến
                </label>
                <select
                  name="size"
                  value={formData.size}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#dc2626] focus:border-transparent outline-none"
                >
                  <option value="">Chọn kích thước</option>
                  <option value="small">Nhỏ (5-10cm)</option>
                  <option value="medium">Trung (10-20cm)</option>
                  <option value="large">Lớn (20-30cm)</option>
                  <option value="xlarge">Rất lớn (30cm+)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Vị trí xăm
                </label>
                <select
                  name="placement"
                  value={formData.placement}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#dc2626] focus:border-transparent outline-none"
                >
                  <option value="">Chọn vị trí</option>
                  <option value="arm">Cánh tay</option>
                  <option value="forearm">Cẳng tay</option>
                  <option value="chest">Ngực</option>
                  <option value="back">Lưng</option>
                  <option value="leg">Chân</option>
                  <option value="other">Vị trí khác</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mô tả ý tưởng
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows="4"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#dc2626] focus:border-transparent outline-none"
                placeholder="Mô tả chi tiết về hình xăm bạn muốn: ý nghĩa, màu sắc, hình ảnh tham khảo..."
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-[#dc2626] text-white rounded-full flex items-center justify-center font-bold">
                3
              </div>
              <h3 className="text-xl font-bold text-[#1a1a1a]">
                Chọn thời gian
              </h3>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ngày hẹn mong muốn *
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#dc2626] focus:border-transparent outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Khung giờ ưu tiên
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {['9:00-12:00', '13:00-16:00', '16:00-19:00'].map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, timeSlot: time }))}
                    className={`p-3 border rounded-lg text-center ${
                      formData.timeSlot === time
                        ? 'border-[#dc2626] bg-red-50'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <Icon name="clock" className="w-5 h-5 mx-auto mb-1 text-gray-600" />
                    <span className="text-sm font-medium">{time}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Pricing Reference */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Icon name="info" className="text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-blue-800 font-medium mb-2">
                    Tham khảo bảng giá
                  </p>
                  <div className="space-y-2">
                    {pricingData.slice(0, 3).map((item, index) => (
                      <div key={index} className="text-sm text-blue-700 flex justify-between">
                        <span>{item.size}:</span>
                        <span className="font-medium">{item.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Icon name="warning" className="text-yellow-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-yellow-800 font-medium mb-1">
                    Lưu ý quan trọng
                  </p>
                  <ul className="text-xs text-yellow-700 space-y-1">
                    <li>• Đến đúng giờ hẹn, đến trễ quá 30 phút sẽ hủy lịch</li>
                    <li>• Mang theo hình ảnh tham khảo nếu có</li>
                    <li>• Không uống rượu bia, chất kích thích trước khi xăm 24h</li>
                    <li>• Thanh toán 30% tiền cọc khi xác nhận lịch</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-[#dc2626] text-white rounded-full flex items-center justify-center font-bold">
                4
              </div>
              <h3 className="text-xl font-bold text-[#1a1a1a]">
                Xác nhận thông tin
              </h3>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Họ tên</p>
                    <p className="font-semibold">{formData.name || 'Chưa nhập'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Số điện thoại</p>
                    <p className="font-semibold">{formData.phone || 'Chưa nhập'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Phong cách</p>
                    <p className="font-semibold">{formData.style || 'Chưa chọn'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Kích thước</p>
                    <p className="font-semibold">
                      {formData.size === 'small' ? 'Nhỏ (5-10cm)' :
                       formData.size === 'medium' ? 'Trung (10-20cm)' :
                       formData.size === 'large' ? 'Lớn (20-30cm)' :
                       formData.size === 'xlarge' ? 'Rất lớn (30cm+)' : 'Chưa chọn'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Ngày hẹn</p>
                    <p className="font-semibold">{formData.date || 'Chưa chọn'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Vị trí</p>
                    <p className="font-semibold">
                      {formData.placement === 'arm' ? 'Cánh tay' :
                       formData.placement === 'forearm' ? 'Cẳng tay' :
                       formData.placement === 'chest' ? 'Ngực' :
                       formData.placement === 'back' ? 'Lưng' :
                       formData.placement === 'leg' ? 'Chân' :
                       formData.placement === 'other' ? 'Vị trí khác' : 'Chưa chọn'}
                    </p>
                  </div>
                </div>
                
                <div>
                  <p className="text-sm text-gray-500">Mô tả ý tưởng</p>
                  <p className="font-semibold">{formData.description || 'Chưa nhập'}</p>
                </div>
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <Icon name="check" className="text-green-600 flex-shrink-0" />
                <div>
                  <p className="text-sm text-green-800 font-medium">
                    Đặt lịch thành công!
                  </p>
                  <p className="text-xs text-green-700">
                    Chúng tôi sẽ liên hệ xác nhận lịch hẹn và báo giá chi tiết trong vòng 24 giờ.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const isStepValid = () => {
    switch (step) {
      case 1:
        return formData.name.trim() && formData.phone.trim();
      case 2:
        return formData.style.trim();
      case 3:
        return formData.date.trim();
      case 4:
        return true;
      default:
        return false;
    }
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#1a1a1a] to-gray-900 text-white py-12 md:py-16">
        <div className="container-responsive text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Đặt Lịch Xăm Hình
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Điền thông tin để đặt lịch hẹn với nghệ sĩ
          </p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="section-spacing bg-white">
        <div className="container-responsive">
          <div className="max-w-3xl mx-auto">
            {/* Progress Steps */}
            <div className="flex justify-between mb-8 relative">
              <div className="absolute top-4 left-0 right-0 h-0.5 bg-gray-200 -z-10"></div>
              {[1, 2, 3, 4].map((stepNumber) => (
                <div key={stepNumber} className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                    step === stepNumber
                      ? 'bg-[#dc2626] text-white'
                      : step > stepNumber
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}>
                    {step > stepNumber ? <Icon name="check" size="sm" /> : stepNumber}
                  </div>
                  <span className="text-xs mt-2 text-gray-600">
                    {['Thông tin', 'Chi tiết', 'Thời gian', 'Xác nhận'][stepNumber - 1]}
                  </span>
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="card p-6 md:p-8">
              {renderStep()}

              <div className="flex justify-between mt-8 pt-6 border-t">
                {step > 1 ? (
                  <Button
                    type="button"
                    onClick={prevStep}
                    variant="secondary"
                    icon="chevronRight"
                    iconPosition="left"
                  >
                    Quay lại
                  </Button>
                ) : (
                  <div></div>
                )}

                {step < 4 ? (
                  <Button
                    type="button"
                    onClick={nextStep}
                    variant="accent"
                    disabled={!isStepValid()}
                    icon="chevronRight"
                    iconPosition="right"
                  >
                    Tiếp tục
                  </Button>
                ) : (
                  <Button
                  type="submit"
                  variant="accent"
                  icon={isSubmitting ? null : "check"}
                  iconPosition="right"
                  isLoading={isSubmitting}
                  loadingComponent={<LoadingSpinner size="sm" variant="white" />}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Đang xử lý...' : 'Xác nhận đặt lịch'}
                </Button>
                )}
              </div>
            </form>

            {/* Quick Contact */}
            <div className="mt-8 text-center">
              <p className="text-gray-600 mb-4">
                Cần hỗ trợ nhanh? Liên hệ trực tiếp:
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  as="a"
                  href="tel:0983832373"
                  variant="secondary"
                  size="small"
                  icon="phone"
                >
                  0983 83 23 73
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
                  Zalo
                </Button>
                <Button
                  as="a"
                  href="https://www.facebook.com/ttthanhtattoolongan"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="small"
                  icon="facebook"
                >
                  Facebook
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-spacing bg-gray-50">
        <div className="container-responsive text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-[#1a1a1a]">
            Ưu đãi đặc biệt
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="card p-6 bg-white">
              <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="percent" className="text-[#dc2626]" />
              </div>
              <h3 className="font-bold text-lg mb-2">Giảm 10%</h3>
              <p className="text-gray-600 text-sm">
                Cho lần xăm đầu tiên tại studio
              </p>
            </div>
            <div className="card p-6 bg-white">
              <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="check" className="text-[#dc2626]" />
              </div>
              <h3 className="font-bold text-lg mb-2">Tư vấn miễn phí</h3>
              <p className="text-gray-600 text-sm">
                Tư vấn thiết kế không tính phí
              </p>
            </div>
            <div className="card p-6 bg-white">
              <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="shield" className="text-[#dc2626]" />
              </div>
              <h3 className="font-bold text-lg mb-2">Bảo hành chỉnh sửa</h3>
              <p className="text-gray-600 text-sm">
                Bảo hành 1 tháng nếu có lỗi kỹ thuật
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Booking;