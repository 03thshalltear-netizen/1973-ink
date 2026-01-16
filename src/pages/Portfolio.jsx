import React, { useState, useMemo, lazy, Suspense, useCallback } from 'react';
import Button from '../components/ui/Button';
import Icon from '../components/ui/Icon';
import { 
  FaAnchor,
  FaDragon,
  FaPortrait,
  FaShapes,
  FaPaintBrush,
  FaFillDrip,
  FaPenFancy,
  FaMinus,
  FaFeatherAlt,
  FaStar
} from 'react-icons/fa';

// Lazy load heavy components
const PinterestSearchBox = lazy(() => import('../components/portfolio/PinterestSearchBox'));

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [imageErrors, setImageErrors] = useState({});

  // Optimized image URLs với Unsplash (free, no attribution required)
  const styleImages = useMemo(() => ({
    traditional: 'https://i.pinimg.com/736x/97/44/4b/97444b4691db750c9d1ecb2e91d3a81b.jpg?w=400&h=300&fit=crop&auto=format&q=80',
    japanese: 'https://i.pinimg.com/736x/42/8b/18/428b18290d0894bc1717ac812320645d.jpg?w=400&h=300&fit=crop&auto=format&q=80',
    realism: 'https://i.pinimg.com/1200x/0b/21/b6/0b21b6c18cd4c2d88a8f5d9bbae01b67.jpg?w=400&h=300&fit=crop&auto=format&q=80',
    geometric: 'https://i.pinimg.com/736x/36/1f/4b/361f4b4f17068ce82f1388f4395a0901.jpg?w=400&h=300&fit=crop&auto=format&q=80',
    watercolor: 'https://i.pinimg.com/1200x/49/c9/5a/49c95a975d19e3ada51b6290df8042c0.jpg?w=400&h=300&fit=crop&auto=format&q=80',
    blackwork: 'https://i.pinimg.com/736x/74/fa/64/74fa6480e56fd375a0981885fc77c55d.jpg?w=400&h=300&fit=crop&auto=format&q=80',
    lettering: 'https://i.pinimg.com/1200x/36/9b/30/369b30c63d8a6b7d5dacd059d53f9a77.jpg?w=400&h=300&fit=crop&auto=format&q=80',
    minimalist: 'https://i.pinimg.com/736x/aa/88/54/aa88542941bc6b061eae8035c26f0542.jpg?w=400&h=300&fit=crop&auto=format&q=80',
    tribal: 'https://i.pinimg.com/1200x/db/33/e3/db33e399890c8d48d05a5c307d8b6579.jpg?w=400&h=300&fit=crop&auto=format&q=80',
    neoTraditional: 'https://i.pinimg.com/1200x/e2/f6/1f/e2f61f3709caa696bb6e9fe68be959f6.jpg?w=400&h=300&fit=crop&auto=format&q=80'
  }), []);

  // Fallback colors (đã tối ưu cho performance)
  const styleColors = useMemo(() => ({
    traditional: 'bg-gradient-to-br from-red-50 to-red-100',
    japanese: 'bg-gradient-to-br from-blue-50 to-blue-100',
    realism: 'bg-gradient-to-br from-gray-50 to-gray-100',
    geometric: 'bg-gradient-to-br from-purple-50 to-purple-100',
    watercolor: 'bg-gradient-to-br from-pink-50 to-pink-100',
    blackwork: 'bg-gradient-to-br from-gray-800 to-gray-900 text-white',
    lettering: 'bg-gradient-to-br from-yellow-50 to-yellow-100',
    minimalist: 'bg-gradient-to-br from-gray-50 to-white',
    tribal: 'bg-gradient-to-br from-orange-50 to-orange-100',
    neoTraditional: 'bg-gradient-to-br from-green-50 to-green-100'
  }), []);

  // React Icons cho mỗi style
  const styleIcons = useMemo(() => ({
    traditional: FaAnchor,
    japanese: FaDragon,
    realism: FaPortrait,
    geometric: FaShapes,
    watercolor: FaPaintBrush,
    blackwork: FaFillDrip,
    lettering: FaPenFancy,
    minimalist: FaMinus,
    tribal: FaFeatherAlt,
    neoTraditional: FaStar
  }), []);

  // Tattoo styles data (đã tối ưu với useMemo)
  const tattooStyles = useMemo(() => [
    {
      id: 'traditional',
      name: 'Traditional (Old School)',
      description: 'Phong cách cổ điển với đường viền đậm, màu sắc cơ bản và hình ảnh biểu tượng.',
      keywords: ['anchor', 'swallow', 'rose', 'heart', 'skull'],
      pinterestTerms: 'american traditional tattoo old school'
    },
    {
      id: 'japanese',
      name: 'Japanese (Irezumi)',
      description: 'Nghệ thuật xăm hình Nhật Bản truyền thống với hình ảnh mang tính biểu tượng.',
      keywords: ['koi fish', 'dragon', 'phoenix', 'samurai', 'lotus'],
      pinterestTerms: 'japanese tattoo irezumi traditional'
    },
    {
      id: 'realism',
      name: 'Realism (Chân thực)',
      description: 'Tái tạo hình ảnh chân thực như ảnh chụp, thường là chân dung hoặc động vật.',
      keywords: ['portrait', 'animal', 'flower', 'landscape'],
      pinterestTerms: 'realism tattoo black and grey photorealistic'
    },
    {
      id: 'geometric',
      name: 'Geometric (Hình học)',
      description: 'Sử dụng hình dạng hình học, đường thẳng, và patterns để tạo thiết kế cân đối.',
      keywords: ['mandala', 'sacred geometry', 'dotwork', 'lines'],
      pinterestTerms: 'geometric tattoo mandala dotwork'
    },
    {
      id: 'watercolor',
      name: 'Watercolor (Màu nước)',
      description: 'Hiệu ứng màu nước với các vệt màu loang, tạo cảm giác hội họa.',
      keywords: ['brush strokes', 'color splashes', 'abstract'],
      pinterestTerms: 'watercolor tattoo colorful splash'
    },
    {
      id: 'blackwork',
      name: 'Blackwork (Đen đặc)',
      description: 'Sử dụng mực đen 100% để tạo ra các thiết kế bold và mạnh mẽ.',
      keywords: ['bold lines', 'solid black', 'tribal', 'ornamental'],
      pinterestTerms: 'blackwork tattoo bold black'
    },
    {
      id: 'lettering',
      name: 'Lettering (Chữ)',
      description: 'Nghệ thuật chữ viết, từ script tinh tế đến bold lettering.',
      keywords: ['script', 'calligraphy', 'typography', 'quotes'],
      pinterestTerms: 'lettering tattoo script calligraphy'
    },
    {
      id: 'minimalist',
      name: 'Minimalist (Tối giản)',
      description: 'Thiết kế nhỏ, đơn giản nhưng ý nghĩa, thường là các biểu tượng tinh tế.',
      keywords: ['fine line', 'small', 'simple', 'symbols'],
      pinterestTerms: 'minimalist tattoo small simple fine line'
    },
    {
      id: 'tribal',
      name: 'Tribal (Bộ lạc)',
      description: 'Lấy cảm hứng từ nghệ thuật xăm hình của các bộ lạc Polynesia, Maori.',
      keywords: ['polynesian', 'maori', 'patterns', 'cultural'],
      pinterestTerms: 'tribal tattoo polynesian maori'
    },
    {
      id: 'neoTraditional',
      name: 'Neo-Traditional',
      description: 'Phát triển từ traditional với nhiều chi tiết và màu sắc hơn.',
      keywords: ['animals', 'detailed', 'vibrant colors', 'vibrant colors'],
      pinterestTerms: 'neo traditional tattoo modern'
    }
  ], []);

  // Categories filter với icons
  const categories = useMemo(() => [
    { id: 'all', name: 'Tất cả', icon: 'palette' },
    { id: 'traditional', name: 'Traditional', icon: 'anchor' },
    { id: 'japanese', name: 'Japanese', icon: 'dragon' },
    { id: 'realism', name: 'Realism', icon: 'portrait' },
    { id: 'geometric', name: 'Geometric', icon: 'shapes' },
    { id: 'watercolor', name: 'Watercolor', icon: 'paintBrush' },
    { id: 'minimalist', name: 'Minimalist', icon: 'minus' }
  ], []);

  // Filtered styles
  const displayedStyles = useMemo(() => 
    activeFilter === 'all' 
      ? tattooStyles 
      : tattooStyles.filter(style => style.id === activeFilter)
  , [activeFilter, tattooStyles]);

  // Handlers - sử dụng useCallback để tối ưu
  const handlePinterestSearch = useCallback((styleId, terms) => {
    const url = `https://pinterest.com/search/pins/?q=${encodeURIComponent(terms)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }, []);

  const handleImageError = useCallback((styleId) => {
    setImageErrors(prev => ({ ...prev, [styleId]: true }));
  }, []);

  const handleFilterChange = useCallback((filterId) => {
    setActiveFilter(filterId);
    // Scroll to top of grid on filter change
    document.getElementById('styles-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#1a1a1a] to-gray-900 text-white py-12 md:py-16">
        <div className="container-responsive text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Tìm Mẫu Xăm
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Khám phá các phong cách xăm hình và tìm cảm hứng trên Pinterest
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="section-spacing bg-white">
        <div className="container-responsive">
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-[#1a1a1a] text-center">
              Chọn phong cách
            </h2>
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => {
                const IconComponent = category.icon === 'palette' ? Icon : 
                                   category.icon === 'anchor' ? FaAnchor :
                                   category.icon === 'dragon' ? FaDragon :
                                   category.icon === 'portrait' ? FaPortrait :
                                   category.icon === 'shapes' ? FaShapes :
                                   category.icon === 'paintBrush' ? FaPaintBrush :
                                   FaMinus;
                
                return (
                  <button
                    key={category.id}
                    onClick={() => handleFilterChange(category.id)}
                    className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 flex items-center gap-2 ${
                      activeFilter === category.id
                        ? 'bg-[#1a1a1a] text-white shadow-lg transform scale-105'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-md'
                    }`}
                    aria-label={`Lọc theo phong cách ${category.name}`}
                  >
                    {category.icon === 'palette' ? (
                      <Icon name="palette" size="sm" />
                    ) : (
                      <IconComponent className="w-4 h-4" />
                    )}
                    <span>{category.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active filter indicator */}
          {activeFilter !== 'all' && (
            <div className="mb-6 text-center">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full">
                <Icon name="check" size="sm" className="text-green-500" />
                <span className="text-sm font-medium">
                  Đang hiển thị: {categories.find(c => c.id === activeFilter)?.name}
                </span>
                <button
                  onClick={() => handleFilterChange('all')}
                  className="ml-2 text-blue-500 hover:text-blue-700 text-sm font-medium"
                  aria-label="Xóa bộ lọc"
                >
                  Xóa
                </button>
              </div>
            </div>
          )}

          {/* Styles Grid - Tối ưu với masonry layout */}
          <div id="styles-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {displayedStyles.map((style) => {
              const hasImageError = imageErrors[style.id];
              const StyleIcon = styleIcons[style.id];
              
              return (
                <div 
                  key={style.id} 
                  className="card overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white rounded-xl"
                  role="article"
                  aria-label={`Phong cách ${style.name}`}
                >
                  {/* Image Section với lazy loading */}
                  <div className="relative h-48 md:h-56 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                    {!hasImageError ? (
                      <img
                        src={styleImages[style.id]}
                        alt={style.name}
                        className={`w-full h-full object-cover transition-transform duration-500 hover:scale-110 ${
                          style.id === 'blackwork' ? 'brightness-90' : ''
                        }`}
                        loading="lazy"
                        decoding="async"
                        onError={() => handleImageError(style.id)}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                        srcSet={`${styleImages[style.id]}&w=400 400w, ${styleImages[style.id]}&w=800 800w`}
                      />
                    ) : (
                      <div className={`w-full h-full flex items-center justify-center ${styleColors[style.id]}`}>
                        <div className="text-center p-4">
                          <div className="mb-3 flex justify-center">
                            <StyleIcon className="w-16 h-16 text-gray-600" />
                          </div>
                          <span className="font-bold text-gray-800 text-lg">{style.name.split(' ')[0]}</span>
                        </div>
                      </div>
                    )}
                    
                    {/* Style badge */}
                    <div className="absolute top-3 left-3">
                      <span className="text-xs font-medium bg-white/95 backdrop-blur-sm text-gray-800 px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1.5">
                        <StyleIcon className="w-4 h-4" />
                        {style.name.split(' ')[0]}
                      </span>
                    </div>

                    {/* Pinterest quick action */}
                    <div className="absolute bottom-3 right-3">
                      <button
                        onClick={() => handlePinterestSearch(style.id, style.pinterestTerms)}
                        className="bg-white/90 backdrop-blur-sm hover:bg-white p-2 rounded-full shadow-md transition-all duration-200 hover:shadow-lg hover:scale-110"
                        aria-label={`Tìm mẫu ${style.name} trên Pinterest`}
                      >
                        <Icon name="arrowRight" size="sm" className="text-red-600" />
                      </button>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-4 md:p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <StyleIcon className="w-5 h-5 text-gray-500" />
                      <h3 className="text-lg font-bold text-[#1a1a1a] line-clamp-1">
                        {style.name}
                      </h3>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                      {style.description}
                    </p>

                    {/* Keywords */}
                    <div className="mb-4">
                      <p className="text-xs text-gray-500 mb-2 font-medium flex items-center gap-1">
                        <Icon name="tag" size="xs" />
                        Từ khóa phổ biến:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {style.keywords.slice(0, 3).map((keyword, idx) => (
                          <span
                            key={idx}
                            className="text-xs bg-gray-100 text-gray-700 px-2.5 py-1 rounded-full hover:bg-gray-200 transition-colors"
                            title={keyword}
                          >
                            {keyword}
                          </span>
                        ))}
                        {style.keywords.length > 3 && (
                          <span className="text-xs text-gray-500 px-2 py-1">
                            +{style.keywords.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Pinterest Button */}
                    <Button
                      onClick={() => handlePinterestSearch(style.id, style.pinterestTerms)}
                      variant="accent"
                      size="small"
                      className="w-full hover:shadow-md transition-shadow"
                      icon="arrowRight"
                      iconPosition="right"
                      aria-label={`Mở Pinterest tìm mẫu ${style.name}`}
                    >
                      Tìm mẫu trên Pinterest
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Results count */}
          <div className="mt-6 text-center text-gray-500 text-sm">
            Hiển thị {displayedStyles.length} phong cách
            {activeFilter !== 'all' && ` trong mục "${categories.find(c => c.id === activeFilter)?.name}"`}
          </div>

          {/* Pinterest Tips */}
          <div className="mt-8 bg-gradient-to-r from-red-50 to-pink-50 rounded-xl p-5 border border-red-100">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-red-100 to-pink-100 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm">
                <Icon name="images" className="text-red-600" size="sm" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                  <Icon name="check" className="text-green-500" size="sm" />
                  Mẹo tìm kiếm trên Pinterest
                </h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start space-x-2">
                    <Icon name="check" className="text-green-500 mt-0.5 flex-shrink-0" size="xs" />
                    <span>Dùng từ khóa tiếng Anh để có nhiều kết quả hơn</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Icon name="check" className="text-green-500 mt-0.5 flex-shrink-0" size="xs" />
                    <span>Thêm kích thước: "small", "medium", "large"</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Icon name="check" className="text-green-500 mt-0.5 flex-shrink-0" size="xs" />
                    <span>Thêm vị trí: "arm", "back", "chest", "leg"</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Icon name="check" className="text-green-500 mt-0.5 flex-shrink-0" size="xs" />
                    <span>Kết hợp từ khóa: "dragon + japanese + arm tattoo"</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pinterest Search Box (Lazy loaded) */}
      <section className="section-spacing bg-gradient-to-b from-gray-50 to-white">
        <div className="container-responsive">
          <div className="max-w-2xl mx-auto">
            <Suspense fallback={
              <div className="bg-white rounded-xl p-8 text-center shadow-sm">
                <div className="animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-1/3 mx-auto mb-4"></div>
                  <div className="h-10 bg-gray-200 rounded mb-3"></div>
                  <div className="h-10 bg-gray-200 rounded mb-6"></div>
                  <div className="h-10 bg-gray-200 rounded"></div>
                </div>
              </div>
            }>
              <PinterestSearchBox />
            </Suspense>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-spacing bg-gradient-to-r from-[#1a1a1a] to-gray-900 text-white">
        <div className="container-responsive text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Đã tìm được ý tưởng?
          </h2>
          <p className="text-gray-300 mb-6 max-w-xl mx-auto">
            Liên hệ ngay để được tư vấn và báo giá chi tiết với các nghệ sĩ chuyên nghiệp
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              href="tel:0983832373"
              variant="accent"
              className="hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
            >
              <span className="flex items-center gap-2">
                <Icon name="phone" size="sm" />
                Gọi 0983 83 23 73
              </span>
            </Button>
            <Button
              to="/contact"
              variant="secondary"
              className="bg-white/10 hover:bg-white/20 border-white/20 hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
            >
              <span className="flex items-center gap-2">
                <Icon name="whatsapp" size="sm" />
                Nhắn tin Zalo
              </span>
            </Button>
          </div>
          <p className="mt-4 text-sm text-gray-400">
            Hoặc đến trực tiếp studio tại <strong>467, TL825, Ấp Bình Tiền 2,
X. Đức Hòa, T. Tây Ninh</strong>
          </p>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;