import React, { useState } from 'react';
import { Phone, Search, Menu, X, ShieldCheck, Sparkles, MapPin, ChevronRight } from 'lucide-react';
import { companyInfo } from '../data/company';

export default function Header({ activeTab, setActiveTab, onOpenContact, searchQuery, setSearchQuery }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // EXACT MENU SPECIFIED: Trang chủ, Về thương hiệu, Danh mục sản phẩm, Công năng & Hiệu quả, Điểm bán / Đại lý, Liên hệ
  const navLinks = [
    { id: 'home', label: 'Trang chủ' },
    { id: 'about', label: 'Về thương hiệu' },
    { id: 'products', label: 'Danh mục sản phẩm' },
    { id: 'efficacy', label: 'Công năng & Hiệu quả' },
    { id: 'b2b', label: 'Điểm bán / Đại lý' },
    { id: 'contact', label: 'Liên hệ' },
  ];

  const handleNavClick = (id) => {
    setActiveTab(id);
    setIsMobileMenuOpen(false);
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100">
      {/* Top utility bar */}
      <div className="bg-gradient-to-r from-[#002D72] via-[#0A3B8B] to-[#002D72] text-white text-xs py-2 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1.5">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 bg-[#D31027] text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
              100% Ý
            </span>
            <span className="font-medium text-slate-200 text-[11px] sm:text-xs">
              Nhập khẩu chính ngạch từ Ý • Chất Tẩy Rửa Con Gà Trống Số 1 Châu Âu
            </span>
          </div>
          <div className="flex items-center gap-4 text-slate-300 text-xs">
            <span className="hidden md:inline-flex items-center gap-1 text-[11px]">
              <MapPin className="w-3.5 h-3.5 text-[#FFD100]" />
              Kho Tổng: TP. Hồ Chí Minh & Hà Nội
            </span>
            <div className="flex items-center gap-1.5">
              <span className="text-slate-300 text-[11px]">Tư vấn 24/7:</span>
              <a 
                href={`tel:${companyInfo.hotline.replace(/\./g, '')}`} 
                className="font-bold text-[#FFD100] hover:text-white transition-colors tracking-wide flex items-center gap-1"
              >
                <Phone className="w-3 h-3 fill-current" />
                <span>{companyInfo.hotline}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Chanteclair (icon gà trống + chữ đỏ nền trắng/xanh) */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="relative w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center p-1 bg-white rounded-2xl shadow-sm border border-slate-100 group-hover:scale-105 transition-transform duration-300">
              <img 
                src="./images/logo.png" 
                alt="Logo Chanteclair Con Gà Trống Ý" 
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-[#D31027] group-hover:text-[#BA0C2F] transition-colors font-serif uppercase">
                  Chanteclair
                </span>
                <span className="bg-[#0A3B8B] text-white text-[9px] font-black px-1.5 py-0.5 rounded-sm tracking-wider">
                  ITALY
                </span>
              </div>
              <span className="text-[10px] sm:text-[11px] font-bold text-[#0A3B8B] uppercase tracking-wider hidden sm:block">
                Chất Tẩy Rửa Con Gà Trống Ý
              </span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-xs sm:text-sm font-bold transition-all duration-200 relative py-1 ${
                  activeTab === link.id
                    ? 'text-[#D31027]'
                    : 'text-slate-700 hover:text-[#0A3B8B]'
                }`}
              >
                {link.label}
                {activeTab === link.id && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#D31027] rounded-full animate-fadeIn" />
                )}
              </button>
            ))}
          </nav>

          {/* Right Header Area: Search + Hotline Button */}
          <div className="flex items-center gap-3">
            {/* Quick search input (compact) */}
            <div className="relative hidden lg:block w-44 xl:w-52">
              <input
                type="text"
                placeholder="Tìm sản phẩm..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200/90 rounded-full focus:outline-none focus:border-[#D31027] focus:bg-white transition-all text-slate-700"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
                >
                  ×
                </button>
              )}
            </div>

            {/* MANDATORY NÚT HOTLINE NỔI BẬT GÓC PHẢI */}
            <a
              href={`tel:${companyInfo.hotline.replace(/\./g, '')}`}
              className="hidden sm:inline-flex items-center gap-2 bg-[#D31027] hover:bg-[#BA0C2F] text-white px-4 py-2.5 rounded-full font-extrabold text-xs sm:text-sm shadow-md shadow-red-600/25 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              <Phone className="w-3.5 h-3.5 fill-white animate-pulse" />
              <span>Hotline: {companyInfo.hotline}</span>
            </a>

            {/* Mobile menu toggle button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="xl:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="xl:hidden py-4 border-t border-slate-100 space-y-3 animate-fadeIn">
            {/* Mobile Search */}
            <div className="relative mb-2">
              <input
                type="text"
                placeholder="Tìm kiếm theo tên sản phẩm hoặc công năng..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#D31027]"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>

            {/* Mobile Nav Links */}
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`flex items-center justify-between p-3 rounded-xl text-left text-sm font-bold ${
                    activeTab === link.id
                      ? 'bg-red-50 text-[#D31027]'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 opacity-50" />
                </button>
              ))}
            </div>

            {/* Mobile Hotline CTA */}
            <div className="pt-2">
              <a
                href={`tel:${companyInfo.hotline.replace(/\./g, '')}`}
                className="w-full flex items-center justify-center gap-2 bg-[#D31027] text-white py-3 rounded-xl font-bold text-sm shadow-md"
              >
                <Phone className="w-4 h-4 fill-white" />
                <span>Hotline: {companyInfo.hotline}</span>
              </a>
            </div>
          </div>
        )}

      </div>
    </header>
  );
}
