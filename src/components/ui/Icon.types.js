import PropTypes from 'prop-types';

export const IconSize = PropTypes.oneOf(['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl']);
export const IconFlip = PropTypes.oneOf(['horizontal', 'vertical']);
export const IconRotate = PropTypes.number;

export const IconPropTypes = {
  name: PropTypes.string.isRequired,
  size: IconSize,
  className: PropTypes.string,
  color: PropTypes.string,
  style: PropTypes.object,
  spin: PropTypes.bool,
  pulse: PropTypes.bool,
  rotate: IconRotate,
  flip: IconFlip,
  'aria-label': PropTypes.string,
};