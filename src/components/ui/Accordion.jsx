import React, { useState } from 'react';
import Icon from './Icon';
import PropTypes from 'prop-types';

const Accordion = ({
  items,
  multiple = false,
  defaultOpen = [],
  className = '',
  ...props
}) => {
  const [openItems, setOpenItems] = useState(defaultOpen);

  const toggleItem = (itemId) => {
    if (multiple) {
      setOpenItems(prev =>
        prev.includes(itemId)
          ? prev.filter(id => id !== itemId)
          : [...prev, itemId]
      );
    } else {
      setOpenItems(prev =>
        prev.includes(itemId) ? [] : [itemId]
      );
    }
  };

  return (
    <div className={`space-y-2 ${className}`} {...props}>
      {items.map((item) => {
        const isOpen = openItems.includes(item.id);

        return (
          <div
            key={item.id}
            className="border border-gray-200 rounded-lg overflow-hidden"
          >
            <button
              onClick={() => toggleItem(item.id)}
              className="w-full px-4 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
              aria-expanded={isOpen}
              aria-controls={`accordion-content-${item.id}`}
            >
              <div className="flex items-center gap-3">
                {item.icon && (
                  <Icon 
                    name={item.icon} 
                    className="text-gray-500 flex-shrink-0" 
                  />
                )}
                <span className="font-medium text-gray-800">
                  {item.title}
                </span>
              </div>
              <Icon
                name="chevronDown"
                className={`text-gray-500 transition-transform duration-300 ${
                  isOpen ? 'transform rotate-180' : ''
                }`}
              />
            </button>

            <div
              id={`accordion-content-${item.id}`}
              className={`px-4 overflow-hidden transition-all duration-300 ${
                isOpen ? 'py-4 border-t' : 'max-h-0 py-0'
              }`}
            >
              <div className="text-gray-600">
                {item.content}
              </div>
              
              {item.extraContent && (
                <div className="mt-3">
                  {item.extraContent}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// Single Accordion Item Component
export const AccordionItem = ({
  title,
  children,
  isOpen = false,
  onToggle,
  icon,
  className = '',
  ...props
}) => {
  return (
    <div className={`border border-gray-200 rounded-lg overflow-hidden ${className}`} {...props}>
      <button
        onClick={onToggle}
        className="w-full px-4 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-3">
          {icon && (
            <Icon name={icon} className="text-gray-500 flex-shrink-0" />
          )}
          <span className="font-medium text-gray-800">{title}</span>
        </div>
        <Icon
          name="chevronDown"
          className={`text-gray-500 transition-transform duration-300 ${
            isOpen ? 'transform rotate-180' : ''
          }`}
        />
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-[2000px] py-4 border-t' : 'max-h-0'
        }`}
      >
        <div className="px-4 text-gray-600">
          {children}
        </div>
      </div>
    </div>
  );
};

Accordion.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      content: PropTypes.node.isRequired,
      icon: PropTypes.string,
      extraContent: PropTypes.node,
    })
  ).isRequired,
  multiple: PropTypes.bool,
  defaultOpen: PropTypes.arrayOf(PropTypes.string),
  className: PropTypes.string,
};

AccordionItem.propTypes = {
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  isOpen: PropTypes.bool,
  onToggle: PropTypes.func,
  icon: PropTypes.string,
  className: PropTypes.string,
};

export default Accordion;