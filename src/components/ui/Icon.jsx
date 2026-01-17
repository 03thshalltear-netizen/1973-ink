import React, { useMemo } from 'react';
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaFacebook,
  FaCalendarAlt,
  FaClock,
  FaShieldAlt,
  FaPalette,
  FaComments,
  FaArrowRight,
  FaInstagram,
  FaTiktok,
  FaChevronRight,
  FaChevronDown,
  FaTimes,
  FaBars,
  FaHome,
  FaImages,
  FaUser,
  FaCalendarCheck,
  FaEnvelope,
  FaWhatsapp,
  FaMapMarker,
  FaStar,
  FaCheck,
  FaExclamationTriangle,
  FaSpinner,
  FaSearch,
  FaExternalLinkAlt,
  FaHeart,
  FaShareAlt,
  FaBookmark,
  FaFilter,
  FaSort,
  FaEye,
  FaDownload,
  FaPrint,
  FaCog,
  FaUserCircle,
  FaSignOutAlt,
  FaBell,
  FaShoppingCart,
  FaTag,
  FaPercent,
  FaTruck,
  FaBox,
  FaCreditCard,
  FaLock,
  FaUnlock,
  FaKey,
  FaWifi,
  FaBatteryFull,
  FaCloud,
  FaDatabase,
  FaServer,
  FaNetworkWired,
  FaCode,
  FaBug,
  FaTerminal,
  FaRegCircle,
  FaRegCheckCircle,
  FaRegTimesCircle,
  FaRegQuestionCircle,
  FaRegLightbulb,
  FaRegBell,
  FaRegCalendar,
  FaRegClock,
  FaRegStar,
  FaRegHeart,
  FaRegBookmark,
  FaRegComment,
  FaRegUser,
  FaRegEnvelope,
  FaRegImage,
  FaRegFileAlt,
  FaRegChartBar,
  FaRegSun,
  FaRegMoon,
  FaYoutube,
  // Thêm các icon mới cho tattoo styles
  FaAnchor,
  FaDragon,
  FaPortrait,
  FaShapes,
  FaPaintBrush,
  FaFillDrip,
  FaPenFancy,
  FaMinus,
  FaFeatherAlt,
  FaSeedling,
  // Icon cho popular searches
  FaFire,
  FaDragon as FaDragonIcon,
  FaFish,
  FaFistRaised,
  FaFireAlt,
  FaSwatchbook,
  FaDrawPolygon,
  FaExpand,
  FaCalculator,
} from 'react-icons/fa';

// Tạo alias cho các icon trùng tên
const icons = {
  // Navigation & Actions
  map: FaMapMarkerAlt,
  phone: FaPhoneAlt,
  calendar: FaCalendarAlt,
  clock: FaClock,
  home: FaHome,
  images: FaImages,
  user: FaUser,
  booking: FaCalendarCheck,
  envelope: FaEnvelope,
  whatsapp: FaWhatsapp,
  location: FaMapMarker,
  search: FaSearch,
  externalLink: FaExternalLinkAlt,
  filter: FaFilter,
  sort: FaSort,
  eye: FaEye,
  download: FaDownload,
  print: FaPrint,
  cog: FaCog,
  userCircle: FaUserCircle,
  signOut: FaSignOutAlt,
  bell: FaBell,
  shoppingCart: FaShoppingCart,
  youtube: FaYoutube,
  
  // Social & Sharing
  facebook: FaFacebook,
  instagram: FaInstagram,
  tiktok: FaTiktok,
  heart: FaHeart,
  share: FaShareAlt,
  bookmark: FaBookmark,
  comments: FaComments,
  
  // E-commerce
  tag: FaTag,
  percent: FaPercent,
  truck: FaTruck,
  box: FaBox,
  creditCard: FaCreditCard,
  
  // Security
  shield: FaShieldAlt,
  lock: FaLock,
  unlock: FaUnlock,
  key: FaKey,
  
  // Technology
  wifi: FaWifi,
  battery: FaBatteryFull,
  cloud: FaCloud,
  database: FaDatabase,
  server: FaServer,
  network: FaNetworkWired,
  code: FaCode,
  bug: FaBug,
  terminal: FaTerminal,
  
  // Status & Feedback
  star: FaStar,
  check: FaCheck,
  warning: FaExclamationTriangle,
  spinner: FaSpinner,
  circle: FaRegCircle,
  checkCircle: FaRegCheckCircle,
  timesCircle: FaRegTimesCircle,
  questionCircle: FaRegQuestionCircle,
  
  // UI Elements
  arrowRight: FaArrowRight,
  chevronRight: FaChevronRight,
  chevronDown: FaChevronDown,
  close: FaTimes,
  menu: FaBars,
  
  // Regular icons (outlined)
  regLightbulb: FaRegLightbulb,
  regBell: FaRegBell,
  regCalendar: FaRegCalendar,
  regClock: FaRegClock,
  regStar: FaRegStar,
  regHeart: FaRegHeart,
  regBookmark: FaRegBookmark,
  regComment: FaRegComment,
  regUser: FaRegUser,
  regEnvelope: FaRegEnvelope,
  regImage: FaRegImage,
  regFileAlt: FaRegFileAlt,
  regChartBar: FaRegChartBar,
  regSun: FaRegSun,
  regMoon: FaRegMoon,
  
  // Design & Art
  palette: FaPalette,
  
  // Tattoo Styles Icons
  anchor: FaAnchor,
  dragon: FaDragon,
  portrait: FaPortrait,
  shapes: FaShapes,
  paintBrush: FaPaintBrush,
  fillDrip: FaFillDrip,
  penFancy: FaPenFancy,
  minus: FaMinus,
  featherAlt: FaFeatherAlt,
  
  // Popular searches icons
  fire: FaFire,
  fish: FaFish,
  sword: FaFistRaised,
  flower: FaSeedling,
  mandala: FaSwatchbook,
  expand: FaExpand,
  calculator: FaCalculator,
  times: FaTimes,
  
  // Utility
  lightbulb: FaRegLightbulb,
  info: FaRegQuestionCircle,
};

const Icon = React.memo(({ 
  name, 
  size = 'md', 
  className = '', 
  color,
  spin = false,
  pulse = false,
  rotate,
  flip,
  'aria-label': ariaLabel,
  ...props 
}) => {
  const IconComponent = icons[name];
  
  if (!IconComponent) {
    console.warn(`Icon "${name}" không tồn tại`);
    return <FaRegQuestionCircle className="w-5 h-5 text-gray-400" />;
  }
  
  const sizeClasses = {
    xs: 'w-3 h-3',
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
    xl: 'w-8 h-8',
    '2xl': 'w-10 h-10',
    '3xl': 'w-12 h-12',
    '4xl': 'w-16 h-16'
  };
  
  const colorClass = color ? `text-${color}` : '';
  const spinClass = spin ? 'animate-spin' : '';
  const pulseClass = pulse ? 'animate-pulse' : '';
  
  const style = {};
  if (rotate) {
    style.transform = `rotate(${rotate}deg)`;
  }
  if (flip) {
    style.transform = `${style.transform || ''} scaleX(${flip === 'horizontal' ? -1 : 1})`;
  }
  
  return (
    <IconComponent 
      className={`
        ${sizeClasses[size]} 
        ${colorClass} 
        ${spinClass} 
        ${pulseClass}
        ${className}
      `.trim()}
      style={style}
      aria-label={ariaLabel || `Icon ${name}`}
      role="img"
      {...props}
    />
  );
});

Icon.displayName = 'Icon';

export default Icon;