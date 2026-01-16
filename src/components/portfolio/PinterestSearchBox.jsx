import React, { useState, useCallback, useMemo } from 'react';
import Button from '../ui/Button';
import Icon from '../ui/Icon';
import { 
  FaAnchor,
  FaDragon,
  FaPortrait,
  FaShapes,
  FaPaintBrush,
  FaMinus
} from 'react-icons/fa';

const PinterestSearchBox = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('traditional');

  const styles = useMemo(() => [
    { value: 'traditional', label: 'Traditional (Old school)', icon: FaAnchor },
    { value: 'japanese', label: 'Japanese (Nhật bản)', icon: FaDragon },
    { value: 'realism', label: 'Realism (Tả thực)', icon: FaPortrait },
    { value: 'geometric', label: 'Geometric (Hình học)', icon: FaShapes },
    { value: 'watercolor', label: 'Watercolor (Màu nước)', icon: FaPaintBrush },
    { value: 'minimalist', label: 'Minimalist (Tối giản)', icon: FaMinus },
  ], []);

  const popularSearches = useMemo(() => [
    { term: 'dragon', label: 'Rồng', icon: 'dragon' },
    { term: 'rose', label: 'Hoa hồng', icon: 'flower' },
    { term: 'mandala', label: 'Mandala', icon: 'mandala' },
    { term: 'koi fish', label: 'Cá chép', icon: 'fish' },
    { term: 'samurai', label: 'Võ sĩ', icon: 'sword' },
    { term: 'phoenix', label: 'Phượng hoàng', icon: 'fire' },
  ], []);

  const handleSearch = useCallback(() => {
    if (!searchTerm.trim()) return;
    
    const baseUrl = 'https://pinterest.com/search/pins/?q=';
    const query = `${searchTerm} ${selectedStyle} tattoo`;
    const url = `${baseUrl}${encodeURIComponent(query)}`;
    
    window.open(url, '_blank', 'noopener,noreferrer');
  }, [searchTerm, selectedStyle]);

  const handleQuickSearch = useCallback((term) => {
    setSearchTerm(term);
    // Auto-search after short delay
    setTimeout(() => {
      const baseUrl = 'https://pinterest.com/search/pins/?q=';
      const query = `${term} ${selectedStyle} tattoo`;
      const url = `${baseUrl}${encodeURIComponent(query)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    }, 300);
  }, [selectedStyle]);

  const handleKeyPress = useCallback((e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  }, [handleSearch]);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
      <h3 className="text-xl font-bold mb-2 text-[#1a1a1a] flex items-center gap-2">
        <Icon name="images" className="text-red-500" />
        Tìm mẫu tattoo trên Pinterest
      </h3>
      <p className="text-gray-600 mb-6 text-sm">
        Tìm kiếm mẫu xăm hình với hơn 1 triệu ý tưởng trên Pinterest
      </p>
      
      <div className="space-y-6">
        {/* Search input */}
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Từ khóa tìm kiếm
          </label>
          <div className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ví dụ: dragon (rồng), rose (hoa hồng), mandala..."
              className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-shadow hover:shadow-sm"
              aria-label="Từ khóa tìm kiếm mẫu xăm"
            />
            <Icon 
              name="search" 
              size="sm" 
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" 
            />
          </div>
        </div>
        
        {/* Style selector */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phong cách
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {styles.map((style) => {
              const StyleIcon = style.icon;
              return (
                <button
                  key={style.value}
                  onClick={() => setSelectedStyle(style.value)}
                  className={`px-3 py-2 text-sm rounded-lg border transition-all duration-200 flex items-center justify-center gap-2 ${
                    selectedStyle === style.value
                      ? 'bg-red-50 border-red-300 text-red-700 font-medium shadow-sm'
                      : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                  }`}
                  aria-label={`Chọn phong cách ${style.label}`}
                >
                  <StyleIcon className="w-4 h-4" />
                  <span className="truncate">{style.label.split('(')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Popular searches */}
        <div>
          <p className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
            <Icon name="fire" size="sm" className="text-orange-500" />
            Tìm kiếm phổ biến:
          </p>
          <div className="flex flex-wrap gap-2">
            {popularSearches.map((item) => (
              <button
                key={item.term}
                onClick={() => handleQuickSearch(item.term)}
                className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition-colors duration-200 flex items-center gap-1.5"
                aria-label={`Tìm kiếm ${item.label}`}
              >
                <Icon name={item.icon} size="xs" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
        
        {/* Search button */}
        <Button
          onClick={handleSearch}
          variant="accent"
          fullWidth
          icon="arrowRight"
          iconPosition="right"
          disabled={!searchTerm.trim()}
          className="py-3 hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
          aria-label="Tìm kiếm trên Pinterest"
        >
          Tìm kiếm trên Pinterest
        </Button>
        
        {/* Tips */}
        <div className="pt-4 border-t">
          <div className="flex items-start space-x-3">
            <Icon name="info" size="sm" className="text-blue-500 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                <Icon name="lightbulb" size="sm" className="text-yellow-500" />
                Gợi ý tìm kiếm:
              </p>
              <ul className="text-xs text-gray-600 space-y-1">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                  Sử dụng từ khóa tiếng Anh để có nhiều kết quả hơn
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                  Thêm kích thước (small, medium, large) và vị trí (arm, back)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                  Kết hợp nhiều từ khóa với dấu "+"
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PinterestSearchBox;