import React, { useState } from 'react';
import Button from '../components/ui/Button';
import Icon from '../components/ui/Icon';
import { aftercareSteps } from '../data/mockData';

const Aftercare = () => {
  const [activeTab, setActiveTab] = useState('steps');

  const warnings = [
    {
      title: 'Tuyệt đối tránh',
      items: [
        'Không ngâm nước (bể bơi, biển) trong 2 tuần đầu',
        'Không gãi, cậy vảy',
        'Không để ánh nắng trực tiếp chiếu vào',
        'Không thoa kem, dầu không rõ nguồn gốc',
        'Không mặc quần áo bó sát vào vết xăm'
      ]
    },
    {
      title: 'Dấu hiệu cần đến gặp bác sĩ',
      items: [
        'Sưng đỏ kéo dài quá 3 ngày',
        'Chảy mủ, dịch vàng',
        'Sốt trên 38°C',
        'Đau nhức dữ dội',
        'Vết xăm có mùi hôi'
      ]
    }
  ];

  const products = [
    {
      name: 'Kem dưỡng chuyên dụng',
      description: 'Aquaphor, Bepanthen, hoặc kem dưỡng chuyên dụng cho tattoo',
      frequency: 'Thoa 2-3 lần/ngày trong 2 tuần'
    },
    {
      name: 'Xà phòng dịu nhẹ',
      description: 'Xà phòng trung tính, không mùi, không chứa cồn',
      frequency: 'Rửa nhẹ nhàng 2 lần/ngày'
    },
    {
      name: 'Kem chống nắng',
      description: 'SPF 50+ cho vùng xăm sau khi đã lành',
      frequency: 'Thoa khi ra nắng'
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-[#1a1a1a] text-white py-12 md:py-16">
        <div className="container-responsive text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Hướng Dẫn Chăm Sóc Sau Khi Xăm
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Chăm sóc đúng cách giúp hình xăm đẹp lâu và tránh nhiễm trùng
          </p>
        </div>
      </section>

      {/* Tabs Navigation */}
      <section className="section-spacing bg-white">
        <div className="container-responsive">
          <div className="flex flex-wrap gap-2 mb-8 border-b">
            <button
              onClick={() => setActiveTab('steps')}
              className={`px-4 py-3 font-medium border-b-2 transition-colors ${
                activeTab === 'steps'
                  ? 'border-[#dc2626] text-[#dc2626]'
                  : 'border-transparent text-gray-600 hover:text-[#1a1a1a]'
              }`}
            >
              <Icon name="check" className="inline mr-2" />
              6 Bước Chăm Sóc
            </button>
            <button
              onClick={() => setActiveTab('warnings')}
              className={`px-4 py-3 font-medium border-b-2 transition-colors ${
                activeTab === 'warnings'
                  ? 'border-[#dc2626] text-[#dc2626]'
                  : 'border-transparent text-gray-600 hover:text-[#1a1a1a]'
              }`}
            >
              <Icon name="warning" className="inline mr-2" />
              Lưu Ý Quan Trọng
            </button>
            <button
              onClick={() => setActiveTab('products')}
              className={`px-4 py-3 font-medium border-b-2 transition-colors ${
                activeTab === 'products'
                  ? 'border-[#dc2626] text-[#dc2626]'
                  : 'border-transparent text-gray-600 hover:text-[#1a1a1a]'
              }`}
            >
              <Icon name="shield" className="inline mr-2" />
              Sản Phẩm Cần Dùng
            </button>
            <button
              onClick={() => setActiveTab('timeline')}
              className={`px-4 py-3 font-medium border-b-2 transition-colors ${
                activeTab === 'timeline'
                  ? 'border-[#dc2626] text-[#dc2626]'
                  : 'border-transparent text-gray-600 hover:text-[#1a1a1a]'
              }`}
            >
              <Icon name="clock" className="inline mr-2" />
              Timeline Phục Hồi
            </button>
          </div>

          {/* Tab Content */}
          <div className="min-h-[400px]">
            {activeTab === 'steps' && (
              <div className="space-y-8">
                <h2 className="text-2xl font-bold text-[#1a1a1a] mb-6">
                  6 Bước Chăm Sóc Cơ Bản
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {aftercareSteps.map((step) => (
                    <div key={step.step} className="card p-6">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center">
                            <Icon name={step.icon} className="text-[#dc2626]" />
                          </div>
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="w-6 h-6 bg-[#dc2626] text-white rounded-full flex items-center justify-center text-sm font-bold">
                              {step.step}
                            </span>
                            <h3 className="font-bold text-lg text-[#1a1a1a]">
                              {step.title}
                            </h3>
                          </div>
                          <p className="text-gray-600 text-sm">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'warnings' && (
              <div className="space-y-8">
                <h2 className="text-2xl font-bold text-[#1a1a1a] mb-6">
                  Những Điều Cần Tránh
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {warnings.map((section, index) => (
                    <div key={index} className="card p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          index === 0 ? 'bg-red-50' : 'bg-yellow-50'
                        }`}>
                          <Icon 
                            name={index === 0 ? 'times' : 'warning'} 
                            className={index === 0 ? 'text-red-600' : 'text-yellow-600'}
                          />
                        </div>
                        <h3 className="font-bold text-xl text-[#1a1a1a]">
                          {section.title}
                        </h3>
                      </div>
                      
                      <ul className="space-y-3">
                        {section.items.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start gap-2">
                            <Icon 
                              name="check" 
                              size="sm" 
                              className={`mt-0.5 flex-shrink-0 ${
                                index === 0 ? 'text-red-500' : 'text-yellow-500'
                              }`}
                            />
                            <span className="text-gray-700">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'products' && (
              <div className="space-y-8">
                <h2 className="text-2xl font-bold text-[#1a1a1a] mb-6">
                  Sản Phẩm Chăm Sóc Được Khuyên Dùng
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {products.map((product, index) => (
                    <div key={index} className="card p-6">
                      <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mb-4">
                        <Icon name="shield" className="text-blue-600" />
                      </div>
                      <h3 className="font-bold text-lg text-[#1a1a1a] mb-2">
                        {product.name}
                      </h3>
                      <p className="text-gray-600 text-sm mb-4">
                        {product.description}
                      </p>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="flex items-center gap-2 text-sm">
                          <Icon name="clock" className="text-gray-500" />
                          <span className="font-medium text-gray-700">{product.frequency}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                  <div className="flex items-start gap-3">
                    <Icon name="info" className="text-yellow-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-yellow-800 mb-2">
                        Lưu Ý Khi Mua Sản Phẩm
                      </h4>
                      <ul className="text-sm text-yellow-700 space-y-2">
                        <li>• Mua tại nhà thuốc uy tín, tránh mua hàng trôi nổi</li>
                        <li>• Kiểm tra hạn sử dụng và nguồn gốc sản phẩm</li>
                        <li>• Không dùng chung sản phẩm với người khác</li>
                        <li>• Ngưng sử dụng ngay nếu có kích ứng</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'timeline' && (
              <div className="space-y-8">
                <h2 className="text-2xl font-bold text-[#1a1a1a] mb-6">
                  Timeline Phục Hồi
                </h2>
                
                <div className="relative">
                  <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 h-full w-0.5 bg-gray-200"></div>
                  
                  <div className="space-y-8">
                    {[
                      {
                        time: '0-24 giờ đầu',
                        title: 'Giai đoạn chảy dịch',
                        description: 'Vết xăm có thể chảy dịch màu. Giữ băng gạc, tránh chạm tay.',
                        status: 'critical'
                      },
                      {
                        time: 'Ngày 2-3',
                        title: 'Khô và căng da',
                        description: 'Da bắt đầu khô, cảm giác căng. Bắt đầu thoa kem dưỡng.',
                        status: 'warning'
                      },
                      {
                        time: 'Tuần 1-2',
                        title: 'Bong vảy',
                        description: 'Da bong vảy nhẹ. Không cậy vảy, tiếp tục dưỡng ẩm.',
                        status: 'normal'
                      },
                      {
                        time: 'Tuần 3-4',
                        title: 'Ổn định bề mặt',
                        description: 'Da phục hồi, màu sắc bắt đầu ổn định. Tránh nắng.',
                        status: 'good'
                      },
                      {
                        time: 'Tháng 1-3',
                        title: 'Hoàn thiện',
                        description: 'Da hoàn toàn phục hồi. Màu sắc ổn định, có thể ra nắng với kem chống nắng.',
                        status: 'excellent'
                      }
                    ].map((stage, index) => (
                      <div key={index} className="flex items-start gap-4 md:gap-8">
                        <div className="flex-shrink-0 relative z-10">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            stage.status === 'critical' ? 'bg-red-100 border-2 border-red-300' :
                            stage.status === 'warning' ? 'bg-yellow-100 border-2 border-yellow-300' :
                            stage.status === 'normal' ? 'bg-blue-100 border-2 border-blue-300' :
                            'bg-green-100 border-2 border-green-300'
                          }`}>
                            <div className={`w-4 h-4 rounded-full ${
                              stage.status === 'critical' ? 'bg-red-600' :
                              stage.status === 'warning' ? 'bg-yellow-600' :
                              stage.status === 'normal' ? 'bg-blue-600' :
                              'bg-green-600'
                            }`}></div>
                          </div>
                        </div>
                        
                        <div className="card p-6 flex-grow">
                          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-3">
                            <h3 className="font-bold text-lg text-[#1a1a1a]">
                              {stage.title}
                            </h3>
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                              stage.status === 'critical' ? 'bg-red-100 text-red-800' :
                              stage.status === 'warning' ? 'bg-yellow-100 text-yellow-800' :
                              stage.status === 'normal' ? 'bg-blue-100 text-blue-800' :
                              'bg-green-100 text-green-800'
                            }`}>
                              {stage.time}
                            </span>
                          </div>
                          <p className="text-gray-600">
                            {stage.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="section-spacing bg-red-50">
        <div className="container-responsive">
          <div className="card bg-white p-8 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Icon name="warning" size="xl" className="text-red-600" />
            </div>
            
            <h2 className="text-2xl font-bold mb-4 text-[#1a1a1a]">
              Cần Hỗ Trợ Khẩn Cấp?
            </h2>
            
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Nếu có dấu hiệu nhiễm trùng nghiêm trọng, hãy liên hệ ngay
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a 
                href="tel:0983832373" 
                className="text-2xl font-bold text-[#1a1a1a] hover:text-[#dc2626] transition-colors flex items-center gap-3"
              >
                <Icon name="phone" className="text-[#dc2626]" />
                <span>0983 83 23 73</span>
              </a>
              
              <span className="text-gray-400 hidden sm:inline">|</span>
              
              <p className="text-gray-600">
                Hoặc đến cơ sở y tế gần nhất
              </p>
            </div>
            
            <div className="mt-8 pt-8 border-t">
              <p className="text-sm text-gray-500 mb-4">
                Studio mở cửa hỗ trợ khách hàng:
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Icon name="clock" className="text-gray-500" />
                  <span className="text-gray-600">Thứ 2 - Thứ 7: 9:00 - 19:00</span>
                </div>
                <div className="flex items-center gap-2">
                  <Icon name="location" className="text-gray-500" />
                  <span className="text-gray-600">467, TL825, Ấp Bình Tiền 2, Tây Ninh</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Aftercare;