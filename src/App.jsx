import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingContact from './components/FloatingContact';
import ContactModal from './components/ContactModal';
import HomePage from './pages/HomePage';
import StorePage from './pages/StorePage';
import ProductDetailPage from './pages/ProductDetailPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import { LanguageProvider } from './context/LanguageContext';

// Helper component to scroll to top on page navigation
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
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
      <HashRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#1E293B]">
          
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
            </Routes>
          </main>

          {/* Brandstore-02 Footer */}
          <Footer />

          {/* Floating Call & Zalo Widget */}
          <FloatingContact onOpenContact={() => handleOpenContact(null)} />

          {/* Contact Hotline & Callback Modal (Replacement for Add to Cart) */}
          <ContactModal
            isOpen={isContactModalOpen}
            onClose={() => setIsContactModalOpen(false)}
            selectedProduct={selectedProductForContact}
          />

        </div>
      </HashRouter>
    </LanguageProvider>
  );
}
