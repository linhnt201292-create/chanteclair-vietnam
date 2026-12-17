import React from 'react';
import { Globe2, ShieldCheck, Zap, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function IdentityCardSection({ compact = false }) {
  const { t, language } = useLanguage();

  const isEn = language === 'en';

  const countries = [
    { name: isEn ? 'Italy' : 'Ý (Italy)', flag: './images/flag-italy.png', note: isEn ? 'Brand Origin & Headquarters' : 'Nơi Khởi Nguồn Thương Hiệu' },
    { name: isEn ? 'Vietnam' : 'Việt Nam', flag: './images/flag-vietnam.png', note: isEn ? 'Official Market 2026' : 'Thị Trường Chính Hãng 2026' },
    { name: isEn ? 'France' : 'Pháp (France)', flag: './images/flag-france.png', note: isEn ? 'European Market' : 'Thị Trường Châu Âu' },
    { name: isEn ? 'Switzerland' : 'Thụy Sĩ (Switzerland)', flag: './images/flag-switzerland.png', note: isEn ? 'European Market' : 'Thị Trường Châu Âu' },
    { name: isEn ? 'China' : 'Trung Quốc (China)', flag: './images/flag-china.png', note: isEn ? 'Asian Market' : 'Thị Trường Châu Á' },
    { name: isEn ? 'Romania' : 'Romania', flag: './images/flag-romania.png', note: isEn ? 'Eastern Europe' : 'Thị Trường Đông Âu' },
    { name: isEn ? 'Ukraine' : 'Ukraine', flag: './images/flag-ukraine.png', note: isEn ? 'Eastern Europe' : 'Thị Trường Đông Âu' },
    { name: isEn ? 'Bulgaria' : 'Bulgaria', flag: './images/flag-bulgaria.png', note: isEn ? 'Eastern Europe' : 'Thị Trường Đông Âu' },
    { name: isEn ? 'Germany' : 'Đức (Germany)', flag: './images/flag-germany.png', note: isEn ? 'Central Europe' : 'Thị Trường Trung Âu' },
    { name: isEn ? 'Spain' : 'Tây Ban Nha (Spain)', flag: './images/flag-spain.png', note: isEn ? 'Southern Europe' : 'Thị Trường Nam Âu' },
  ];

  // Duplicate for smooth seamless infinite scroll marquee
  const marqueeList = [...countries, ...countries];

  return (
    <section className="py-16 sm:py-20 bg-white border-b border-red-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {!compact && (
        <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-[#DC2626] via-[#B91C1C] to-[#991B1B] text-white p-6 sm:p-12 border-4 border-red-500/20">
          
          {/* Subtle Background Rooster watermark */}
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-x-12 translate-y-12">
            <img loading="lazy" src="./images/logo.webp" alt="" className="w-96 h-96 object-contain" />
          </div>

          <div className="relative z-10 space-y-8">
            
            {/* Top Identity Card Header */}
            <div className="text-center sm:text-left border-b border-red-400/40 pb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase font-extrabold tracking-widest text-[#FEF08A] bg-black/25 px-3 py-1 rounded-md inline-block mb-2">
                  {t('identity_badge')}
                </span>
                <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight uppercase">
                  {t('identity_title')}
                </h2>
                <p className="text-xs sm:text-sm text-red-100 font-medium">
                  {t('identity_sub')}
                </p>
              </div>

              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20">
                <Globe2 className="w-5 h-5 text-[#FEF08A]" />
                <span className="text-xs font-black uppercase tracking-wider text-white">{t('identity_countries_badge')}</span>
              </div>
            </div>

            {/* Core Body: Rooster Emblem on Left + 3 Identity Stripes on Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Rooster Circular Emblem */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center text-center p-6 bg-white/10 backdrop-blur-sm rounded-3xl border border-white/20 shadow-inner">
                <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full bg-white p-4 shadow-2xl flex items-center justify-center transform hover:rotate-3 transition-transform duration-500">
                  <img loading="lazy"
                    src="./images/logo.webp"
                    alt={isEn ? 'Chanteclair rooster emblem' : 'Biểu tượng gà trống Chanteclair'}
                    className="w-full h-full object-contain filter drop-shadow"
                  />
                </div>
                <h3 className="mt-4 text-xl font-black text-white uppercase tracking-wider">
                  Chanteclair
                </h3>
                <p className="text-xs text-red-200 font-semibold tracking-widest uppercase">
                  {t('identity_emblem_sub')}
                </p>
              </div>

              {/* Right 3 Identity Stripes */}
              <div className="lg:col-span-7 space-y-4">
                
                {/* Stripe 1: Positioning */}
                <div className="p-5 sm:p-6 rounded-2xl bg-white text-slate-900 shadow-xl border-l-8 border-[#DC2626] transform hover:-translate-y-1 transition-all">
                  <div className="flex items-center justify-between gap-3 mb-1">
                    <span className="text-xs font-extrabold text-[#DC2626] uppercase tracking-wider">
                      {t('stripe1_label')}
                    </span>
                    <ShieldCheck className="w-5 h-5 text-[#DC2626]" />
                  </div>
                  <h4 className="text-base sm:text-xl font-black text-slate-900 uppercase tracking-tight">
                    {t('stripe1_title')}
                  </h4>
                  <p className="text-xs text-slate-600 mt-1">
                    {t('stripe1_desc')}
                  </p>
                </div>

                {/* Stripe 2: Attributes */}
                <div className="p-5 sm:p-6 rounded-2xl bg-white text-slate-900 shadow-xl border-l-8 border-[#16387C] transform hover:-translate-y-1 transition-all">
                  <div className="flex items-center justify-between gap-3 mb-1">
                    <span className="text-xs font-extrabold text-[#16387C] uppercase tracking-wider">
                      {t('stripe2_label')}
                    </span>
                    <Zap className="w-5 h-5 text-[#16387C]" />
                  </div>
                  <h4 className="text-base sm:text-xl font-black text-slate-900 uppercase tracking-tight">
                    {t('stripe2_title')}
                  </h4>
                  <p className="text-xs text-slate-600 mt-1">
                    {t('stripe2_desc')}
                  </p>
                </div>

                {/* Stripe 3: Heritage */}
                <div className="p-5 sm:p-6 rounded-2xl bg-white text-slate-900 shadow-xl border-l-8 border-[#D97706] transform hover:-translate-y-1 transition-all">
                  <div className="flex items-center justify-between gap-3 mb-1">
                    <span className="text-xs font-extrabold text-[#D97706] uppercase tracking-wider">
                      {t('stripe3_label')}
                    </span>
                    <Sparkles className="w-5 h-5 text-[#D97706]" />
                  </div>
                  <h4 className="text-base sm:text-xl font-black text-slate-900 uppercase tracking-tight">
                    {t('stripe3_title')}
                  </h4>
                  <p className="text-xs text-slate-600 mt-1">
                    {t('stripe3_desc')}
                  </p>
                </div>

              </div>

            </div>

          </div>
        </div>

        )}

        {/* Running Flags Strip (Ảnh cờ chạy liên tục) */}
        <div className="space-y-4">
          <div className="text-center space-y-2">
            <span className="inline-block bg-red-100 text-[#DC2626] text-[11px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full">
              {t('marquee_badge')}
            </span>
            <h3 className="text-xl sm:text-3xl font-black text-slate-900 uppercase tracking-tight">
              {t('marquee_title')}
            </h3>
            <p className="text-xs text-slate-500">
              {t('marquee_sub')}
            </p>
          </div>

          {/* Marquee Container with fade edge masks */}
          <div className="relative w-full overflow-hidden py-4 rounded-2xl bg-slate-50/70 border border-slate-200">
            {/* Left and Right gradient fades */}
            <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none" />

            {/* Scrolling Flags Marquee */}
            <div className="animate-marquee flex items-center gap-6">
              {marqueeList.map((c, i) => (
                <div
                  key={`${c.name}-${i}`}
                  className="flex items-center gap-3.5 bg-white px-5 py-3 rounded-2xl shadow-sm border border-slate-200 hover:border-red-300 hover:shadow-md transition-all shrink-0 cursor-default"
                >
                  <div className="w-12 h-8 rounded-md overflow-hidden shadow-sm border border-slate-200 shrink-0 flex items-center justify-center bg-slate-100">
                    <img loading="lazy"
                      src={c.flag}
                      alt={c.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h5 className="text-xs font-black text-slate-900 whitespace-nowrap">
                      {c.name}
                    </h5>
                    <span className="text-[10px] font-semibold text-[#DC2626] block whitespace-nowrap">
                      {c.note}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
