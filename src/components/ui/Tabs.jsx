import React from 'react';
import Icon from './Icon';
import PropTypes from 'prop-types';

const Tabs = ({
  tabs,
  activeTab,
  onChange,
  variant = 'default',
  fullWidth = false,
  className = '',
  ...props
}) => {
  // Variant classes
  const variantClasses = {
    default: 'border-b border-gray-200',
    pills: 'space-x-2',
    underlined: 'border-b border-gray-200',
  };

  // Tab item classes
  const tabItemClasses = {
    default: {
      base: 'px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-colors',
      active: 'border-[#dc2626] text-[#dc2626]',
      inactive: 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300',
    },
    pills: {
      base: 'px-4 py-2 text-sm font-medium rounded-full transition-colors',
      active: 'bg-[#dc2626] text-white',
      inactive: 'text-gray-700 hover:text-gray-900 hover:bg-gray-100',
    },
    underlined: {
      base: 'px-4 py-3 text-sm font-medium relative transition-colors',
      active: 'text-[#dc2626]',
      inactive: 'text-gray-600 hover:text-gray-900',
    },
  };

  return (
    <div className={className} {...props}>
      {/* Tabs Header */}
      <div 
        className={`
          flex ${fullWidth ? 'w-full' : ''}
          ${variant === 'pills' ? 'flex-wrap gap-2' : 'overflow-x-auto scrollbar-hide'}
          ${variantClasses[variant]}
        `}
        role="tablist"
        aria-label="Tabs navigation"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className={`
                ${tabItemClasses[variant].base}
                ${isActive ? tabItemClasses[variant].active : tabItemClasses[variant].inactive}
                flex items-center gap-2 whitespace-nowrap
                ${fullWidth ? 'flex-1 justify-center' : ''}
                focus:outline-none focus:ring-2 focus:ring-[#dc2626] focus:ring-opacity-50 rounded-t-lg
              `}
              role="tab"
              aria-selected={isActive}
              aria-controls={`tabpanel-${tab.id}`}
              id={`tab-${tab.id}`}
            >
              {tab.icon && <Icon name={tab.icon} size="sm" />}
              <span>{tab.label}</span>
              {tab.badge && (
                <span className={`ml-2 px-2 py-0.5 text-xs rounded-full ${
                  isActive 
                    ? 'bg-white/20 text-white' 
                    : 'bg-gray-100 text-gray-700'
                }`}>
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Active underline for underlined variant */}
      {variant === 'underlined' && (
        <div className="relative">
          <div className="absolute bottom-0 h-0.5 bg-gray-200 w-full"></div>
          <div 
            className="absolute bottom-0 h-0.5 bg-[#dc2626] transition-all duration-300"
            style={{
              width: `${100 / tabs.length}%`,
              left: `${(tabs.findIndex(tab => tab.id === activeTab) / tabs.length) * 100}%`,
            }}
          />
        </div>
      )}
    </div>
  );
};

// Tab Panel Component
export const TabPanel = ({
  children,
  tabId,
  activeTab,
  className = '',
  ...props
}) => {
  if (activeTab !== tabId) return null;

  return (
    <div
      id={`tabpanel-${tabId}`}
      role="tabpanel"
      aria-labelledby={`tab-${tabId}`}
      className={`mt-4 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

// Tabs Container Component
export const TabsContainer = ({ children, className = '' }) => {
  return (
    <div className={className}>
      {children}
    </div>
  );
};

Tabs.propTypes = {
  tabs: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      icon: PropTypes.string,
      badge: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    })
  ).isRequired,
  activeTab: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  variant: PropTypes.oneOf(['default', 'pills', 'underlined']),
  fullWidth: PropTypes.bool,
  className: PropTypes.string,
};

TabPanel.propTypes = {
  children: PropTypes.node.isRequired,
  tabId: PropTypes.string.isRequired,
  activeTab: PropTypes.string.isRequired,
  className: PropTypes.string,
};

export default Tabs;