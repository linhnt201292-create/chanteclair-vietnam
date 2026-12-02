import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, ChevronUp } from 'lucide-react';
import { companyInfo } from '../data/company';
import { useLanguage } from '../context/LanguageContext';

export default function FloatingContact({ onOpenContact }) {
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
    <div className="fixed bottom-6 right-5 z-40 flex flex-col items-end gap-3 select-none">
      
      {/* Scroll to Top */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="w-10 h-10 rounded-full bg-white text-slate-600 hover:text-slate-900 shadow-md border border-slate-200 flex items-center justify-center transition-all hover:-translate-y-1"
          title={isEn ? 'Back to top' : 'Lên đầu trang'}
          aria-label={isEn ? 'Back to top' : 'Lên đầu trang'}
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

      {/* MANDATORY NÚT CHAT ZALO (MÀU XANH ZALO) */}
      <a
        href={companyInfo.zaloUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-2 bg-[#0068FF] hover:bg-[#0052cc] text-white p-2.5 sm:px-4 sm:py-2.5 rounded-full shadow-lg shadow-blue-500/30 transition-all duration-300 hover:scale-105 active:scale-95"
        title={isEn ? 'Chat on Zalo for exclusive offers' : 'Chat Zalo nhận ưu đãi'}
      >
        <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-[#0068FF] font-black text-xs shadow-xs">
          Z
        </div>
        <span className="hidden sm:inline text-xs font-bold pr-1">
          {isEn ? 'Chat Zalo for Best Price' : 'Chat Zalo Nhận Giá Tốt'}
        </span>
      </a>

      {/* MANDATORY NÚT GỌI HOTLINE RUNG LẮC (MÀU ĐỎ) */}
      <a
        href={`tel:${companyInfo.hotline.replace(/\./g, '')}`}
        className="group relative flex items-center gap-2.5 bg-[#D31027] hover:bg-[#BA0C2F] text-white p-3 sm:px-5 sm:py-3.5 rounded-full shadow-xl shadow-red-600/40 transition-all duration-300 hover:scale-105 active:scale-95"
        title={`${isEn ? 'Call Hotline' : 'Gọi Hotline'} ${companyInfo.hotline}`}
      >
        {/* Pulsing ring aura */}
        <span className="absolute -inset-1 rounded-full bg-red-600/35 animate-ping pointer-events-none" />
        
        {/* RUNG LẮC ANIMATION ICON */}
        <div className="relative w-7 h-7 rounded-full bg-white/25 flex items-center justify-center animate-wiggle">
          <Phone className="w-4 h-4 fill-white" />
        </div>

        <div className="hidden sm:flex flex-col text-left pr-1">
          <span className="text-[10px] text-red-100 font-bold uppercase leading-none">
            {isEn ? 'Fast Order Hotline' : 'Hotline Đặt Hàng Nhanh'}
          </span>
          <span className="text-sm font-black tracking-wide leading-tight text-white mt-0.5">
            {companyInfo.hotline}
          </span>
        </div>
      </a>

    </div>
  );
}
