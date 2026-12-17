import React, { useState, useEffect } from 'react';
import { Phone, ChevronUp } from 'lucide-react';
import { companyInfo } from '../data/company';
import { useLanguage } from '../context/LanguageContext';

export default function FloatingContact() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { language } = useLanguage();
  const isEn = language === 'en';

  useEffect(() => {
    const checkScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', checkScroll);
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="contact-dock">
      <a
        href={companyInfo.shopeeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="dock-shopee"
        aria-label="Shopee Mall"
        title="Shopee Mall Chanteclair"
      >
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
          <path d="M5 8h14l-1.2 12.2A1.8 1.8 0 0 1 16 22H8a1.8 1.8 0 0 1-1.8-1.8L5 8Z" />
          <path d="M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8" />
          <path d="M10.2 13.5c0-.9.8-1.5 1.8-1.5s1.8.6 1.8 1.4c0 1.6-3.6 1.2-3.6 3.1 0 .9.8 1.5 1.8 1.5s1.8-.6 1.8-1.4" strokeLinecap="round" />
        </svg>
        <span>Shopee</span>
      </a>
      <a
        href={companyInfo.tiktokShopUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="dock-tiktok"
        aria-label="TikTok Shop"
        title="TikTok Shop Chanteclair"
      >
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 fill-current" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.87a8.16 8.16 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.3Z" />
        </svg>
        <span>TikTok</span>
      </a>
      <a
        href={companyInfo.zaloUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="dock-zalo"
        aria-label="Zalo"
        title={isEn ? 'Chat via Zalo' : 'Nhắn tin Zalo'}
      >
        <span className="!inline text-xs font-black tracking-tight">Zalo</span>
      </a>
      <a
        href={`tel:${companyInfo.hotline.replace(/\D/g, '')}`}
        className="dock-phone"
        aria-label={companyInfo.hotline}
        title={`Hotline: ${companyInfo.hotline}`}
      >
        <Phone size={17} /> <span>{companyInfo.hotline}</span>
      </a>
      {showScrollTop && (
        <button
          type="button"
          className="dock-top"
          onClick={scrollToTop}
          aria-label={isEn ? 'Back to top' : 'Lên đầu trang'}
        >
          <ChevronUp size={19} />
        </button>
      )}
    </div>
  );
}
