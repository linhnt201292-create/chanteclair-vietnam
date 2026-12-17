import { Sheet } from '../components/Shopping';
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X, Sparkles, Globe } from 'lucide-react';
import { companyInfo } from '../data/company';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar({ onOpenContact }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100">
      {/* Top Banner Bar: Điểm nhấn Xanh Hải Quân Ý (Royal Blue) với nhãn Đỏ nổi bật */}
      <div className="bg-[#16387C] text-white text-xs py-1 px-4 border-b border-blue-900">
        <div className="max-w-7xl mx-auto flex flex-row items-center justify-between gap-1.5">
          <div className="flex items-center gap-2">
            <span className="bg-[#DC2626] text-white font-black px-2.5 py-0.5 rounded text-[10px] uppercase tracking-wider shadow-2xs shrink-0">
              {t('topbar_badge')}
            </span>
            <span className="hidden md:inline text-blue-100 font-medium">
              {t('topbar_text')}
            </span>
          </div>

          <div className="flex items-center gap-3 font-semibold text-white">
            <div className="hidden sm:flex items-center gap-1.5">
              <span className="text-blue-200">{t('hotline_label')}</span>
              <a
                href={`tel:${companyInfo.hotline.replace(/[\s.]/g, '')}`}
                className="text-[#FFCA08] hover:text-white flex items-center gap-1.5 font-black tracking-wide transition-colors"
              >
                <Phone className="w-3.5 h-3.5 fill-current" />
                <span>{companyInfo.hotline}</span>
              </a>
            </div>
            <div className="flex items-center gap-1.5 sm:pl-3 sm:border-l border-blue-400/40">
              <Globe className="w-3.5 h-3.5 text-blue-300 shrink-0" />
              <div className="inline-flex items-center bg-blue-950/70 rounded-full p-0.5 border border-blue-400/30 text-[10px] sm:text-[11px]">
                <button
                  type="button"
                  onClick={() => setLanguage('vi')}
                  className={`flex items-center gap-1 px-2 py-0.5 rounded-full font-bold transition-all ${language === 'vi'
                    ? 'bg-[#DC2626] text-white shadow-xs'
                    : 'text-blue-200 hover:text-white'
                    }`}
                  title="Tiếng Việt"
                >
                  <span>🇻🇳</span>
                  <span>VI</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`flex items-center gap-1 px-2 py-0.5 rounded-full font-bold transition-all ${language === 'en'
                    ? 'bg-[#DC2626] text-white shadow-xs'
                    : 'text-blue-200 hover:text-white'
                    }`}
                  title="English"
                >
                  <span>🇬🇧</span>
                  <span>EN</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 lg:h-[72px] gap-2">

          {/* 1. Brand Logo on the FAR LEFT */}
          <Link to="/" className="flex items-center gap-1 sm:gap-3 group shrink-0">
            <div className="w-9 h-9 sm:w-12 sm:h-12 flex items-center justify-center p-0.5 group-hover:scale-105 transition-transform">
              <img
                src="./images/logo.webp"
                alt="Chanteclair Logo"
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg sm:text-2xl font-black tracking-tight text-[#DC2626] uppercase group-hover:text-[#B91C1C] transition-colors">
                CHANTECLAIR
              </span>
              <span className="text-[10px] font-bold text-[#16387C] tracking-widest uppercase">
                {t('brand_sub')}
              </span>
            </div>
          </Link>

          {/* 2. Streamlined Navigation Links: Đỏ chủ đạo với gạch chân đỏ */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-10">
            <Link
              to="/"
              className={`text-sm uppercase tracking-wider font-bold transition-colors whitespace-nowrap py-2 relative ${isActive('/') ? 'text-[#DC2626]' : 'text-slate-700 hover:text-[#DC2626]'
                }`}
            >
              {t('nav_home')}
              {isActive('/') && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#DC2626] rounded-full" />
              )}
            </Link>
            <Link
              to="/store"
              className={`text-sm uppercase tracking-wider font-bold transition-colors whitespace-nowrap py-2 relative ${isActive('/store') ? 'text-[#DC2626]' : 'text-slate-700 hover:text-[#DC2626]'
                }`}
            >
              {t('nav_store')}
              {isActive('/store') && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#DC2626] rounded-full" />
              )}
            </Link>
            <Link
              to="/about"
              className={`text-sm uppercase tracking-wider font-bold transition-colors whitespace-nowrap py-2 relative ${isActive('/about') ? 'text-[#DC2626]' : 'text-slate-700 hover:text-[#DC2626]'
                }`}
            >
              {t('nav_about')}
              {isActive('/about') && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#DC2626] rounded-full" />
              )}
            </Link>
            <Link
              to="/contact"
              className={`text-sm uppercase tracking-wider font-bold transition-colors whitespace-nowrap py-2 relative ${isActive('/contact') ? 'text-[#DC2626]' : 'text-slate-700 hover:text-[#DC2626]'
                }`}
            >
              {t('nav_contact')}
              {isActive('/contact') && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#DC2626] rounded-full" />
              )}
            </Link>
          </nav>

          {/* 3. Hotline Action Button: Đỏ rực rỡ */}
          <div className="hidden lg:flex items-center shrink-0">
            <button
              onClick={() => onOpenContact()}
              className="flex items-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wide shadow-md shadow-red-500/25 transition-all hover:shadow-lg hover:-translate-y-0.5 whitespace-nowrap"
              title={language === 'en' ? 'Order by phone' : 'Gọi đặt hàng'}
            >
              <Phone className="w-3.5 h-3.5 fill-white" />
              <span>{t('nav_hotline_btn')} {companyInfo.hotline}</span>
            </button>
          </div>

          {/* Mobile hamburger menu */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => onOpenContact()}
              className="p-2 text-[#DC2626] hover:bg-red-50 rounded-full"
              title="Hotline"
            >
              <Phone className="w-5 h-5 fill-[#DC2626]" />
            </button>
            <button
              aria-label="Menu" aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:bg-slate-100 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <Sheet side title="Chanteclair" close={() => setMobileMenuOpen(false)}>
          <nav className="flex flex-col space-y-2 text-sm font-bold text-slate-800">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 rounded-lg hover:bg-red-50 hover:text-[#DC2626]"
            >
              {t('nav_home')}
            </Link>
            <Link
              to="/store"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 rounded-lg hover:bg-red-50 hover:text-[#DC2626]"
            >
              {t('nav_store')}
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 rounded-lg hover:bg-red-50 hover:text-[#DC2626]"
            >
              {t('nav_about')}
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 rounded-lg hover:bg-red-50 hover:text-[#DC2626]"
            >
              {t('nav_contact')}
            </Link>
          </nav>

          <div className="pt-3 border-t border-slate-100">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="w-full bg-[#DC2626] text-white py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-red-500/25"
            >
              <Phone className="w-4 h-4 fill-white" />
              <span>{language === 'en' ? 'Call Order Hotline:' : 'Gọi Hotline Đặt Hàng:'} {companyInfo.hotline}</span>
            </button>
          </div>
        </Sheet>
      )}
    </header>
  );
}
