import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sparkles, ShieldCheck, HeartHandshake, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function ItalianEssenceSection({ onOpenContact }) {
  const { t, language } = useLanguage();
  const { pathname } = useLocation();
  const isAboutPage = pathname.replace(/\/$/, '') === '/about';

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-white via-red-50/20 to-white border-b border-red-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 bg-red-100 text-[#DC2626] text-xs uppercase font-extrabold px-3.5 py-1 rounded-full tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t('essence_badge')}</span>
          </div>
          
          <div className="flex items-center justify-center gap-3">
            <img loading="lazy" src="./images/logo.webp" alt="Chanteclair Logo" className="h-10 sm:h-12 w-auto object-contain" />
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight uppercase">
              {t('essence_title')}
            </h2>
          </div>
          
          <p className="text-xs sm:text-sm font-semibold text-[#DC2626] tracking-wide uppercase">
            {t('essence_sub')}
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-4 text-slate-700 leading-relaxed text-sm sm:text-base">
              <p className="font-semibold text-slate-900 text-base sm:text-lg border-l-4 border-[#DC2626] pl-4">
                {t('essence_p1')}
              </p>
              
              <p className="text-slate-600">
                {t('essence_p2')}
              </p>
            </div>

            {/* 3 Core Points */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-white border border-red-100 shadow-sm space-y-1.5 hover:border-red-300 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-red-100 text-[#DC2626] flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-slate-900 uppercase">{t('essence_point1_title')}</h4>
                <p className="text-[11px] text-slate-500">{t('essence_point1_desc')}</p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-blue-100 shadow-sm space-y-1.5 hover:border-blue-300 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-[#16387C] flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-slate-900 uppercase">{t('essence_point2_title')}</h4>
                <p className="text-[11px] text-slate-500">{t('essence_point2_desc')}</p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-amber-100 shadow-sm space-y-1.5 hover:border-amber-300 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center">
                  <HeartHandshake className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-slate-900 uppercase">{t('essence_point3_title')}</h4>
                <p className="text-[11px] text-slate-500">{t('essence_point3_desc')}</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to="/store"
                className="inline-flex items-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold uppercase tracking-wider px-6 py-3.5 rounded-xl shadow-md shadow-red-500/25 transition-all"
              >
                <span>{t('essence_btn_products')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              
              {!isAboutPage && (
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 border border-slate-300 hover:border-slate-400 text-slate-700 text-xs font-bold uppercase tracking-wider px-6 py-3.5 rounded-xl hover:bg-slate-50 transition-all"
                >
                  <span>{t('essence_btn_about')}</span>
                </Link>
              )}
            </div>
          </div>

          {/* Right Image Column: Family Cleaning */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100 group">
              <img loading="lazy"
                src="./images/family-cleaning.webp"
                alt={language === 'en' ? 'Family cleaning with Chanteclair' : 'Gia đình dọn nhà cùng Chanteclair'}
                className="w-full h-auto object-cover group-hover:scale-103 transition-transform duration-700"
              />
              
              {/* Overlay Badge */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-red-100 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#DC2626] text-white flex items-center justify-center shrink-0 font-black text-sm">
                    IT
                  </div>
                  <div>
                    <h5 className="text-xs font-extrabold text-slate-900 uppercase">
                      {t('essence_card_title')}
                    </h5>
                    <p className="text-[11px] text-slate-500">
                      {t('essence_card_sub')}
                    </p>
                  </div>
                </div>
                
                <span className="hidden sm:inline-block text-[11px] font-bold text-[#DC2626] bg-red-50 px-2.5 py-1 rounded-md">
                  {t('essence_card_badge')}
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
