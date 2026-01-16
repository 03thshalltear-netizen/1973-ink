import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Icon from '../components/ui/Icon';
import { artists, tattooStyles } from '../data/mockData';

const Artist = () => {
  const [selectedArtist, setSelectedArtist] = React.useState(artists[0]);

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-[#1a1a1a] text-white py-12 md:py-16">
        <div className="container-responsive">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="md:w-1/2">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Nghệ Sĩ Xăm Hình
              </h1>
              <p className="text-lg text-gray-300 mb-6">
                Đội ngũ nghệ sĩ tài năng với nhiều năm kinh nghiệm
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  as={Link}
                  to="/booking"
                  variant="accent"
                  size="large"
                  icon="calendar"
                >
                  Đặt lịch ngay
                </Button>
                <Button
                  as="a"
                  href={`https://zalo.me/${selectedArtist.zalo}`}
                  variant="secondary"
                  size="large"
                  className="bg-white hover:bg-white/20 border-white/20"
                  icon="phone"
                >
                  Gọi {selectedArtist.phone}
                </Button>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <div className="relative">
                <img
                  src={selectedArtist.avatar}
                  alt={selectedArtist.name}
                  className="w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-8 border-white/10 shadow-2xl"
                />
                <div className="absolute -bottom-4 -right-4 bg-[#dc2626] text-white px-6 py-3 rounded-lg shadow-lg">
                  <div className="text-2xl font-bold">{selectedArtist.rating}</div>
                  <div className="text-sm">Đánh giá</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Artist Selection */}
      <section className="bg-white py-8 border-b">
        <div className="container-responsive">
          <div className="flex flex-col md:flex-row justify-center gap-4">
            {artists.map((artist) => (
              <button
                key={artist.id}
                onClick={() => setSelectedArtist(artist)}
                className={`flex items-center gap-4 p-4 rounded-lg border-2 transition-all ${
                  selectedArtist.id === artist.id
                    ? 'border-[#dc2626] bg-red-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <img
                  src={artist.avatar}
                  alt={artist.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="text-left">
                  <h3 className="font-bold text-lg">{artist.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Icon name="clock" className="w-4 h-4" />
                    <span>{artist.experience} kinh nghiệm</span>
                  </div>
                </div>
                <div className="ml-auto bg-[#dc2626] text-white px-3 py-1 rounded-full text-sm">
                  {artist.rating} ⭐
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Artist Info */}
      <section className="section-spacing bg-white">
        <div className="container-responsive">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-[#1a1a1a]">
              {selectedArtist.name}
            </h2>
            <div className="inline-flex items-center bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm mb-4">
              <Icon name="clock" className="mr-2" />
              <span>{selectedArtist.experience} kinh nghiệm</span>
            </div>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              {selectedArtist.description}
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {selectedArtist.stats.map((stat, index) => (
              <div key={index} className="card p-6 text-center">
                <div className="text-3xl font-bold text-[#dc2626] mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Specialty */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold mb-6 text-[#1a1a1a] text-center">
              Phong cách thành thạo
            </h3>
            <div className="flex flex-wrap gap-3 justify-center">
              {selectedArtist.specialty.map((style, index) => (
                <div
                  key={index}
                  className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors"
                >
                  {style}
                </div>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {tattooStyles
                .filter(style => selectedArtist.specialty.includes(style.name))
                .map((style) => (
                  <div key={style.id} className="card p-4 text-center group hover:border-[#dc2626] transition-colors">
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-red-50 transition-colors">
                      <Icon name={style.icon} className="text-[#1a1a1a] group-hover:text-[#dc2626]" />
                    </div>
                    <h4 className="font-semibold text-[#1a1a1a] mb-1">{style.name}</h4>
                    <p className="text-xs text-gray-500">{style.description}</p>
                  </div>
                ))}
            </div>
          </div>

          {/* Process */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-[#1a1a1a] text-center">
              Quy trình làm việc
            </h3>
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-gray-200 hidden md:block"></div>
              
              <div className="space-y-8 md:space-y-12">
                {[
                  {
                    step: '1',
                    title: 'Tư vấn',
                    description: 'Trao đổi ý tưởng, vị trí, kích thước qua điện thoại/Zalo',
                    icon: 'comments'
                  },
                  {
                    step: '2',
                    title: 'Thiết kế',
                    description: 'Phác thảo thiết kế riêng dựa trên ý tưởng của bạn',
                    icon: 'palette'
                  },
                  {
                    step: '3',
                    title: 'Xác nhận',
                    description: 'Duyệt mẫu thiết kế và đặt cọc 30% để giữ lịch',
                    icon: 'check'
                  },
                  {
                    step: '4',
                    title: 'Thực hiện',
                    description: 'Xăm hình trong môi trường vô trùng tại studio',
                    icon: 'paintBrush'
                  },
                  {
                    step: '5',
                    title: 'Chăm sóc',
                    description: 'Hướng dẫn chi tiết cách chăm sóc sau khi xăm',
                    icon: 'shield'
                  }
                ].map((item, index) => (
                  <div key={item.step} className={`flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                      <div className={`${index % 2 === 0 ? 'md:mr-auto md:ml-0' : 'md:ml-auto md:mr-0'} max-w-md`}>
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 bg-[#dc2626] text-white rounded-full flex items-center justify-center font-bold">
                            {item.step}
                          </div>
                          <h4 className="text-xl font-bold text-[#1a1a1a]">{item.title}</h4>
                        </div>
                        <p className="text-gray-600">{item.description}</p>
                      </div>
                    </div>
                    
                    <div className="my-4 md:my-0">
                      <div className="w-12 h-12 bg-white border-2 border-gray-200 rounded-full flex items-center justify-center z-10 relative">
                        <Icon name={item.icon} className="text-[#1a1a1a]" />
                      </div>
                    </div>
                    
                    <div className="md:w-1/2"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-spacing bg-gray-50">
        <div className="container-responsive text-center">
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-[#1a1a1a]">
              Sẵn sàng cho hình xăm của bạn?
            </h2>
            <p className="text-gray-600 mb-6 max-w-xl mx-auto">
              Liên hệ ngay để được tư vấn miễn phí và đặt lịch hẹn với {selectedArtist.name}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                as={Link}
                to="/booking"
                variant="accent"
                size="large"
                icon="calendar"
              >
                Đặt lịch ngay
              </Button>
              <Button
                as="a"
                href={`https://zalo.me/${selectedArtist.zalo}`}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="large"
                icon="whatsapp"
              >
                Nhắn tin Zalo
              </Button>
              <Button
                as="a"
                href={`tel:${selectedArtist.phone.replace(/\s/g, '')}`}
                variant="secondary"
                size="large"
                icon="phone"
              >
                Gọi điện ngay
              </Button>
            </div>
            <p className="mt-6 text-sm text-gray-500">
              Studio mở cửa từ 9:00 - 22:00
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Artist;