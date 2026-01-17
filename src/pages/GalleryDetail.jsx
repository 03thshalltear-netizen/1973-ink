import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Icon from '../components/ui/Icon';
import { galleryItems, tattooStyles } from '../data/mockData';
import Modal from '../components/ui/Modal';

const GalleryDetail = () => {
  const { id } = useParams();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Tìm item theo ID, nếu không có dùng item đầu tiên
  const item = galleryItems.find(item => item.id === parseInt(id)) || galleryItems[0];
  
  // Tìm các item liên quan (cùng style)
  const relatedItems = galleryItems
    .filter(related => 
      related.id !== item.id && 
      related.style === item.style
    )
    .slice(0, 4);

  const styleInfo = tattooStyles.find(s => s.name.toLowerCase() === item.style) || tattooStyles[0];

  const handlePrevImage = () => {
    setCurrentImageIndex(prev => 
      prev > 0 ? prev - 1 : galleryItems.length - 1
    );
  };

  const handleNextImage = () => {
    setCurrentImageIndex(prev => 
      prev < galleryItems.length - 1 ? prev + 1 : 0
    );
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-[#1a1a1a] text-white py-8 md:py-12">
        <div className="container-responsive">
          <div className="flex items-center justify-between">
            <div>
              <nav className="flex items-center space-x-2 text-sm text-gray-300 mb-4">
                <Link to="/" className="hover:text-white transition-colors">Trang chủ</Link>
                <Icon name="chevronRight" size="sm" />
                <Link to="/portfolio" className="hover:text-white transition-colors">Hình mẫu</Link>
                <Icon name="chevronRight" size="sm" />
                <span className="text-gray-400">Chi tiết</span>
              </nav>
              <h1 className="text-2xl md:text-3xl font-bold">{item.title}</h1>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <Button
                as="a"
                href={`/portfolio?style=${item.style}`}
                variant="secondary"
                size="small"
                className="bg-white/10 hover:bg-white/20 border-white/20"
                icon="palette"
              >
                Xem thêm {styleInfo.name}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-spacing bg-white">
        <div className="container-responsive">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Image */}
            <div className="lg:col-span-2">
              <div className="card overflow-hidden">
                <div className="relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-auto cursor-zoom-in"
                    onClick={() => setLightboxOpen(true)}
                  />
                  
                  {/* Image Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                    <div className="flex items-center justify-between text-white">
                      <div className="flex items-center space-x-4">
                        <button 
                          onClick={() => setLightboxOpen(true)}
                          className="flex items-center space-x-2 hover:text-gray-300 transition-colors"
                        >
                          <Icon name="expand" />
                          <span className="text-sm">Phóng to</span>
                        </button>
                        <div className="flex items-center space-x-1">
                          <Icon name="heart" />
                          <span>{item.likes}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Icon name="clock" />
                        <span className="text-sm">{item.hours} giờ</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Image Info */}
                <div className="p-6 border-t">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Phong cách</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center">
                          <Icon name={styleInfo.icon} size="sm" className="text-[#1a1a1a]" />
                        </div>
                        <span className="font-medium">{styleInfo.name}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Vị trí</p>
                      <p className="font-medium mt-1">{item.placement}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Thời gian</p>
                      <p className="font-medium mt-1">{item.hours} giờ</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Yêu thích</p>
                      <p className="font-medium mt-1">{item.likes} lượt</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Info & Actions */}
            <div className="space-y-6">
              {/* Style Info */}
              <div className="card p-6">
                <h3 className="font-bold text-lg mb-4 text-[#1a1a1a]">
                  Thông tin phong cách
                </h3>
                <div className="flex items-start space-x-3 mb-4">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Icon name={styleInfo.icon} className="text-[#1a1a1a]" />
                  </div>
                  <div>
                    <h4 className="font-semibold">{styleInfo.name}</h4>
                    <p className="text-sm text-gray-600 mt-1">{styleInfo.description}</p>
                  </div>
                </div>
                <Button
                  as={Link}
                  to="/artist"
                  variant="secondary"
                  fullWidth
                  size="small"
                  icon="user"
                >
                  Xem nghệ sĩ thực hiện
                </Button>
              </div>

              {/* Booking CTA */}
              <div className="card p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white">
                <h3 className="font-bold text-lg mb-4">
                  Thích hình này?
                </h3>
                <p className="text-gray-300 text-sm mb-6">
                  Liên hệ ngay để được tư vấn và báo giá chi tiết
                </p>
                <div className="space-y-3">
                  <Button
                    as={Link}
                    to="/booking"
                    variant="accent"
                    fullWidth
                    icon="calendar"
                  >
                    Đặt lịch xăm hình này
                  </Button>
                  <Button
                    as="a"
                    href="https://zalo.me/0983832373"
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    fullWidth
                    className="bg-white/10 hover:bg-white/20 border-white/20"
                    icon="whatsapp"
                  >
                    Nhắn tin Zalo
                  </Button>
                  <Button
                    as="a"
                    href="tel:0983832373"
                    variant="secondary"
                    fullWidth
                    className="bg-white/10 hover:bg-white/20 border-white/20"
                    icon="phone"
                  >
                    Gọi 0983 83 23 73
                  </Button>
                </div>
              </div>

              {/* Tips */}
              <div className="card p-6">
                <h3 className="font-bold text-lg mb-4 text-[#1a1a1a]">
                  Mẹo cho hình tương tự
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-2">
                    <Icon name="check" className="text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-600">
                      Thêm yếu tố cá nhân hóa để hình độc nhất
                    </span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Icon name="check" className="text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-600">
                      Tư vấn với nghệ sĩ về kích thước phù hợp
                    </span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Icon name="check" className="text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-600">
                      Mang hình ảnh tham khảo khi đến studio
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Related Items */}
          {relatedItems.length > 0 && (
            <div className="mt-12">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-[#1a1a1a]">
                  Hình xăm liên quan
                </h2>
                <Link
                  to={`/portfolio?style=${item.style}`}
                  className="text-[#dc2626] hover:text-[#b91c1c] font-medium flex items-center space-x-1"
                >
                  <span>Xem tất cả</span>
                  <Icon name="arrowRight" size="sm" />
                </Link>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {relatedItems.map((related) => (
                  <Link
                    key={related.id}
                    to={`/gallery/${related.id}`}
                    className="group"
                  >
                    <div className="card overflow-hidden">
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={related.image}
                          alt={related.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors"></div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-medium text-[#1a1a1a] group-hover:text-[#dc2626] transition-colors line-clamp-1">
                          {related.title}
                        </h3>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs text-gray-500">{related.placement}</span>
                          <span className="text-xs font-medium">{related.hours} giờ</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
          <Modal
            isOpen={lightboxOpen}
            onClose={() => setLightboxOpen(false)}
            size="full"
            showCloseButton={true}
            closeOnEsc={true}
            closeOnOverlayClick={true}
            overlayClassName="bg-black/90"
            className="bg-transparent shadow-none border-0"
          >
            <div className="relative w-full h-full flex items-center justify-center p-4">
              {/* Navigation Buttons */}
              <button
                onClick={handlePrevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors"
              >
                <Icon name="chevronRight" className="rotate-180" size="xl" />
              </button>
              
              <button
                onClick={handleNextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors"
              >
                <Icon name="chevronRight" size="xl" />
              </button>

              {/* Image */}
              <img
                src={galleryItems[currentImageIndex].image}
                alt={galleryItems[currentImageIndex].title}
                className="max-w-full max-h-full object-contain"
              />

              {/* Image Info */}
              <div className="absolute bottom-4 left-0 right-0 text-center text-white">
                <p className="text-lg font-medium">
                  {galleryItems[currentImageIndex].title}
                </p>
                <p className="text-sm text-gray-300">
                  {currentImageIndex + 1} / {galleryItems.length}
                </p>
              </div>
            </div>
          </Modal>

      {/* CTA Section */}
      <section className="section-spacing bg-gray-50">
        <div className="container-responsive text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-[#1a1a1a]">
            Muốn hình xăm tương tự?
          </h2>
          <p className="text-gray-600 mb-6 max-w-xl mx-auto">
            Liên hệ ngay để được tư vấn thiết kế riêng theo ý tưởng của bạn
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              as={Link}
              to="/booking"
              variant="accent"
              size="large"
              icon="calendar"
            >
              Đặt lịch tư vấn
            </Button>
            <Button
              as="a"
              href="https://www.facebook.com/ttthanhtattoolongan"
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="large"
              icon="facebook"
            >
              Xem thêm trên Facebook
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GalleryDetail;