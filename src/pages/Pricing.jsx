import React, { useState } from 'react';
import Button from '../components/ui/Button';
import Icon from '../components/ui/Icon';
import { pricingData, tattooStyles } from '../data/mockData';

const Pricing = () => {
  const [activeTab, setActiveTab] = useState('bySize');

  const stylePrices = [
    { style: 'Traditional', basePrice: '1.000.000', factor: '1.0x' },
    { style: 'Japanese', basePrice: '1.200.000', factor: '1.2x' },
    { style: 'Realism', basePrice: '1.500.000', factor: '1.5x' },
    { style: 'Geometric', basePrice: '1.100.000', factor: '1.1x' },
    { style: 'Watercolor', basePrice: '1.300.000', factor: '1.3x' },
    { style: 'Minimalist', basePrice: '800.000', factor: '0.8x' }
  ];

  const additionalCosts = [
    { item: 'Thiết kế riêng', price: '200.000 - 500.000 VNĐ', notes: 'Tùy độ phức tạp' },
    { item: 'Chỉnh sửa hình cũ', price: 'Liên hệ báo giá', notes: 'Tùy tình trạng hình cũ' },
    { item: 'Cover-up', price: '+30% giá gốc', notes: 'Để che hình cũ' },
    { item: 'Vị trí khó', price: '+20% giá gốc', notes: 'Xương sườn, bàn tay, cổ...' }
  ];

  const calculatePrice = (size, style) => {
    const sizeRanges = {
      'Nhỏ (5-10cm)': { min: 500000, max: 1500000 },
      'Trung (10-20cm)': { min: 1500000, max: 3000000 },
      'Lớn (20-30cm)': { min: 3000000, max: 6000000 },
      'Full sleeve': { min: 8000000, max: 15000000 }
    };

    const styleFactors = {
      'Traditional': 1.0,
      'Japanese': 1.2,
      'Realism': 1.5,
      'Geometric': 1.1,
      'Watercolor': 1.3,
      'Minimalist': 0.8
    };

    const range = sizeRanges[size];
    const factor = styleFactors[style] || 1.0;
    
    if (!range) return 'Liên hệ báo giá';
    
    const min = Math.round(range.min * factor);
    const max = Math.round(range.max * factor);
    
    return `${min.toLocaleString()} - ${max.toLocaleString()} VNĐ`;
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#1a1a1a] to-gray-900 text-white py-12 md:py-16">
        <div className="container-responsive text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Bảng Giá Dịch Vụ
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Giá cả minh bạch, không phát sinh chi phí ẩn
          </p>
        </div>
      </section>

      {/* Pricing Tabs */}
      <section className="section-spacing bg-white">
        <div className="container-responsive">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-[#1a1a1a]">
              Báo Giá Chi Tiết
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Giá có thể thay đổi tùy theo độ phức tạp và thời gian thực hiện
            </p>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            <button
              onClick={() => setActiveTab('bySize')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                activeTab === 'bySize'
                  ? 'bg-[#dc2626] text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Icon name="expand" className="inline mr-2" />
              Theo Kích Thước
            </button>
            <button
              onClick={() => setActiveTab('byStyle')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                activeTab === 'byStyle'
                  ? 'bg-[#dc2626] text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Icon name="palette" className="inline mr-2" />
              Theo Phong Cách
            </button>
            <button
              onClick={() => setActiveTab('calculator')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                activeTab === 'calculator'
                  ? 'bg-[#dc2626] text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Icon name="calculator" className="inline mr-2" />
              Tính Giá Tự Động
            </button>
          </div>

          {/* Tab Content */}
          <div className="min-h-[400px]">
            {activeTab === 'bySize' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {pricingData.map((item, index) => (
                    <div 
                      key={index} 
                      className={`card p-6 text-center transition-all hover:shadow-lg ${
                        index === 1 ? 'ring-2 ring-[#dc2626] transform scale-105' : ''
                      }`}
                    >
                      {index === 1 && (
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                          <span className="bg-[#dc2626] text-white px-3 py-1 rounded-full text-sm font-medium">
                            Phổ biến nhất
                          </span>
                        </div>
                      )}
                      
                      <div className="mb-4">
                        <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">
                          {item.size}
                        </h3>
                        <div className="text-2xl font-bold text-[#dc2626] mb-2">
                          {item.price}
                        </div>
                        <div className="text-sm text-gray-500 mb-3">
                          {item.time}
                        </div>
                      </div>
                      
                      <p className="text-gray-600 text-sm mb-6">
                        {item.description}
                      </p>
                      
                      <Button
                        as="a"
                        href="tel:0983832373"
                        variant={index === 1 ? "accent" : "secondary"}
                        size="small"
                        fullWidth
                        icon="phone"
                      >
                        Gọi báo giá chi tiết
                      </Button>
                    </div>
                  ))}
                </div>

                {/* Additional Costs */}
                <div className="mt-12">
                  <h3 className="text-2xl font-bold mb-6 text-[#1a1a1a] text-center">
                    Chi Phí Phát Sinh (Nếu Có)
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {additionalCosts.map((cost, index) => (
                      <div key={index} className="card p-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-semibold text-[#1a1a1a]">{cost.item}</h4>
                            <p className="text-sm text-gray-500 mt-1">{cost.notes}</p>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-[#1a1a1a]">{cost.price}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'byStyle' && (
              <div className="space-y-8">
                <div className="card overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-gray-50">
                          <th className="text-left p-4 font-semibold text-[#1a1a1a]">Phong cách</th>
                          <th className="text-left p-4 font-semibold text-[#1a1a1a]">Giá cơ bản (10cm)</th>
                          <th className="text-left p-4 font-semibold text-[#1a1a1a]">Hệ số nhân</th>
                          <th className="text-left p-4 font-semibold text-[#1a1a1a]">Mô tả</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {stylePrices.map((style, index) => (
                          <tr key={index} className="hover:bg-gray-50 transition-colors">
                            <td className="p-4">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                                  <Icon 
                                    name={tattooStyles.find(s => s.name === style.style)?.icon || 'palette'} 
                                    size="sm" 
                                    className="text-[#1a1a1a]"
                                  />
                                </div>
                                <span className="font-medium">{style.style}</span>
                              </div>
                            </td>
                            <td className="p-4">
                              <div className="font-bold text-[#1a1a1a]">{style.basePrice} VNĐ</div>
                            </td>
                            <td className="p-4">
                              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                                {style.factor}
                              </span>
                            </td>
                            <td className="p-4">
                              <span className="text-gray-600 text-sm">
                                {tattooStyles.find(s => s.name === style.style)?.description}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <div className="flex items-start gap-3">
                    <Icon name="info" className="text-blue-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-blue-800 mb-2">
                        Cách Tính Giá Theo Phong Cách
                      </h4>
                      <p className="text-blue-700 text-sm mb-3">
                        Giá = (Giá theo kích thước) × (Hệ số phong cách)
                      </p>
                      <div className="bg-white rounded-lg p-4">
                        <p className="text-sm text-gray-600 mb-2">
                          <strong>Ví dụ:</strong> Hình Japanese kích thước Trung (10-20cm)
                        </p>
                        <p className="text-sm text-gray-600">
                          Giá cơ bản: 1.500.000 - 3.000.000 VNĐ<br />
                          Hệ số Japanese: 1.2x<br />
                          <strong>Giá thực tế:</strong> 1.800.000 - 3.600.000 VNĐ
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'calculator' && (
              <div className="space-y-8">
                <div className="card p-8">
                  <h3 className="text-2xl font-bold mb-6 text-[#1a1a1a] text-center">
                    Tính Giá Ước Tính
                  </h3>
                  
                  <div className="max-w-md mx-auto space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Chọn kích thước
                      </label>
                      <select 
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#dc2626] focus:border-transparent outline-none"
                        id="sizeSelect"
                      >
                        <option value="">Chọn kích thước</option>
                        {pricingData.map((item, index) => (
                          <option key={index} value={item.size}>{item.size}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Chọn phong cách
                      </label>
                      <select 
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#dc2626] focus:border-transparent outline-none"
                        id="styleSelect"
                      >
                        <option value="">Chọn phong cách</option>
                        {tattooStyles.map((style) => (
                          <option key={style.id} value={style.name}>{style.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Vị trí xăm
                      </label>
                      <select 
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#dc2626] focus:border-transparent outline-none"
                        id="placementSelect"
                      >
                        <option value="normal">Vị trí thông thường</option>
                        <option value="difficult">Vị trí khó (+20%)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Loại hình
                      </label>
                      <select 
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#dc2626] focus:border-transparent outline-none"
                        id="typeSelect"
                      >
                        <option value="new">Hình mới</option>
                        <option value="coverup">Cover-up (+30%)</option>
                        <option value="modify">Chỉnh sửa hình cũ (Liên hệ)</option>
                      </select>
                    </div>

                    <Button
                      variant="accent"
                      fullWidth
                      size="large"
                      icon="calculator"
                      onClick={() => {
                        const size = document.getElementById('sizeSelect').value;
                        const style = document.getElementById('styleSelect').value;
                        
                        if (!size || !style) {
                          alert('Vui lòng chọn kích thước và phong cách');
                          return;
                        }
                        
                        const price = calculatePrice(size, style);
                        alert(`Giá ước tính: ${price}\n\nLưu ý: Đây là giá tham khảo. Vui lòng liên hệ để được báo giá chính xác.`);
                      }}
                    >
                      Tính Giá Ước Tính
                    </Button>
                  </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                  <div className="flex items-start gap-3">
                    <Icon name="warning" className="text-yellow-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-yellow-800 mb-2">
                        Lưu ý về báo giá
                      </h4>
                      <ul className="text-sm text-yellow-700 space-y-2">
                        <li>• Giá trên chỉ mang tính chất tham khảo</li>
                        <li>• Giá chính xác sẽ được báo sau khi tư vấn trực tiếp</li>
                        <li>• Giá có thể thay đổi tùy độ phức tạp của thiết kế</li>
                        <li>• Đặt cọc 30% để giữ lịch và bắt đầu thiết kế</li>
                        <li>• Thanh toán phần còn lại sau khi hoàn thành</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Payment Info */}
      <section className="section-spacing bg-gray-50">
        <div className="container-responsive">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-[#1a1a1a]">
              Chính Sách Thanh Toán
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Minh bạch, rõ ràng, không phát sinh chi phí ẩn
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="card p-6 text-center">
              <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="check" className="text-green-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Đặt cọc 30%</h3>
              <p className="text-gray-600 text-sm">
                Khi xác nhận lịch hẹn và bắt đầu thiết kế
              </p>
            </div>
            <div className="card p-6 text-center">
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="creditCard" className="text-blue-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Thanh toán 70% còn lại</h3>
              <p className="text-gray-600 text-sm">
                Sau khi hoàn thành hình xăm
              </p>
            </div>
            <div className="card p-6 text-center">
              <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="shield" className="text-purple-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Hỗ trợ trả góp</h3>
              <p className="text-gray-600 text-sm">
                Qua thẻ tín dụng hoặc dịch vụ trả góp (liên hệ chi tiết)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-spacing bg-[#1a1a1a] text-white">
        <div className="container-responsive text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Muốn báo giá chính xác?
          </h2>
          <p className="text-gray-300 mb-6 max-w-xl mx-auto">
            Gửi hình ảnh tham khảo để được báo giá chi tiết và chính xác nhất
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              as="a"
              href="https://zalo.me/0983832373"
              target="_blank"
              rel="noopener noreferrer"
              variant="accent"
              size="large"
              icon="whatsapp"
            >
              Gửi hình qua Zalo
            </Button>
            <Button
              as="a"
              href="tel:0983832373"
              variant="secondary"
              size="large"
              className="bg-white/10 hover:bg-white/20 border-white/20"
              icon="phone"
            >
              Gọi ngay để báo giá
            </Button>
          </div>
          <p className="mt-6 text-sm text-gray-400">
            Hoặc đến trực tiếp studio để được tư vấn và đo kích thước
          </p>
        </div>
      </section>
    </div>
  );
};

export default Pricing;