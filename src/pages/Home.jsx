import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Icon from '../components/ui/Icon';

// We'll create these components next
// import Testimonials from '../components/shared/Testimonials';
// import GalleryPreview from '../components/portfolio/GalleryPreview';
// import ProcessTimeline from '../components/shared/ProcessTimeline';
// import StatsCounter from '../components/shared/StatsCounter';

const Home = () => {
  // Stats data - will be moved to StatsCounter component
  const stats = [
    { number: '120+', label: 'Tác phẩm đã thực hiện', icon: 'check' },
    { number: '95%', label: 'Khách hàng hài long', icon: 'heart' },
    { number: '3+', label: 'Năm kinh nghiệm', icon: 'clock' },
    { number: '6', label: 'Phong cách thành thạo', icon: 'palette' }
  ];

  // Process steps - will be moved to ProcessTimeline
  const processSteps = [
    {
      step: '1',
      title: 'Tư vấn ý tưởng',
      description: 'Trao đổi ý tưởng, vị trí, kích thước qua điện thoại/Zalo',
      icon: 'comments'
    },
    {
      step: '2',
      title: 'Thiết kế mẫu',
      description: 'Phác thảo thiết kế riêng dựa trên ý tưởng của bạn',
      icon: 'palette'
    },
    {
      step: '3',
      title: 'Xác nhận & Đặt cọc',
      description: 'Duyệt mẫu thiết kế và đặt cọc 30% để giữ lịch',
      icon: 'check'
    },
    {
      step: '4',
      title: 'Thực hiện xăm',
      description: 'Xăm hình trong môi trường vô trùng tại studio',
      icon: 'paintBrush'
    },
    {
      step: '5',
      title: 'Hướng dẫn chăm sóc',
      description: 'Hướng dẫn chi tiết cách chăm sóc sau khi xăm',
      icon: 'shield'
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section - Updated */}
      <section className="relative min-h-[80vh] md:min-h-[85vh] flex items-center bg-gradient-to-br from-gray-50 via-white to-gray-50 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#dc2626] rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
          <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-[#1a1a1a] rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-gray-800 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
        </div>

        <div className="container-responsive relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-6">
              {/* Badge */}
              <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm border border-gray-200 px-5 py-2.5 rounded-full text-sm mb-6 shadow-sm">
                <div className="w-2 h-2 bg-[#dc2626] rounded-full animate-pulse"></div>
                <span className="font-medium">Studio tại Tây Ninh - Chất lượng hàng đầu</span>
              </div>
              
              {/* Main Heading */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight text-balance">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1a1a1a] via-[#2a2a2a] to-[#1a1a1a]">
                  Nghệ Thuật Trên Da
                </span>
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#dc2626] via-[#ef4444] to-[#dc2626]">
                  Đẳng Cấp & An Toàn
                </span>
              </h1>
              
              {/* Description */}
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed text-balance max-w-3xl mx-auto">
                Tattoo & Piercing chuyên nghiệp tại Tây Ninh. 
                Biến ý tưởng của bạn thành tác phẩm nghệ thuật đáng nhớ 
                với chất lượng hàng đầu và dịch vụ tận tâm.
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                <Button 
                  as={Link}
                  to="/booking"
                  variant="accent"
                  size="large"
                  className="shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                >
                  <Icon name="calendar" className="mr-2" />
                  Đặt lịch ngay
                </Button>
                <Button 
                  as="a"
                  href="tel:0983832373"
                  variant="primary"
                  size="large"
                  className="shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                >
                  <Icon name="phone" className="mr-2" />
                  Gọi 0983 83 23 73
                </Button>
                <Button 
                  as={Link}
                  to="/portfolio"
                  variant="secondary"
                  size="large"
                  className="border-2 hover:border-[#1a1a1a]"
                >
                  <Icon name="images" className="mr-2" />
                  Xem hình mẫu
                </Button>
              </div>
              
              {/* Trust Indicators */}
              <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center p-4 card bg-white/50 backdrop-blur-sm border border-gray-100 hover:border-gray-200 transition-colors">
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Icon name={stat.icon} className="text-[#1a1a1a]" />
                    </div>
                    <div className="text-2xl md:text-3xl font-bold text-[#1a1a1a]">{stat.number}</div>
                    <div className="text-gray-600 text-sm mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <Icon name="chevronDown" className="text-gray-400" />
        </div>
      </section>

      {/* Features Section - Updated */}
      <section className="section-spacing bg-white">
        <div className="container-responsive">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 text-[#dc2626] mb-3">
              <Icon name="star" />
              <span className="text-sm font-semibold">TẠI SAO CHỌN CHÚNG TÔI</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#1a1a1a]">
              Trải Nghiệm Khác Biệt
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-balance">
              Chúng tôi tập trung vào từng chi tiết để mang đến trải nghiệm tốt nhất
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: 'shield',
                title: 'An toàn tuyệt đối',
                description: 'Dụng cụ vô trùng một lần, mực xăm chính hãng, quy trình vệ sinh nghiêm ngặt',
                features: ['Vô trùng 100%', 'Mực chính hãng', 'Quy trình chuẩn']
              },
              {
                icon: 'palette',
                title: 'Thiết kế độc nhất',
                description: 'Mỗi hình xăm là một tác phẩm nghệ thuật riêng, thiết kế theo ý tưởng của bạn',
                features: ['Design riêng', 'Ý tưởng cá nhân', 'Chỉnh sửa miễn phí']
              },
              {
                icon: 'user',
                title: 'Nghệ sĩ chuyên nghiệp',
                description: 'Artist với 3+ năm kinh nghiệm, tư vấn tận tâm, kỹ thuật chuyên sâu',
                features: ['3+ năm kinh nghiệm', 'Tư vấn 1-1', 'Kỹ thuật chuyên sâu']
              }
            ].map((feature, index) => (
              <div 
                key={index} 
                className="card p-8 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 group relative overflow-hidden"
              >
                {/* Background Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-red-50 to-red-100 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon name={feature.icon} size="xl" className="text-[#dc2626]" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-[#1a1a1a] group-hover:text-[#dc2626] transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {feature.description}
                  </p>
                  
                  <ul className="space-y-2">
                    {feature.features.map((item, idx) => (
                      <li key={idx} className="flex items-center space-x-3">
                        <Icon name="check" className="text-green-500 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section - Will be replaced with ProcessTimeline component */}
      <section className="section-spacing bg-gray-50">
        <div className="container-responsive">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#1a1a1a]">
              Quy Trình Làm Việc
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Từ ý tưởng đến tác phẩm hoàn chỉnh chỉ qua 5 bước đơn giản
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-[#dc2626] via-gray-300 to-[#dc2626] hidden lg:block"></div>
            
            <div className="space-y-12 lg:space-y-0">
              {processSteps.map((step, index) => (
                <div 
                  key={step.step} 
                  className={`flex flex-col lg:flex-row items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
                >
                  {/* Content */}
                  <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-12 lg:text-right' : 'lg:pl-12'} mb-6 lg:mb-0`}>
                    <div className={`card p-6 max-w-md ${index % 2 === 0 ? 'lg:ml-auto' : 'lg:mr-auto'}`}>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-[#dc2626] text-white rounded-full flex items-center justify-center font-bold">
                          {step.step}
                        </div>
                        <h3 className="text-xl font-bold text-[#1a1a1a]">{step.title}</h3>
                      </div>
                      <p className="text-gray-600">{step.description}</p>
                    </div>
                  </div>
                  
                  {/* Icon Circle */}
                  <div className="relative z-10">
                    <div className="w-12 h-12 bg-white border-4 border-gray-100 rounded-full flex items-center justify-center shadow-lg">
                      <Icon name={step.icon} className="text-[#1a1a1a]" />
                    </div>
                  </div>
                  
                  {/* Empty Space */}
                  <div className="lg:w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Preview Section - Will be replaced with GalleryPreview component */}
      <section className="section-spacing bg-white">
        <div className="container-responsive">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 text-[#dc2626] mb-3">
              <Icon name="images" />
              <span className="text-sm font-semibold">TÁC PHẨM NỔI BẬT</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#1a1a1a]">
              Bộ Sưu Tập Hình Xăm
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Khám phá những tác phẩm ấn tượng đã được thực hiện tại studio
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                image: 'https://images.unsplash.com/photo-1611241893603-3c359704e0ee?w=400&h=500&fit=crop',
                style: 'Traditional',
                likes: 42
              },
              {
                image: 'https://images.unsplash.com/photo-1605647533135-51b5906087d0?w=400&h=500&fit=crop',
                style: 'Japanese',
                likes: 38
              },
              {
                image: 'https://images.unsplash.com/photo-1579546929662-711aa81148cf?w=400&h=500&fit=crop',
                style: 'Realism',
                likes: 56
              },
              {
                image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=500&fit=crop',
                style: 'Geometric',
                likes: 29
              }
            ].map((item, index) => (
              <Link
                key={index}
                to="/portfolio"
                className="group relative overflow-hidden rounded-xl"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.style}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{item.style}</span>
                    <div className="flex items-center space-x-1">
                      <Icon name="heart" size="sm" />
                      <span className="text-sm">{item.likes}</span>
                    </div>
                  </div>
                </div>
                
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-800 rounded-full text-xs font-medium">
                    {item.style}
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button
              as={Link}
              to="/portfolio"
              variant="accent"
              size="large"
              icon="arrowRight"
              iconPosition="right"
            >
              Xem tất cả hình mẫu
            </Button>
          </div>
        </div>
      </section>

      {/* Location & Contact - Updated */}
      <section className="section-spacing bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white">
        <div className="container-responsive">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Contact Info */}
              <div className="p-8 lg:p-12">
                <h2 className="text-3xl font-bold mb-6">
                  Đến thăm studio của chúng tôi
                </h2>
                
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                        <Icon name="location" />
                      </div>
                      <h3 className="text-xl font-semibold">Địa chỉ studio</h3>
                    </div>
                    <address className="text-gray-300 pl-15 not-italic text-lg">
                      467, TL825, Ấp Bình Tiền 2<br />
                      Xã Đức Hòa, Tỉnh Tây Ninh
                    </address>
                  </div>
                  
                  <div>
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                        <Icon name="phone" />
                      </div>
                      <h3 className="text-xl font-semibold">Liên hệ đặt lịch</h3>
                    </div>
                    <a 
                      href="tel:0983832373" 
                      className="text-2xl font-bold hover:text-[#dc2626] transition-colors block mb-2 pl-15"
                    >
                      0983 83 23 73 (Zalo)
                    </a>
                    <p className="text-gray-400 pl-15">
                      Gọi hoặc nhắn tin để được tư vấn miễn phí
                    </p>
                  </div>
                  
                  <div>
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                        <Icon name="clock" />
                      </div>
                      <h3 className="text-xl font-semibold">Giờ làm việc</h3>
                    </div>
                    <ul className="space-y-3 text-gray-300 pl-15">
                      <li className="flex justify-between items-center">
                        <span>Thứ 2 - Thứ 7:</span>
                        <span className="font-semibold text-white">9:00 - 19:00</span>
                      </li>
                      <li className="flex justify-between items-center">
                        <span>Chủ nhật:</span>
                        <span className="font-semibold text-[#dc2626]">Theo lịch hẹn</span>
                      </li>
                    </ul>
                  </div>
                  
                  <div className="pt-6">
                    <div className="flex flex-wrap gap-3">
                      <Button 
                        as={Link}
                        to="/contact"
                        variant="accent"
                        icon="map"
                      >
                        Xem bản đồ chỉ đường
                      </Button>
                      <Button 
                        as="a"
                        href="https://maps.app.goo.gl/?link=467-TL825-Ap-Binh-Tien-2"
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="secondary"
                        className="bg-white/10 hover:bg-white/20 border-white/20"
                        icon="externalLink"
                      >
                        Mở Google Maps
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Map & Social */}
              <div className="bg-gradient-to-br from-gray-900 to-black p-8 lg:p-12">
                <div className="h-full flex flex-col justify-between">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-[#dc2626] to-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Icon name="map" size="2xl" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">
                      Dễ dàng tìm đường
                    </h3>
                    <p className="text-gray-300 mb-8 max-w-md mx-auto">
                      Studio nằm ngay trục đường chính, dễ dàng di chuyển từ các khu vực lân cận
                    </p>
                    
                    <div className="flex flex-wrap justify-center gap-4">
                      <Button 
                        as="a"
                        href="https://goo.gl/maps/example"
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="accent"
                        size="small"
                        icon="location"
                      >
                        Chỉ đường với Google Maps
                      </Button>
                    </div>
                  </div>
                  
                  {/* Social Proof */}
                  <div className="mt-12 pt-8 border-t border-white/10">
                    <p className="text-gray-400 text-center mb-4">
                      Theo dõi chúng tôi trên
                    </p>
                    <div className="flex justify-center space-x-4">
                      {[
                        { icon: 'facebook', url: 'https://www.facebook.com/ttthanhtattoolongan', label: 'Facebook' },
                        { icon: 'instagram', url: 'https://instagram.com', label: 'Instagram' },
                        { icon: 'tiktok', url: 'https://tiktok.com', label: 'TikTok' },
                        { icon: 'youtube', url: 'https://youtube.com', label: 'YouTube' }
                      ].map((social) => (
                        <a
                          key={social.icon}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-12 h-12 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center transition-colors group"
                          aria-label={social.label}
                        >
                          <Icon 
                            name={social.icon} 
                            className="text-gray-300 group-hover:text-white" 
                          />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Updated */}
      <section className="section-spacing bg-gradient-to-r from-[#dc2626] to-red-600 text-white">
        <div className="container-responsive text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Sẵn sàng cho tác phẩm của bạn?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Liên hệ ngay để được tư vấn miễn phí và nhận ưu đãi đặc biệt
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              as={Link}
              to="/booking"
              variant="primary"
              size="large"
              className="bg-white text-[#dc2626] hover:bg-gray-100 hover:shadow-xl transform hover:-translate-y-1 transition-all"
            >
              <Icon name="calendar" className="mr-2" />
              Đặt lịch ngay
            </Button>
            <Button 
              as="a"
              href="tel:0983832373"
              variant="secondary"
              size="large"
              className="bg-white/10 hover:bg-white/20 border-white/30 hover:shadow-xl transform hover:-translate-y-1 transition-all"
            >
              <Icon name="phone" className="mr-2" />
              Gọi 0983 83 23 73
            </Button>
            <Button 
              as="a"
              href="https://www.facebook.com/ttthanhtattoolongan"
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="large"
              className="bg-white/10 hover:bg-white/20 border-white/30 hover:shadow-xl transform hover:-translate-y-1 transition-all"
            >
              <Icon name="facebook" className="mr-2" />
              Theo dõi Facebook
            </Button>
          </div>
          
          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-6 mt-12 pt-8 border-t border-white/20">
            {[
              { icon: 'shield', text: '100% An toàn' },
              { icon: 'check', text: 'Tư vấn miễn phí' },
              { icon: 'star', text: 'Chất lượng cao' },
              { icon: 'clock', text: 'Làm việc chuyên nghiệp' }
            ].map((badge, index) => (
              <div key={index} className="flex items-center space-x-2 text-sm">
                <Icon name={badge.icon} />
                <span>{badge.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;