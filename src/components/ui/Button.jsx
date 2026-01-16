import React from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';
import PropTypes from 'prop-types';

const Button = React.forwardRef(({
  children,
  variant = 'primary',
  size = 'medium',
  isLoading = false,
  fullWidth = false,
  className = '',
  disabled = false,
  type = 'button',
  as: Component = 'button',
  href,
  to,
  icon,
  iconPosition = 'left',
  iconOnly = false,
  rounded = false,
  onClick,
  ...props
}, ref) => {
  
  // Base styles với transitions mượt hơn
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-60 disabled:cursor-not-allowed select-none';
  
  // Variants với gradient và shadows tốt hơn
  const variants = {
    // Primary - Dark background
    primary: 'bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white hover:from-gray-800 hover:to-gray-950 active:from-gray-900 active:to-[#1a1a1a] focus:ring-gray-800 shadow-sm hover:shadow-md',
    
    // Secondary - Outline với hover fill
    secondary: 'border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 hover:border-gray-400 active:bg-gray-100 focus:ring-gray-300 shadow-sm',
    
    // Accent - Red gradient
    accent: 'bg-gradient-to-br from-[#dc2626] to-red-600 text-white hover:from-red-600 hover:to-red-700 active:from-red-700 active:to-[#dc2626] focus:ring-red-500 shadow-sm hover:shadow-md',
    
    // Outline - Minimal với border
    outline: 'border border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50 active:bg-gray-100 focus:ring-gray-200',
    
    // Ghost - No border, subtle background
    ghost: 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 active:bg-gray-200 focus:ring-gray-100',
    
    // Link - Text only
    link: 'text-[#dc2626] hover:text-red-700 hover:underline active:text-red-800 p-0 focus:ring-0',
    
    // Success - Green
    success: 'bg-gradient-to-br from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700 focus:ring-green-500 shadow-sm',
    
    // Warning - Yellow/Orange
    warning: 'bg-gradient-to-br from-amber-500 to-orange-600 text-white hover:from-amber-600 hover:to-orange-700 focus:ring-amber-500 shadow-sm',
  };
  
  // Sizes với padding tốt hơn
  const sizes = {
    xs: `text-xs ${iconOnly ? 'p-1.5' : 'px-2.5 py-1.5'}`,
    sm: `text-sm ${iconOnly ? 'p-2' : 'px-3 py-2'}`,
    medium: `text-base ${iconOnly ? 'p-2.5' : 'px-4 py-2.5'}`,
    large: `text-lg ${iconOnly ? 'p-3' : 'px-5 py-3'}`,
    xl: `text-xl ${iconOnly ? 'p-3.5' : 'px-6 py-3.5'}`,
  };
  
  // Border radius
  const borderRadius = rounded ? 'rounded-full' : 'rounded-lg';
  
  // Width
  const width = fullWidth ? 'w-full' : '';
  
  // Icon size mapping theo button size
  const iconSizeMap = {
    xs: 'xs',
    sm: 'sm',
    medium: 'sm',
    large: 'md',
    xl: 'lg'
  };
  
  const iconSize = iconSizeMap[size] || 'sm';
  
  // Loading content
  const loadingContent = (
    <span className="flex items-center justify-center">
      <Icon 
        name="spinner" 
        className="animate-spin" 
        size={iconSize}
      />
      <span className="ml-2">Đang xử lý...</span>
    </span>
  );
  
  // Normal content
  const normalContent = (
    <>
      {icon && iconPosition === 'left' && !iconOnly && (
        <Icon 
          name={icon} 
          className="mr-2" 
          size={iconSize}
        />
      )}
      {iconOnly ? (
        <Icon 
          name={icon} 
          size={iconSize}
        />
      ) : (
        children
      )}
      {icon && iconPosition === 'right' && !iconOnly && (
        <Icon 
          name={icon} 
          className="ml-2" 
          size={iconSize}
        />
      )}
    </>
  );
  
  const content = isLoading ? loadingContent : normalContent;
  
  // Common props
  const commonProps = {
    ref,
    className: `
      ${baseStyles}
      ${variants[variant]}
      ${sizes[size]}
      ${borderRadius}
      ${width}
      ${className}
      ${isLoading ? 'cursor-wait' : ''}
    `.trim(),
    disabled: disabled || isLoading,
    onClick,
    ...props,
  };
  
  // Add aria-label for icon-only buttons
  if (iconOnly && typeof children === 'string') {
    commonProps['aria-label'] = children;
  }
  
  // Handle different button types
  if (href && Component === 'a') {
    return (
      <a 
        href={href} 
        {...commonProps}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        target={href.startsWith('http') ? '_blank' : undefined}
      >
        {content}
      </a>
    );
  }
  
  if (to) {
    return (
      <Link to={to} {...commonProps}>
        {content}
      </Link>
    );
  }
  
  return (
    <Component type={type} {...commonProps}>
      {content}
    </Component>
  );
});

Button.displayName = 'Button';

// PropTypes for better development experience
Button.propTypes = {
  children: PropTypes.node,
  variant: PropTypes.oneOf([
    'primary', 'secondary', 'accent', 'outline', 'ghost', 'link', 'success', 'warning'
  ]),
  size: PropTypes.oneOf(['xs', 'sm', 'medium', 'large', 'xl']),
  isLoading: PropTypes.bool,
  fullWidth: PropTypes.bool,
  className: PropTypes.string,
  disabled: PropTypes.bool,
  type: PropTypes.string,
  as: PropTypes.elementType,
  href: PropTypes.string,
  to: PropTypes.string,
  icon: PropTypes.string,
  iconPosition: PropTypes.oneOf(['left', 'right']),
  iconOnly: PropTypes.bool,
  rounded: PropTypes.bool,
  onClick: PropTypes.func,
};

export default Button;