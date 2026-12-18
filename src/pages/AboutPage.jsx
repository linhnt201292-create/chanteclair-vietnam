import React from 'react';
import { Link } from 'react-router-dom';
import {
  Award, ShieldCheck, History, CheckCircle,
  Globe2, Sparkles, Phone, ArrowRight
} from 'lucide-react';
import { companyInfo } from '../data/company';
import ItalianEssenceSection from '../components/ItalianEssenceSection';
import IdentityCardSection from '../components/IdentityCardSection';
import { useLanguage } from '../context/LanguageContext';

export default function AboutPage({ onOpenContact }) {
  const { t } = useLanguage();

  return (
    <div className="bg-white min-h-screen">

      {/* 1. Header Banner */}
      <section className="relative bg-gradient-to-r from-red-50 via-white to-blue-50 text-slate-900 pt-14 pb-20 sm:pt-16 sm:pb-24 text-center border-b border-red-100">
        <div className="max-w-4xl mx-auto px-4 relative z-10 flex flex-col items-center gap-5 sm:gap-6">
          <span className="inline-block bg-red-100 text-[#DC2626] text-xs uppercase font-extrabold px-3.5 py-1.5 rounded-full tracking-wider mb-4 sm:mb-6">
            {t('about_header_badge')}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase leading-tight">
            {t('about_header_title')}
          </h1>
          <p className="text-sm sm:text-base text-blue-100 max-w-xl mx-auto leading-relaxed">
            {t('about_header_desc')}
          </p>
        </div>
      </section>

      {/* 2. THE ESSENCE OF ITALIAN CLEANING (Gia Đình Dọn Dẹp) */}
      <ItalianEssenceSection onOpenContact={onOpenContact} />

      {/* 3. CHANTECLAIR INTERNATIONAL IDENTITY CARD & CỜ CÁC NƯỚC CHẠY */}
      <IdentityCardSection />

      {/* 4. A Few Words About Us / Key Numbers */}
      <section className="py-20 bg-slate-50 border-b border-slate-200 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <span className="text-xs uppercase font-bold tracking-widest text-[#D9232E] block mb-2">
            {t('about_achieve_badge')}
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-12 uppercase">
            {t('about_achieve_title')}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 border border-red-100 shadow-sm rounded-xl">
              <div className="text-4xl font-black text-[#D9232E] mb-2">#1</div>
              <h4 className="text-sm font-bold text-slate-900 mb-1">{t('about_card1_title')}</h4>
              <p className="text-xs text-slate-500">{t('about_card1_desc')}</p>
            </div>

            <div className="bg-white p-8 border border-blue-100 shadow-sm rounded-xl">
              <div className="text-4xl font-black text-[#16387C] mb-2">100%</div>
              <h4 className="text-sm font-bold text-slate-900 mb-1">{t('about_card2_title')}</h4>
              <p className="text-xs text-slate-500">{t('about_card2_desc')}</p>
            </div>

            <div className="bg-white p-8 border border-red-100 shadow-sm rounded-xl">
              <div className="text-4xl font-black text-[#D9232E] mb-2">40+</div>
              <h4 className="text-sm font-bold text-slate-900 mb-1">{t('about_card3_title')}</h4>
              <p className="text-xs text-slate-500">{t('about_card3_desc')}</p>
            </div>

            <div className="bg-white p-8 border border-blue-100 shadow-sm rounded-xl">
              <div className="text-4xl font-black text-[#16387C] mb-2">99.9%</div>
              <h4 className="text-sm font-bold text-slate-900 mb-1">{t('about_card4_title')}</h4>
              <p className="text-xs text-slate-500">{t('about_card4_desc')}</p>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Our Commitments */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 uppercase">
              {t('about_pillars_title')}
            </h2>
            <div className="w-16 h-1 bg-[#D9232E] mx-auto my-3 rounded-full" />
            <p className="text-xs sm:text-sm text-slate-500">
              {t('about_pillars_sub')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 border border-red-100 bg-red-50/30 rounded-xl space-y-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#D9232E]" />
                <h3 className="text-base font-bold text-slate-900">{t('about_pillar1_title')}</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {t('about_pillar1_desc')}
              </p>
            </div>

            <div className="p-6 border border-emerald-100 bg-emerald-50/30 rounded-xl space-y-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <h3 className="text-base font-bold text-slate-900">{t('about_pillar2_title')}</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {t('about_pillar2_desc')}
              </p>
            </div>

            <div className="p-6 border border-blue-100 bg-blue-50/30 rounded-xl space-y-3">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-[#16387C]" />
                <h3 className="text-base font-bold text-slate-900">{t('about_pillar3_title')}</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {t('about_pillar3_desc')}
              </p>
            </div>

            <div className="p-6 border border-amber-100 bg-amber-50/30 rounded-xl space-y-3">
              <div className="flex items-center gap-2">
                <Globe2 className="w-5 h-5 text-amber-600" />
                <h3 className="text-base font-bold text-slate-900">{t('about_pillar4_title')}</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {t('about_pillar4_desc')}
              </p>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
