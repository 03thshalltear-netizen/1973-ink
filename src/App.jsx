import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import WhatsAppFloat from './components/layout/WhatsAppFloat';
import ErrorBoundary from './components/ui/ErrorBoundary';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import Artist from './pages/Artist';
import Booking from './pages/Booking';
import Contact from './pages/Contact';
import Aftercare from './pages/Aftercare';
import Pricing from './pages/Pricing';
import Blog from './pages/Blog';
import GalleryDetail from './pages/GalleryDetail';

// Placeholder pages cho các route mới trong header/footer
const FAQ = () => (
  <div className="pt-20 container-responsive py-12">
    <h1 className="text-3xl font-bold mb-8 text-[#1a1a1a]">Câu Hỏi Thường Gặp</h1>
    <p className="text-gray-600 mb-8">Trang đang được cập nhật...</p>
    <a href="/contact" className="btn-accent inline-flex items-center gap-2">
      <span>Liên hệ để được giải đáp</span>
    </a>
  </div>
);

const Services = () => (
  <div className="pt-20 container-responsive py-12">
    <h1 className="text-3xl font-bold mb-8 text-[#1a1a1a]">Dịch Vụ</h1>
    <p className="text-gray-600 mb-8">Trang đang được cập nhật...</p>
    <a href="/booking" className="btn-accent inline-flex items-center gap-2">
      <span>Đặt lịch dịch vụ</span>
    </a>
  </div>
);

const Studio = () => (
  <div className="pt-20 container-responsive py-12">
    <h1 className="text-3xl font-bold mb-8 text-[#1a1a1a]">Studio & Thiết Bị</h1>
    <p className="text-gray-600 mb-8">Trang đang được cập nhật...</p>
    <a href="/contact" className="btn-accent inline-flex items-center gap-2">
      <span>Tham quan studio</span>
    </a>
  </div>
);

const Testimonials = () => (
  <div className="pt-20 container-responsive py-12">
    <h1 className="text-3xl font-bold mb-8 text-[#1a1a1a]">Câu Chuyện Khách Hàng</h1>
    <p className="text-gray-600 mb-8">Trang đang được cập nhật...</p>
    <a href="/contact" className="btn-accent inline-flex items-center gap-2">
      <span>Xem đánh giá</span>
    </a>
  </div>
);

const PrivacyPolicy = () => (
  <div className="pt-20 container-responsive py-12 max-w-4xl">
    <h1 className="text-3xl font-bold mb-8 text-[#1a1a1a]">Chính Sách Bảo Mật</h1>
    <div className="prose prose-lg">
      <p className="text-gray-600">Trang đang được cập nhật...</p>
    </div>
  </div>
);

const Terms = () => (
  <div className="pt-20 container-responsive py-12 max-w-4xl">
    <h1 className="text-3xl font-bold mb-8 text-[#1a1a1a]">Điều Khoản Dịch Vụ</h1>
    <div className="prose prose-lg">
      <p className="text-gray-600">Trang đang được cập nhật...</p>
    </div>
  </div>
);

const NotFound = () => (
  <div className="pt-20 container-responsive text-center py-20">
    <div className="max-w-md mx-auto">
      <div className="text-6xl font-bold text-gray-300 mb-6">404</div>
      <h1 className="text-3xl font-bold mb-4 text-[#1a1a1a]">Trang không tìm thấy</h1>
      <p className="text-gray-600 mb-8">Trang bạn đang tìm kiếm không tồn tại hoặc đã bị di chuyển.</p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <a 
          href="/" 
          className="btn-accent px-6 py-3 rounded-lg font-medium inline-flex items-center justify-center gap-2"
        >
          <span>Về trang chủ</span>
        </a>
        <a 
          href="/portfolio" 
          className="border border-[#1a1a1a] text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white px-6 py-3 rounded-lg font-medium inline-flex items-center justify-center gap-2 transition-colors"
        >
          <span>Xem hình mẫu</span>
        </a>
        <a 
          href="/contact" 
          className="border border-[#dc2626] text-[#dc2626] hover:bg-[#dc2626] hover:text-white px-6 py-3 rounded-lg font-medium inline-flex items-center justify-center gap-2 transition-colors"
        >
          <span>Liên hệ hỗ trợ</span>
        </a>
      </div>
    </div>
  </div>
);

function App() {
  return (
    <ErrorBoundary>
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            {/* Main Pages */}
            <Route path="/" element={<Home />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/artist" element={<Artist />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/aftercare" element={<Aftercare />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<Blog />} />
            <Route path="/gallery/:id" element={<GalleryDetail />} />
            
            {/* New Pages from Header/Footer */}
            <Route path="/faq" element={<FAQ />} />
            <Route path="/services" element={<Services />} />
            <Route path="/studio" element={<Studio />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<Terms />} />
            
            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppFloat />
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#1a1a1a',
              color: '#fff',
              borderRadius: '8px',
              padding: '16px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            },
            success: {
              iconTheme: {
                primary: '#10b981',
                secondary: '#fff',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            },
          }}
        />
      </div>
    </Router>
    </ErrorBoundary>
  );
}

export default App;