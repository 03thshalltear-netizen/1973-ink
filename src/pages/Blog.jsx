import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Icon from '../components/ui/Icon';

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'Tất cả' },
    { id: 'tips', name: 'Mẹo & Kiến thức' },
    { id: 'stories', name: 'Câu chuyện khách hàng' },
    { id: 'aftercare', name: 'Chăm sóc' },
    { id: 'design', name: 'Ý tưởng thiết kế' }
  ];

  const blogPosts = [
    {
      id: 1,
      title: '5 Điều Cần Biết Trước Khi Xăm Hình Lần Đầu',
      excerpt: 'Chia sẻ kinh nghiệm cho những ai lần đầu xăm hình, từ chọn vị trí đến chuẩn bị tâm lý.',
      category: 'tips',
      date: '15/01/2024',
      readTime: '5 phút',
      image: 'https://images.unsplash.com/photo-1611241893603-3c359704e0ee?w=400&h=250&fit=crop',
      featured: true
    },
    {
      id: 2,
      title: 'Hành Trình Xăm Kín Tay Của Một Khách Hàng',
      excerpt: 'Câu chuyện về hành trình 6 tháng để hoàn thành hình xăm full sleeve của khách hàng A.',
      category: 'stories',
      date: '10/01/2024',
      readTime: '8 phút',
      image: 'https://images.unsplash.com/photo-1605647533135-51b5906087d0?w=400&h=250&fit=crop'
    },
    {
      id: 3,
      title: 'Cách Chăm Sóc Hình Xăm Mùa Hè',
      excerpt: 'Những lưu ý đặc biệt khi chăm sóc hình xăm trong thời tiết nóng ẩm của mùa hè.',
      category: 'aftercare',
      date: '05/01/2024',
      readTime: '4 phút',
      image: 'https://images.unsplash.com/photo-1579546929662-711aa81148cf?w=400&h=250&fit=crop'
    },
    {
      id: 4,
      title: 'Ý Nghĩa Các Biểu Tượng Traditional Phổ Biến',
      excerpt: 'Tìm hiểu ý nghĩa ẩn sau các biểu tượng traditional như chim én, neo tàu, hoa hồng...',
      category: 'design',
      date: '28/12/2023',
      readTime: '6 phút',
      image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=250&fit=crop'
    },
    {
      id: 5,
      title: 'Cover-up: Cách Biến Hình Xăm Cũ Thành Mới',
      excerpt: 'Giải pháp cho những hình xăm cũ không ưng ý, cách thiết kế cover-up hiệu quả.',
      category: 'tips',
      date: '20/12/2023',
      readTime: '7 phút',
      image: 'https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?w=400&h=250&fit=crop'
    },
    {
      id: 6,
      title: 'Chọn Phong Cách Xăm Phù Hợp Với Tính Cách',
      excerpt: 'Hướng dẫn chọn phong cách xăm dựa trên tính cách và phong cách cá nhân.',
      category: 'design',
      date: '15/12/2023',
      readTime: '5 phút',
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=250&fit=crop'
    }
  ];

  const filteredPosts = activeCategory === 'all' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  const featuredPost = blogPosts.find(post => post.featured);

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-[#1a1a1a] text-white py-12 md:py-16">
        <div className="container-responsive text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Blog Tattoo
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Chia sẻ kiến thức, câu chuyện và kinh nghiệm về nghệ thuật xăm hình
          </p>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="section-spacing bg-white">
          <div className="container-responsive">
            <div className="card overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative h-64 lg:h-auto">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#dc2626] text-white px-3 py-1 rounded-full text-sm font-medium">
                      Bài nổi bật
                    </span>
                  </div>
                </div>
                
                <div className="p-6 lg:p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                      {categories.find(c => c.id === featuredPost.category)?.name}
                    </span>
                    <div className="text-sm text-gray-500">
                      {featuredPost.date} • {featuredPost.readTime} đọc
                    </div>
                  </div>
                  
                  <h2 className="text-2xl lg:text-3xl font-bold mb-4 text-[#1a1a1a]">
                    {featuredPost.title}
                  </h2>
                  
                  <p className="text-gray-600 mb-6">
                    {featuredPost.excerpt}
                  </p>
                  
                  <Button
                    as={Link}
                    to={`/blog/${featuredPost.id}`}
                    variant="accent"
                    icon="arrowRight"
                    iconPosition="right"
                  >
                    Đọc bài viết
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Blog Content */}
      <section className="section-spacing bg-gray-50">
        <div className="container-responsive">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Main Content */}
            <div className="lg:w-2/3">
              {/* Categories */}
              <div className="mb-8">
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        activeCategory === category.id
                          ? 'bg-[#dc2626] text-white'
                          : 'bg-white text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Blog Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredPosts.map((post) => (
                  <article key={post.id} className="card overflow-hidden group hover:shadow-lg transition-shadow">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-700 rounded-full text-xs font-medium">
                          {categories.find(c => c.id === post.category)?.name}
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center text-sm text-gray-500 mb-3">
                        <Icon name="calendar" size="sm" className="mr-1" />
                        <span className="mr-4">{post.date}</span>
                        <Icon name="clock" size="sm" className="mr-1" />
                        <span>{post.readTime}</span>
                      </div>
                      
                      <h3 className="text-xl font-bold mb-3 text-[#1a1a1a] group-hover:text-[#dc2626] transition-colors">
                        {post.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-4">
                        {post.excerpt}
                      </p>
                      
                      <Button
                        as={Link}
                        to={`/blog/${post.id}`}
                        variant="secondary"
                        size="small"
                        icon="arrowRight"
                        iconPosition="right"
                        className="group-hover:border-[#dc2626] group-hover:text-[#dc2626]"
                      >
                        Đọc tiếp
                      </Button>
                    </div>
                  </article>
                ))}
              </div>

              {/* Empty State */}
              {filteredPosts.length === 0 && (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon name="fileAlt" className="text-gray-400" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-700 mb-2">
                    Chưa có bài viết trong mục này
                  </h3>
                  <p className="text-gray-500 mb-6">
                    Chúng tôi sẽ cập nhật bài viết mới sớm nhất
                  </p>
                  <Button
                    onClick={() => setActiveCategory('all')}
                    variant="secondary"
                  >
                    Xem tất cả bài viết
                  </Button>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:w-1/3">
              <div className="space-y-6">
                {/* About Blog */}
                <div className="card p-6">
                  <h3 className="font-bold text-lg mb-4 text-[#1a1a1a]">
                    Về Blog Của Chúng Tôi
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Nơi chia sẻ kiến thức, kinh nghiệm và câu chuyện về nghệ thuật xăm hình. Từ hướng dẫn chăm sóc đến những câu chuyện đằng sau các tác phẩm.
                  </p>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Icon name="user" size="sm" />
                    <span>Tác giả: Trần Thanh Tattoo</span>
                  </div>
                </div>

                {/* Popular Categories */}
                <div className="card p-6">
                  <h3 className="font-bold text-lg mb-4 text-[#1a1a1a]">
                    Chuyên mục phổ biến
                  </h3>
                  <div className="space-y-2">
                    {categories.slice(1).map((category) => (
                      <button
                        key={category.id}
                        onClick={() => setActiveCategory(category.id)}
                        className={`flex items-center justify-between w-full p-3 rounded-lg text-left transition-colors ${
                          activeCategory === category.id
                            ? 'bg-red-50 text-[#dc2626]'
                            : 'hover:bg-gray-50'
                        }`}
                      >
                        <span>{category.name}</span>
                        <span className="text-sm text-gray-500">
                          ({blogPosts.filter(p => p.category === category.id).length})
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Recent Posts */}
                <div className="card p-6">
                  <h3 className="font-bold text-lg mb-4 text-[#1a1a1a]">
                    Bài viết gần đây
                  </h3>
                  <div className="space-y-4">
                    {blogPosts.slice(0, 3).map((post) => (
                      <Link
                        key={post.id}
                        to={`/blog/${post.id}`}
                        className="flex items-start gap-3 group"
                      >
                        <div className="w-16 h-16 flex-shrink-0">
                          <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-full object-cover rounded"
                          />
                        </div>
                        <div>
                          <h4 className="font-medium text-sm text-[#1a1a1a] group-hover:text-[#dc2626] transition-colors line-clamp-2">
                            {post.title}
                          </h4>
                          <p className="text-xs text-gray-500 mt-1">{post.date}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Newsletter */}
                <div className="card p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-4">
                    <Icon name="envelope" className="text-white" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">
                    Nhận bài viết mới
                  </h3>
                  <p className="text-gray-300 text-sm mb-4">
                    Đăng ký để nhận bài viết mới và ưu đãi đặc biệt
                  </p>
                  <div className="space-y-3">
                    <input
                      type="email"
                      placeholder="Email của bạn"
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-white/30"
                    />
                    <Button
                      variant="accent"
                      fullWidth
                      icon="arrowRight"
                      iconPosition="right"
                    >
                      Đăng ký
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-spacing bg-white">
        <div className="container-responsive text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-[#1a1a1a]">
            Có câu hỏi về bài viết?
          </h2>
          <p className="text-gray-600 mb-6 max-w-xl mx-auto">
            Liên hệ với chúng tôi để được giải đáp thắc mắc hoặc góp ý về nội dung
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              as="a"
              href="https://zalo.me/0983832373"
              target="_blank"
              rel="noopener noreferrer"
              variant="accent"
              icon="whatsapp"
            >
              Nhắn tin Zalo
            </Button>
            <Button
              as="a"
              href="https://www.facebook.com/ttthanhtattoolongan"
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              icon="facebook"
            >
              Facebook
            </Button>
            <Button
              as="a"
              href="mailto:contact@example.com"
              variant="secondary"
              icon="envelope"
            >
              Email
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;