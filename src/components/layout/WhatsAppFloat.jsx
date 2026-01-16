import React, { useState, useEffect } from 'react';
import Icon from '../ui/Icon';

const WhatsAppFloat = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showOptions, setShowOptions] = useState(false);

  const phoneNumber = '0983832373';
  
  const options = [
    {
      label: 'Tư vấn xăm hình',
      message: 'Xin chào, tôi muốn tư vấn về xăm hình',
      icon: 'comments'
    },
    {
      label: 'Đặt lịch hẹn',
      message: 'Xin chào, tôi muốn đặt lịch xăm hình',
      icon: 'calendar'
    },
    {
      label: 'Hỏi bảng giá',
      message: 'Xin chào, tôi muốn hỏi bảng giá xăm hình',
      icon: 'tag'
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (message = 'Xin chào, tôi muốn tư vấn về xăm hình') => {
    const url = `https://zalo.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setShowOptions(false);
  };

  const handleCall = () => {
    window.location.href = `tel:${phoneNumber}`;
    setShowOptions(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Options Menu */}
      {showOptions && (
        <div className="absolute bottom-16 right-0 mb-4 bg-white rounded-xl shadow-2xl border border-gray-200 p-3 min-w-[200px] animate-fadeIn">
          <div className="space-y-2">
            {options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleClick(option.message)}
                className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-gray-50 transition-colors text-left"
              >
                <div className="w-8 h-8 bg-green-50 rounded-full flex items-center justify-center">
                  <Icon name={option.icon} size="sm" className="text-green-600" />
                </div>
                <div>
                  <div className="font-medium text-gray-800 text-sm">{option.label}</div>
                </div>
              </button>
            ))}
            
            {/* Call Option */}
            <button
              onClick={handleCall}
              className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-gray-50 transition-colors text-left border-t pt-3"
            >
              <div className="w-8 h-8 bg-blue-50 rounded-full flex items-center justify-center">
                <Icon name="phone" size="sm" className="text-blue-600" />
              </div>
              <div>
                <div className="font-medium text-gray-800 text-sm">Gọi điện ngay</div>
                <div className="text-xs text-gray-500">{phoneNumber}</div>
              </div>
            </button>
          </div>
          
          {/* Arrow */}
          <div className="absolute -bottom-2 right-5 w-4 h-4 bg-white border-r border-b border-gray-200 transform rotate-45"></div>
        </div>
      )}

      {/* Main Button */}
      <div className="flex flex-col items-end gap-3">
        <button
          onClick={() => setShowOptions(!showOptions)}
          className="bg-green-500 hover:bg-green-600 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-105 hover:shadow-xl"
          aria-label="Liên hệ Zalo/WhatsApp"
        >
          {showOptions ? (
            <Icon name="close" size="lg" />
          ) : (
            <Icon name="whatsapp" size="lg" />
          )}
        </button>
        
        {/* Quick Message Button */}
        <button
          onClick={() => handleClick()}
          className="bg-[#1a1a1a] hover:bg-gray-800 text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2 text-sm font-medium transition-all duration-300 hover:scale-105"
        >
          <Icon name="whatsapp" size="sm" />
          <span>Nhắn tin Zalo</span>
        </button>
      </div>
    </div>
  );
};

export default WhatsAppFloat;