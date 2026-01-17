import React, { useEffect, useCallback } from 'react';
import ReactDOM from 'react-dom';
import Icon from './Icon';
import Button from './Button';
import PropTypes from 'prop-types';

const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  showCloseButton = true,
  closeOnEsc = true,
  closeOnOverlayClick = true,
  showOverlay = true,
  overlayClassName = '',
  className = '',
  footer,
  ...props
}) => {
  // Handle ESC key press
  const handleEscKey = useCallback((event) => {
    if (closeOnEsc && event.key === 'Escape') {
      onClose();
    }
  }, [closeOnEsc, onClose]);

  // Handle overlay click
  const handleOverlayClick = (event) => {
    if (closeOnOverlayClick && event.target === event.currentTarget) {
      onClose();
    }
  };

  // Add/remove event listeners
  useEffect(() => {
    if (isOpen && closeOnEsc) {
      document.addEventListener('keydown', handleEscKey);
      document.body.style.overflow = 'hidden'; // Prevent scrolling
    }

    return () => {
      document.removeEventListener('keydown', handleEscKey);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, closeOnEsc, handleEscKey]);

  // Modal size classes
  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    full: 'max-w-full mx-4',
  };

  // Don't render if not open
  if (!isOpen) return null;

  // Modal content
  const modalContent = (
    <>
      {/* Overlay */}
      {showOverlay && (
        <div 
          className={`fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
            isOpen ? 'opacity-100' : 'opacity-0'
          } ${overlayClassName}`}
          onClick={handleOverlayClick}
          aria-hidden="true"
        />
      )}

      {/* Modal container */}
      <div 
        className="fixed inset-0 z-50 overflow-y-auto"
        aria-modal="true"
        aria-labelledby={title ? "modal-title" : undefined}
        role="dialog"
      >
        <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
          {/* Modal panel */}
          <div 
            className={`
              relative w-full transform overflow-hidden rounded-2xl bg-white text-left shadow-xl 
              transition-all duration-300
              ${isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}
              ${sizeClasses[size]}
              ${className}
            `}
            onClick={(e) => e.stopPropagation()}
            {...props}
          >
            {/* Header */}
            {(title || showCloseButton) && (
              <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
                {title && (
                  <h3 
                    id="modal-title"
                    className="text-lg font-semibold text-[#1a1a1a]"
                  >
                    {title}
                  </h3>
                )}
                
                {showCloseButton && (
                  <Button
                    onClick={onClose}
                    variant="ghost"
                    size="sm"
                    iconOnly
                    rounded
                    className="ml-auto hover:bg-gray-100"
                    aria-label="Close modal"
                  >
                    <Icon name="close" size="sm" />
                  </Button>
                )}
              </div>
            )}

            {/* Body */}
            <div className="px-6 py-4">
              {children}
            </div>

            {/* Footer */}
            {footer && (
              <div className="border-t border-gray-100 px-6 py-4 bg-gray-50 rounded-b-2xl">
                {footer}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );

  // Render using portal for accessibility
  return ReactDOM.createPortal(
    modalContent,
    document.getElementById('modal-root') || document.body
  );
};

Modal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  title: PropTypes.string,
  children: PropTypes.node.isRequired,
  size: PropTypes.oneOf(['sm', 'md', 'lg', 'xl', 'full']),
  showCloseButton: PropTypes.bool,
  closeOnEsc: PropTypes.bool,
  closeOnOverlayClick: PropTypes.bool,
  showOverlay: PropTypes.bool,
  overlayClassName: PropTypes.string,
  className: PropTypes.string,
  footer: PropTypes.node,
};

// Hook for easy modal state management
export const useModal = (initialState = false) => {
  const [isOpen, setIsOpen] = React.useState(initialState);

  const open = React.useCallback(() => setIsOpen(true), []);
  const close = React.useCallback(() => setIsOpen(false), []);
  const toggle = React.useCallback(() => setIsOpen(prev => !prev), []);

  return { isOpen, open, close, toggle };
};

export default Modal;