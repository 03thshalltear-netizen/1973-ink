// src/components/shared/ContactCard.jsx
import React from 'react';
import Button from '../ui/Button';
import Icon from '../ui/Icon';
import PropTypes from 'prop-types';

const ContactCard = ({ 
  title = 'Liên hệ chúng tôi',
  variant = 'default',
  showActionButtons = true,
  className = ''
}) => {
  // Variant classes
  const variantClasses = {
    default: 'bg-white border border-gray-100',
    dark: 'bg-[#1a1a1a] text-white',
    accent: 'bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white'
  };

  const contactInfo = [
    {
      icon: 'location',
      title: 'Địa chỉ studio',
      content: '467, TL825, Ấp Bình Tiền 2, Xã Đức Hòa, Tỉnh Tây Ninh',
      action: {
        text: 'Mở Google Maps',
        href: 'https://maps.app.goo.gl/?link=467-TL825-Ap-Binh-Tien-2',
        target: '_blank'
      }
    },
    {
      icon: 'phone',
      title: 'Điện thoại / Zalo',
      content: '0983 83 23 73',
      action: {
        text: 'Gọi ngay',
        href: 'tel:0983832373'
      }
    },
    {
      icon: 'clock',
      title: 'Giờ làm việc',
      content: (
        <div className="space-y-1">
          <div className="flex justify-between">
            <span>Thứ 2 - Thứ 7:</span>
            <span className="font-semibold">9:00 - 19:00</span>
          </div>
          <div className="flex justify-between">
            <span>Chủ nhật:</span>
            <span className="font-semibold text-[#dc2626]">Theo lịch hẹn</span>
          </div>
        </div>
      )
    },
    {
      icon: 'facebook',
      title: 'Facebook',
      content: 'ttthanhtattoolongan',
      action: {
        text: 'Theo dõi',
        href: 'https://www.facebook.com/ttthanhtattoolongan',
        target: '_blank'
      }
    }
  ];

  return (
    <div className={`rounded-xl p-6 ${variantClasses[variant]} ${className}`}>
      {title && (
        <h2 className="text-2xl font-bold mb-6">
          {title}
        </h2>
      )}
      
      <div className="space-y-6">
        {contactInfo.map((item, index) => (
          <div key={index}>
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                variant === 'default' ? 'bg-red-50' : 'bg-white/10'
              }`}>
                <Icon 
                  name={item.icon} 
                  className={variant === 'default' ? 'text-[#dc2626]' : 'text-white'} 
                />
              </div>
              <div>
                <h3 className="font-bold">{item.title}</h3>
              </div>
            </div>
            
            <div className="pl-13">
              <div className="mb-2">
                {typeof item.content === 'string' ? (
                  <p className={variant === 'default' ? 'text-gray-700' : 'text-gray-300'}>
                    {item.content}
                  </p>
                ) : (
                  item.content
                )}
              </div>
              
              {item.action && showActionButtons && (
                <div className="mt-2">
                  <Button
                    as="a"
                    href={item.action.href}
                    target={item.action.target}
                    rel={item.action.target ? 'noopener noreferrer' : undefined}
                    variant={variant === 'default' ? 'secondary' : 'outline'}
                    size="small"
                    icon="externalLink"
                    className={variant !== 'default' ? 'bg-white/10 hover:bg-white/20 border-white/20' : ''}
                  >
                    {item.action.text}
                  </Button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      
      {showActionButtons && (
        <div className="mt-8 pt-6 border-t border-white/10">
          <div className="flex flex-wrap gap-3">
            <Button
              as="a"
              href="/booking"
              variant="accent"
              size="small"
              icon="calendar"
            >
              Đặt lịch ngay
            </Button>
            <Button
              as="a"
              href="https://zalo.me/0983832373"
              target="_blank"
              rel="noopener noreferrer"
              variant={variant === 'default' ? 'secondary' : 'outline'}
              size="small"
              icon="whatsapp"
              className={variant !== 'default' ? 'bg-white/10 hover:bg-white/20 border-white/20' : ''}
            >
              Nhắn Zalo
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

ContactCard.propTypes = {
  title: PropTypes.string,
  variant: PropTypes.oneOf(['default', 'dark', 'accent']),
  showActionButtons: PropTypes.bool,
  className: PropTypes.string,
};

export default ContactCard;