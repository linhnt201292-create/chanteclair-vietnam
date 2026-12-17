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
      <a href={companyInfo.zaloUrl} target="_blank" rel="noreferrer">Zalo</a>
      <a href={`tel:${companyInfo.hotline.replace(/\D/g, '')}`}
        aria-label={companyInfo.hotline}>
        <Phone size={17} /> <span>{companyInfo.hotline}</span>
      </a>
      {showScrollTop && <button onClick={scrollToTop} aria-label={isEn ? 'Back to top' : 'Lên đầu trang'}>
        <ChevronUp size={19} />
      </button>}
    </div>
  );
}
