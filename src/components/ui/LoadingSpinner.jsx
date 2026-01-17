import React from 'react';
import Icon from './Icon';
import PropTypes from 'prop-types';

const LoadingSpinner = ({
  size = 'md',
  variant = 'primary',
  label,
  fullPage = false,
  className = '',
  ...props
}) => {
  // Size classes
  const sizeClasses = {
    xs: 'w-4 h-4',
    sm: 'w-5 h-5',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  // Variant classes
  const variantClasses = {
    primary: 'text-[#1a1a1a]',
    accent: 'text-[#dc2626]',
    white: 'text-white',
    gray: 'text-gray-400',
  };

  // Spinner content
  const spinnerContent = (
    <div 
      className={`inline-block animate-spin rounded-full border-2 border-solid border-current border-r-transparent ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      role="status"
      aria-label={label || "Loading..."}
      {...props}
    >
      <span className="sr-only">{label || "Loading..."}</span>
    </div>
  );

  // Full page loader
  if (fullPage) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm">
        <div className="text-center">
          {spinnerContent}
          {label && (
            <p className="mt-4 text-sm text-gray-600">{label}</p>
          )}
        </div>
      </div>
    );
  }

  // Inline loader with optional label
  if (label) {
    return (
      <div className="inline-flex items-center gap-3">
        {spinnerContent}
        <span className="text-sm text-gray-600">{label}</span>
      </div>
    );
  }

  return spinnerContent;
};

LoadingSpinner.propTypes = {
  size: PropTypes.oneOf(['xs', 'sm', 'md', 'lg', 'xl']),
  variant: PropTypes.oneOf(['primary', 'accent', 'white', 'gray']),
  label: PropTypes.string,
  fullPage: PropTypes.bool,
  className: PropTypes.string,
};

// Pre-configured spinners for common use cases
export const PageLoader = () => (
  <LoadingSpinner size="lg" variant="accent" fullPage label="Loading..." />
);

export const ButtonLoader = ({ variant = 'white' }) => (
  <LoadingSpinner size="sm" variant={variant} />
);

export const InlineLoader = ({ label }) => (
  <LoadingSpinner size="md" variant="primary" label={label} />
);

export default LoadingSpinner;