import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    'Dịch vụ': [
      { name: 'Đặt lịch xăm', path: '/booking' },
      { name: 'Bảng giá', path: '/pricing' },
      { name: 'Hướng dẫn chăm sóc', path: '/aftercare' },
      { name: 'Cover-up & Sửa hình', path: '/services' },
    ],
    'Hình mẫu': [
      { name: 'Tất cả mẫu', path: '/portfolio' },
      { name: 'Traditional', path: '/portfolio?style=traditional' },
      { name: 'Japanese', path: '/portfolio?style=japanese' },
      { name: 'Realism', path: '/portfolio?style=realism' },
      { name: 'Geometric', path: '/portfolio?style=geometric' },
    ],
    'Thông tin': [
      { name: 'Nghệ sĩ', path: '/artist' },
      { name: 'Blog & Kiến thức', path: '/blog' },
      { name: 'Câu hỏi thường gặp', path: '/faq' },
      { name: 'Studio & Thiết bị', path: '/studio' },
      { name: 'Câu chuyện khách hàng', path: '/testimonials' },
    ],
    'Liên hệ': [
      { name: 'Liên hệ & Bản đồ', path: '/contact' },
      { name: 'Chính sách bảo mật', path: '/privacy' },
      { name: 'Điều khoản dịch vụ', path: '/terms' },
    ]
  };

  const contactInfo = [
    {
      icon: 'location',
      title: 'Địa chỉ studio',
      content: '467, TL825, Ấp Bình Tiền 2, Xã Đức Hòa, Tỉnh Tây Ninh',
      link: 'https://maps.app.goo.gl/?link=467-TL825-Ap-Binh-Tien-2',
      linkText: 'Xem trên bản đồ'
    },
    {
      icon: 'phone',
      title: 'Điện thoại / Zalo',
      content: '0983 83 23 73',
      link: 'tel:0983832373',
      linkText: 'Gọi ngay'
    },
    {
      icon: 'clock',
      title: 'Giờ làm việc',
      content: 'Thứ 2 - Thứ 7: 9:00 - 19:00',
      subContent: 'Chủ nhật: Theo lịch hẹn',
      note: 'Liên hệ trước khi đến'
    }
  ];

  return (
    <footer className="bg-[#1a1a1a] text-white">
      <div className="container-responsive">
        <div className="section-spacing">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
            
            {/* Studio Info */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center">
                    <span className="text-[#1a1a1a] font-bold text-lg">1973</span>
                  </div>
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-[#dc2626] rounded-full animate-pulse"></div>
                </div>
                <div>
                  <h3 className="text-xl font-bold">1973 Ink Studio</h3>
                  <p className="text-sm text-gray-400">Tattoo & Piercing tại Tây Ninh</p>
                </div>
              </div>
              
              <p className="text-gray-300 leading-relaxed text-sm">
                Chuyên về các phong cách tattoo truyền thống và hiện đại. 
                Chúng tôi cam kết mang đến chất lượng tốt nhất với môi trường 
                làm việc chuyên nghiệp, an toàn và vệ sinh.
              </p>
              
              {/* Social Links */}
              <div className="flex items-center space-x-4 pt-4">
                <a
                  href="https://www.facebook.com/ttthanhtattoolongan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
                  aria-label="Facebook"
                >
                  <Icon name="facebook" size="sm" />
                </a>
                <a
                  href="https://zalo.me/0983832373"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
                  aria-label="Zalo"
                >
                  <Icon name="whatsapp" size="sm" />
                </a>
                <a
                  href="https://www.tiktok.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
                  aria-label="TikTok"
                >
                  <Icon name="tiktok" size="sm" />
                </a>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
                  aria-label="Instagram"
                >
                  <Icon name="instagram" size="sm" />
                </a>
              </div>
            </div>

            {/* Footer Links Columns */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className="space-y-4">
                <h4 className="text-lg font-semibold text-white">
                  {category}
                </h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.name}>
                      <Link 
                        to={link.path} 
                        className="flex items-center space-x-2 text-sm text-gray-300 hover:text-white transition-colors py-2 group"
                      >
                        <Icon name="chevronRight" size="xs" className="text-gray-400 group-hover:text-white opacity-0 group-hover:opacity-100 transition-all" />
                        <span>{link.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 pt-12 border-t border-gray-800">
            {contactInfo.map((info, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon name={info.icon} className="text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-2">{info.title}</h4>
                  <p className="text-gray-300 text-sm">{info.content}</p>
                  {info.subContent && (
                    <p className="text-gray-300 text-sm mt-1">{info.subContent}</p>
                  )}
                  {info.link && (
                    <a
                      href={info.link}
                      target={info.link.startsWith('http') ? '_blank' : undefined}
                      rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center space-x-1 text-sm text-gray-400 hover:text-white transition-colors mt-2"
                    >
                      <span>{info.linkText}</span>
                      <Icon name="externalLink" size="xs" />
                    </a>
                  )}
                  {info.note && (
                    <p className="text-xs text-gray-500 mt-1">{info.note}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-800 mt-8 lg:mt-12 pt-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
              <div className="text-center md:text-left">
                <p className="text-sm text-gray-400">
                  © {currentYear} 1973 Ink Tattoo Studio. Mọi quyền được bảo lưu.
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  MST: 0123456789 | GPKD: 123/GP-TN
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row items-center justify-center md:justify-end space-y-2 sm:space-y-0 sm:space-x-6 text-sm text-gray-400">
                <div className="flex items-center space-x-2">
                  <Icon name="shield" size="sm" />
                  <span>100% vô trùng</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="check" size="sm" />
                  <span>Mực xăm chính hãng</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="star" size="sm" />
                  <span>Chuyên nghiệp</span>
                </div>
              </div>
            </div>
            
            {/* Payment Methods */}
            <div className="mt-6 pt-6 border-t border-gray-800">
              <p className="text-xs text-gray-500 text-center">
                Chấp nhận thanh toán: Tiền mặt, Chuyển khoản ngân hàng, QR Pay, Thẻ tín dụng
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;