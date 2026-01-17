// src/components/shared/WorkingHours.jsx
import React from 'react';
import Icon from '../ui/Icon';
import PropTypes from 'prop-types';

const WorkingHours = ({
  title = 'Giờ làm việc',
  variant = 'default',
  showIcon = true,
  className = ''
}) => {
  const hours = [
    { day: 'Thứ 2 - Thứ 6', time: '9:00 - 19:00' },
    { day: 'Thứ 7', time: '9:00 - 18:00' },
    { day: 'Chủ nhật', time: 'Theo lịch hẹn' },
  ];

  const variantClasses = {
    default: 'bg-white border border-gray-200',
    accent: 'bg-red-50 border border-red-100',
    dark: 'bg-gray-800 text-white'
  };

  const textClasses = {
    default: {
      day: 'text-gray-700',
      time: 'text-[#1a1a1a] font-semibold'
    },
    accent: {
      day: 'text-gray-700',
      time: 'text-[#dc2626] font-semibold'
    },
    dark: {
      day: 'text-gray-300',
      time: 'text-white font-semibold'
    }
  };

  return (
    <div className={`rounded-xl p-6 ${variantClasses[variant]} ${className}`}>
      <div className="flex items-center gap-3 mb-6">
        {showIcon && (
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
            variant === 'accent' ? 'bg-red-100' : 
            variant === 'dark' ? 'bg-white/10' : 'bg-gray-100'
          }`}>
            <Icon 
              name="clock" 
              className={
                variant === 'accent' ? 'text-[#dc2626]' :
                variant === 'dark' ? 'text-white' : 'text-[#1a1a1a]'
              } 
            />
          </div>
        )}
        <h3 className="text-xl font-bold">
          {title}
        </h3>
      </div>
      
      <div className="space-y-4">
        {hours.map((hour, index) => (
          <div 
            key={index}
            className="flex justify-between items-center pb-3 border-b border-gray-100 last:border-0 last:pb-0"
          >
            <span className={textClasses[variant].day}>
              {hour.day}
            </span>
            <span className={textClasses[variant].time}>
              {hour.time}
            </span>
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-6 border-t border-gray-100">
        <p className={`text-sm ${
          variant === 'dark' ? 'text-gray-400' : 'text-gray-500'
        }`}>
          <span className="font-medium">Lưu ý:</span> Vui lòng đặt lịch trước khi đến
        </p>
        <div className="mt-3">
          <a 
            href="tel:0983832373" 
            className={`inline-flex items-center gap-2 text-sm ${
              variant === 'dark' ? 'text-red-300 hover:text-red-200' : 
              variant === 'accent' ? 'text-[#dc2626] hover:text-red-700' :
              'text-[#1a1a1a] hover:text-[#dc2626]'
            } transition-colors`}
          >
            <Icon name="phone" size="sm" />
            <span>Gọi để đặt lịch: 0983 83 23 73</span>
          </a>
        </div>
      </div>
    </div>
  );
};

WorkingHours.propTypes = {
  title: PropTypes.string,
  variant: PropTypes.oneOf(['default', 'accent', 'dark']),
  showIcon: PropTypes.bool,
  className: PropTypes.string,
};

export default WorkingHours;