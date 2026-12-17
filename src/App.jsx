import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import SiteHead from './components/SiteHead';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingContact from './components/FloatingContact';
import ContactModal from './components/ContactModal';
import HomePage from './pages/HomePage';
import StorePage from './pages/StorePage';
import ProductDetailPage from './pages/ProductDetailPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import { LanguageProvider, useLanguage } from './context/LanguageContext';

// Helper component to scroll to top on page navigation
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFound() {
  const { language } = useLanguage();
  const isEn = language === 'en';
  return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-5">
      <p className="text-xs font-extrabold uppercase tracking-widest text-[#D9232E]">404</p>
      <h1 className="text-2xl sm:text-3xl font-extrabold text-[#102f64]">
        {isEn ? 'Page not found' : 'Không tìm thấy trang'}
      </h1>
      <p className="text-sm text-slate-600">
        {isEn
          ? 'The page you requested does not exist or has been moved.'
          : 'Đường dẫn bạn truy cập không tồn tại hoặc đã được chuyển.'}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          to="/store"
          className="bg-[#D9232E] hover:bg-[#B51B24] text-white text-sm font-bold px-6 py-3 rounded-full transition-colors"
        >
          {isEn ? 'View all products' : 'Xem tất cả sản phẩm'}
        </Link>
        <Link
          to="/"
          className="border border-slate-300 hover:border-slate-400 text-slate-700 text-sm font-bold px-6 py-3 rounded-full transition-colors"
        >
          {isEn ? 'Back to home' : 'Về trang chủ'}
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [selectedProductForContact, setSelectedProductForContact] = useState(null);

  const handleOpenContact = (product = null) => {
    setSelectedProductForContact(product);
    setIsContactModalOpen(true);
  };

  return (
    <LanguageProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>

        <ScrollToTop />
        <div className="site-shell min-h-screen flex flex-col bg-[#F8F9FA] text-[#1E293B]">
          
          {/* Brandstore-02 Top Navbar */}
          <Navbar onOpenContact={() => handleOpenContact(null)} />

          {/* Main Content Pages */}
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage onOpenContact={handleOpenContact} />} />
              <Route path="/store" element={<StorePage onOpenContact={handleOpenContact} />} />
              <Route path="/product/:id" element={<ProductDetailPage onOpenContact={handleOpenContact} />} />
              <Route path="/about" element={<AboutPage onOpenContact={handleOpenContact} />} />
              <Route path="/contact" element={<ContactPage onOpenContact={handleOpenContact} />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          {/* Brandstore-02 Footer */}
          <Footer />
          <SiteHead />

          {/* Floating Call & Zalo Widget */}
          <FloatingContact />

          {/* Contact Hotline & Callback Modal (Replacement for Add to Cart) */}
          <ContactModal key={isContactModalOpen ? selectedProductForContact?.id || "general" : "closed"}
            isOpen={isContactModalOpen}
            onClose={() => setIsContactModalOpen(false)}
            selectedProduct={selectedProductForContact}
          />

        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}
