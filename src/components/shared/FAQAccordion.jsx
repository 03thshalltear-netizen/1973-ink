import React from 'react';
import Accordion from '../ui/Accordion';
import PropTypes from 'prop-types';

const FAQAccordion = ({
  faqs,
  defaultOpen = [],
  className = '',
  ...props
}) => {
  const accordionItems = faqs.map((faq, index) => ({
    id: `faq-${index}`,
    title: faq.question,
    content: (
      <div className="space-y-3">
        <p className="text-gray-700">{faq.answer}</p>
        {faq.details && (
          <div className="bg-gray-50 p-3 rounded-lg">
            <p className="text-sm text-gray-600">{faq.details}</p>
          </div>
        )}
      </div>
    ),
    icon: 'help',
  }));

  return (
    <div className={className} {...props}>
      <Accordion
        items={accordionItems}
        defaultOpen={defaultOpen}
      />
      
      {faqs.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <p>Chưa có câu hỏi nào.</p>
        </div>
      )}
    </div>
  );
};

FAQAccordion.propTypes = {
  faqs: PropTypes.arrayOf(
    PropTypes.shape({
      question: PropTypes.string.isRequired,
      answer: PropTypes.string.isRequired,
      details: PropTypes.string,
    })
  ).isRequired,
  defaultOpen: PropTypes.arrayOf(PropTypes.string),
  className: PropTypes.string,
};

export default FAQAccordion;