import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Button from '../ui/Button';
import Icon from '../ui/Icon';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (activeDropdown && !event.target.closest('.dropdown-container')) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [activeDropdown]);

  const toggleDropdown = (dropdown) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  const handleNavigation = (path) => {
    navigate(path);
    setIsMenuOpen(false);
    setActiveDropdown(null);
  };

  const navItems = [
    { 
      name: 'Trang chủ', 
      path: '/', 
      icon: 'home',
      exact: true
    },
    { 
      name: 'Hình xăm', 
      path: '/portfolio', 
      icon: 'images',
      dropdown: [
        { name: 'Tất cả mẫu', path: '/portfolio' },
        { name: 'Traditional', path: '/portfolio?style=traditional' },
        { name: 'Japanese', path: '/portfolio?style=japanese' },
        { name: 'Realism', path: '/portfolio?style=realism' },
        { name: 'Geometric', path: '/portfolio?style=geometric' },
        { name: 'Watercolor', path: '/portfolio?style=watercolor' },
        { name: 'Minimalist', path: '/portfolio?style=minimalist' }
      ]
    },
    { 
      name: 'Nghệ sĩ', 
      path: '/artist', 
      icon: 'user',
      exact: true
    },
    { 
      name: 'Dịch vụ', 
      path: '#', 
      icon: 'palette',
      dropdown: [
        { name: 'Đặt lịch xăm', path: '/booking' },
        { name: 'Bảng giá', path: '/pricing' },
        { name: 'Hướng dẫn chăm sóc', path: '/aftercare' },
        { name: 'Cover-up & Sửa hình', path: '/services?type=coverup' }
      ]
    },
    { 
      name: 'Thông tin', 
      path: '#', 
      icon: 'info',
      dropdown: [
        { name: 'Câu hỏi thường gặp', path: '/faq' },
        { name: 'Blog & Kiến thức', path: '/blog' },
        { name: 'Câu chuyện khách hàng', path: '/testimonials' },
        { name: 'Studio & Thiết bị', path: '/studio' }
      ]
    },
    { 
      name: 'Liên hệ', 
      path: '/contact', 
      icon: 'envelope',
      exact: true
    },
  ];

  const isActive = (item) => {
    if (item.exact) {
      return location.pathname === item.path;
    }
    return location.pathname.startsWith(item.path);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-sm shadow-lg py-3' 
          : 'bg-white py-4'
      }`}
    >
      <div className="container-responsive">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center space-x-3 group"
            aria-label="Trang chủ Tattoo & Piercing - 1973 Ink"
            onClick={() => setActiveDropdown(null)}
          >
            <div className="relative">
              <div className="w-10 h-10 bg-[#1a1a1a] rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">1973</span>
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#dc2626] rounded-full animate-pulse"></div>
            </div>
            <div className="hidden sm:block">
              <div className="text-lg font-bold leading-tight">1973 Ink</div>
              <div className="text-xs text-gray-500">Tattoo & Piercing</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <div key={item.name} className="relative dropdown-container">
                <button
                  onClick={() => item.dropdown ? toggleDropdown(item.name) : handleNavigation(item.path)}
                  className={`flex items-center space-x-2 text-sm font-medium transition-colors px-4 py-2 rounded-lg ${
                    isActive(item)
                      ? 'text-[#1a1a1a] bg-gray-100'
                      : 'text-gray-600 hover:text-[#1a1a1a] hover:bg-gray-50'
                  }`}
                  aria-expanded={activeDropdown === item.name}
                  aria-haspopup={!!item.dropdown}
                >
                  <Icon name={item.icon} size="sm" />
                  <span>{item.name}</span>
                  {item.dropdown && (
                    <Icon 
                      name="chevronDown" 
                      size="sm" 
                      className={`transition-transform duration-200 ${
                        activeDropdown === item.name ? 'rotate-180' : ''
                      }`}
                    />
                  )}
                </button>

                {/* Dropdown Menu */}
                {item.dropdown && activeDropdown === item.name && (
                  <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-lg border border-gray-100 py-2 z-50">
                    {item.dropdown.map((subItem) => (
                      <button
                        key={subItem.name}
                        onClick={() => handleNavigation(subItem.path)}
                        className="block w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#1a1a1a] transition-colors"
                      >
                        {subItem.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            
            {/* Call to Action */}
            <div className="ml-4 pl-4 border-l border-gray-200">
              <a 
                href="tel:0983832373" 
                className="btn-accent text-sm px-5 py-2.5 flex items-center space-x-2 hover:shadow-md transition-shadow"
                aria-label="Gọi điện đặt lịch"
              >
                <Icon name="phone" size="sm" />
                <span>0983 83 23 73</span>
              </a>
            </div>
          </nav>

          {/* Mobile menu button */}
          <button
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <Icon name="close" size="lg" className="text-gray-700" />
            ) : (
              <Icon name="menu" size="lg" className="text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden ${
          isMenuOpen 
            ? 'max-h-[80vh] opacity-100 mt-4' 
            : 'max-h-0 opacity-0'
        }`}>
          <div className="pb-4 space-y-1">
            {navItems.map((item) => (
              <div key={item.name}>
                <button
                  onClick={() => item.dropdown ? toggleDropdown(item.name) : handleNavigation(item.path)}
                  className={`flex items-center justify-between w-full px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive(item)
                      ? 'bg-gray-100 text-[#1a1a1a]'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                  aria-expanded={activeDropdown === item.name}
                >
                  <div className="flex items-center space-x-3">
                    <Icon name={item.icon} size="sm" />
                    <span>{item.name}</span>
                  </div>
                  {item.dropdown && (
                    <Icon 
                      name="chevronDown" 
                      size="sm" 
                      className={`transition-transform duration-200 ${
                        activeDropdown === item.name ? 'rotate-180' : ''
                      }`}
                    />
                  )}
                </button>
                
                {/* Mobile Dropdown */}
                {item.dropdown && activeDropdown === item.name && (
                  <div className="pl-10 pr-4 space-y-1 mt-1">
                    {item.dropdown.map((subItem) => (
                      <button
                        key={subItem.name}
                        onClick={() => handleNavigation(subItem.path)}
                        className="block w-full text-left px-4 py-2.5 text-sm text-gray-600 hover:text-[#1a1a1a] hover:bg-gray-50 rounded-lg transition-colors"
                      >
                        {subItem.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            
            <div className="pt-4 border-t">
              <div className="px-4">
                <a 
                  href="tel:0983832373"
                  className="flex items-center justify-center btn-accent w-full py-3 space-x-2"
                  aria-label="Gọi điện đặt lịch"
                >
                  <Icon name="phone" />
                  <span className="font-semibold">0983 83 23 73</span>
                </a>
              </div>
              
              {/* Social Links */}
              <div className="flex justify-center space-x-4 mt-4 px-4">
                <a 
                  href="https://www.facebook.com/ttthanhtattoolongan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
                  aria-label="Facebook"
                >
                  <Icon name="facebook" className="text-gray-700" />
                </a>
                <a 
                  href="https://zalo.me/0983832373"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
                  aria-label="Zalo"
                >
                  <Icon name="whatsapp" className="text-gray-700" />
                </a>
                <a 
                  href="https://maps.app.goo.gl/?link=467-TL825-Ap-Binh-Tien-2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
                  aria-label="Google Maps"
                >
                  <Icon name="location" className="text-gray-700" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;