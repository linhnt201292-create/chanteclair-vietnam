import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Star, Phone, Truck, Award, Percent,
  ShieldCheck, CheckCircle2, Sparkles, Flame, Droplets, Check
} from 'lucide-react';
import { products, getLocalizedProduct } from '../data/products';
import { companyInfo } from '../data/company';
import ItalianEssenceSection from '../components/ItalianEssenceSection';
import IdentityCardSection from '../components/IdentityCardSection';
import { useLanguage } from '../context/LanguageContext';

export default function HomePage({ onOpenContact }) {
  const { t, language } = useLanguage();
  const featuredProducts = products
    .filter(p => p.isFeatured)
    .slice(0, 8)
    .map(p => getLocalizedProduct(p, language));
  const [selectedHeroIndex, setSelectedHeroIndex] = React.useState(0);

  const heroProducts = [
    {
      id: 'marsiglia-spray',
      name: t('hero_prod_1_name'),
      shortName: 'Marseille',
      badge: t('hero_prod_1_badge'),
      capacity: t('hero_prod_1_cap'),
      scent: t('hero_prod_1_scent'),
      desc: t('hero_prod_1_desc'),
      image: './images/marsiglia-spray.png',
      color: '#DC2626',
      glow: 'rgba(220, 38, 38, 0.25)',
      accentTag: t('hero_prod_1_tag'),
      rating: '5.0',
      reviews: '2,840'
    },
    {
      id: 'limone-spray',
      name: t('hero_prod_2_name'),
      shortName: language === 'en' ? 'Lemon' : 'Hương Chanh',
      badge: t('hero_prod_2_badge'),
      capacity: t('hero_prod_2_cap'),
      scent: t('hero_prod_2_scent'),
      desc: t('hero_prod_2_desc'),
      image: './images/limone-spray.png',
      color: '#EAB308',
      glow: 'rgba(234, 179, 8, 0.25)',
      accentTag: t('hero_prod_2_tag'),
      rating: '4.9',
      reviews: '1,920'
    },
    {
      id: 'bagno-spray',
      name: t('hero_prod_3_name'),
      shortName: language === 'en' ? 'Bathroom' : 'Phòng Tắm',
      badge: t('hero_prod_3_badge'),
      capacity: t('hero_prod_3_cap'),
      scent: t('hero_prod_3_scent'),
      desc: t('hero_prod_3_desc'),
      image: './images/bagno-spray.png',
      color: '#16387C',
      glow: 'rgba(22, 56, 124, 0.25)',
      accentTag: t('hero_prod_3_tag'),
      rating: '4.9',
      reviews: '1,450'
    },
    {
      id: 'muschio-bianco-laundry',
      name: t('hero_prod_4_name'),
      shortName: language === 'en' ? 'Laundry' : 'Xà Phòng Giặt',
      badge: t('hero_prod_4_badge'),
      capacity: t('hero_prod_4_cap'),
      scent: t('hero_prod_4_scent'),
      desc: t('hero_prod_4_desc'),
      image: './images/muschio-bianco-laundry.png',
      color: '#7C3AED',
      glow: 'rgba(124, 58, 237, 0.25)',
      accentTag: t('hero_prod_4_tag'),
      rating: '5.0',
      reviews: '3,110'
    }
  ];

  const currentHero = heroProducts[selectedHeroIndex];

  return (
    <div className="bg-white">

      {/* 1. HERO SECTION: Nền ĐỎ rực rỡ, mạnh mẽ theo yêu cầu */}
      <section className="relative bg-gradient-to-br from-[#DC2626] via-[#B91C1C] to-[#881337] text-white py-16 sm:py-24 lg:py-28 overflow-hidden shadow-2xl border-b border-red-900/30">

        {/* Ambient background glows */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -right-24 w-96 h-96 bg-black/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-red-400/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Left Column */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">

              <div className="inline-flex items-center gap-2 bg-black/25 backdrop-blur-md border border-white/20 text-[#FEF08A] px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#FEF08A]" />
                <span>{t('hero_badge')}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.12]">
                {t('hero_title_1')} <br />
                <span className="text-[#FEF08A] drop-shadow-sm">{t('hero_title_accent')}</span> {t('hero_title_2')}
              </h1>

              <p className="text-base sm:text-lg text-red-50/90 max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed">
                {t('hero_desc')}
              </p>

              {/* CTAs: Nút 1 Trắng nổi bật trên nền Đỏ, Nút 2 Viền trắng tinh tế */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/store"
                  className="w-full sm:w-auto inline-flex items-center justify-center bg-white hover:bg-red-50 text-[#DC2626] px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all duration-200 shadow-xl shadow-black/25 hover:shadow-2xl hover:scale-105 hover:-translate-y-0.5"
                >
                  <span>{t('hero_cta_store')}</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>

                <Link
                  to="/about"
                  className="w-full sm:w-auto inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white border-2 border-white/80 px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-widest backdrop-blur-sm transition-all duration-200 shadow-xs hover:-translate-y-0.5"
                >
                  <span>{t('hero_cta_about')}</span>
                </Link>
              </div>

              {/* Hotline Callout */}
              <div className="pt-2 flex items-center justify-center lg:justify-start gap-2 text-xs text-red-100">
                <span>{t('hero_order_call')}</span>
                <button
                  onClick={() => onOpenContact()}
                  className="font-black text-[#FEF08A] hover:underline flex items-center gap-1 text-sm tracking-wide"
                >
                  <Phone className="w-3.5 h-3.5 fill-current" />
                  {companyInfo.hotline}
                </button>
              </div>

            </div>

            {/* Right Hero Interactive 3D Showcase Card with High Frosted Glass & Floating Animation */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm sm:max-w-md">

                {/* Ambient Soft Glow halo behind card to blend seamlessly with the red banner */}
                <div className="absolute -inset-2 bg-gradient-to-r from-red-400/30 via-amber-200/25 to-rose-400/30 rounded-3xl blur-2xl opacity-80 animate-pulse-slow pointer-events-none" />

                {/* Main Frosted Glass Card: Kính mờ sang trọng, độ trong suốt cao (15-20%), hòa quyện tuyệt đối vào nền đỏ */}
                <div className="relative w-full bg-white/15 backdrop-blur-3xl p-6 sm:p-7 rounded-3xl border border-white/30 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)] flex flex-col items-center group transition-all duration-500 hover:shadow-[0_30px_70px_-15px_rgba(0,0,0,0.6)] hover:border-white/50 overflow-hidden">

                  {/* Diagonal glass light reflection */}
                  <div className="absolute -top-32 -left-32 w-72 h-72 bg-gradient-to-br from-white/30 via-white/10 to-transparent rounded-full blur-xl pointer-events-none" />

                  {/* Top Badges Bar */}
                  <div className="w-full flex items-center justify-between gap-2 mb-3 relative z-10">
                    {/* Origin Badge with Italian Tricolor Flag */}
                    <div className="inline-flex items-center gap-1.5 bg-black/25 backdrop-blur-md border border-white/25 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shadow-xs">
                      <span className="flex gap-0.5 w-3.5 h-2.5 rounded-xs overflow-hidden">
                        <span className="w-1/3 bg-[#009246]" />
                        <span className="w-1/3 bg-white" />
                        <span className="w-1/3 bg-[#CE2B37]" />
                      </span>
                      <span>{t('hero_card_made_in_italy')}</span>
                    </div>

                    {/* Pulsing Top Badge */}
                    <div className="inline-flex items-center gap-1.5 bg-white text-[#DC2626] text-[10px] font-black uppercase px-3 py-1 rounded-full tracking-wider shadow-md">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626] animate-ping" />
                      <span>{currentHero.badge}</span>
                    </div>
                  </div>

                  {/* Central Showcase with Floating Animation & Dynamic Aura */}
                  <div className="relative h-72 sm:h-80 w-full flex items-center justify-center my-1 select-none">

                    {/* Atmospheric Glow behind bottle */}
                    <div
                      className="absolute w-56 h-56 rounded-full blur-3xl opacity-75 transition-all duration-700 pointer-events-none"
                      style={{ backgroundColor: currentHero.glow }}
                    />

                    {/* Subtle Pedestal Ring */}
                    <div className="absolute w-48 h-48 rounded-full border border-dashed border-white/30 animate-[spin_60s_linear_infinite] pointer-events-none" />

                    {/* Contact Shadow under bottle base */}
                    <div className="absolute bottom-4 w-32 h-3.5 bg-black/40 rounded-[100%] blur-[5px] transform scale-x-125 pointer-events-none" />

                    {/* Floating Left Feature Badge */}
                    <div className="absolute left-1 top-10 bg-black/35 backdrop-blur-md px-3 py-1.5 rounded-2xl shadow-lg border border-white/20 flex items-center gap-1.5 z-10 transition-transform duration-300 hover:scale-105">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      <span className="text-[11px] font-bold text-white">
                        {currentHero.rating} ({currentHero.reviews})
                      </span>
                    </div>

                    {/* Floating Right Highlight Badge */}
                    <div className="absolute right-1 bottom-12 bg-black/35 backdrop-blur-md px-3 py-1.5 rounded-2xl shadow-lg border border-white/20 flex items-center gap-1.5 z-10 transition-transform duration-300 hover:scale-105">
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                      <span className="text-[11px] font-bold text-white">
                        {currentHero.accentTag}
                      </span>
                    </div>

                    {/* The Product Bottle Image with Gentle Floating Animation */}
                    <img
                      key={currentHero.id}
                      src={currentHero.image}
                      alt={currentHero.name}
                      className="relative z-1 max-h-full max-w-full object-contain filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.45)] animate-float cursor-pointer transition-transform duration-500 hover:scale-108"
                      onClick={() => onOpenContact(getLocalizedProduct(products.find(p => p.id === currentHero.id), language))}
                    />
                  </div>

                  {/* Scent & Variant Switcher Tabs with Frosted Glass styling */}
                  <div className="w-full bg-black/25 backdrop-blur-md p-1.5 rounded-2xl border border-white/20 mt-2 mb-3 shadow-inner relative z-10">
                    <div className="grid grid-cols-4 gap-1">
                      {heroProducts.map((p, idx) => {
                        const isActive = selectedHeroIndex === idx;
                        return (
                          <button
                            key={p.id}
                            onClick={() => setSelectedHeroIndex(idx)}
                            className={`flex flex-col items-center py-1.5 px-1 rounded-xl transition-all duration-200 text-center ${isActive
                              ? 'bg-white shadow-md text-[#DC2626] font-black scale-102'
                              : 'text-white/80 hover:text-white hover:bg-white/15 font-medium'
                              }`}
                          >
                            <img
                              src={p.image}
                              alt=""
                              className={`h-7 w-auto object-contain transition-transform ${isActive ? 'scale-110 drop-shadow-sm' : 'opacity-75'
                                }`}
                            />
                            <span className="text-[10px] mt-1 truncate max-w-full leading-tight">
                              {p.shortName}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Product Meta */}
                  <div className="text-center w-full pt-1 relative z-10">
                    <h3 className="text-base font-extrabold text-white tracking-tight drop-shadow-sm transition-colors">
                      {currentHero.name}
                    </h3>
                    <p className="text-xs text-amber-200 font-semibold mt-0.5">
                      {currentHero.capacity} • {currentHero.scent}
                    </p>
                    <p className="text-[11px] text-white/85 mt-1 line-clamp-1 font-medium">
                      {currentHero.desc}
                    </p>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. TRUST BADGES STRIP: Nền trắng, Đỏ chủ đạo xen kẽ Xanh điểm nhấn */}
      <section className="border-b border-red-100 py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 items-center text-center">

            <div className="flex flex-col items-center p-3.5 rounded-2xl bg-red-50/60 border border-red-100 hover:border-red-300 transition-colors">
              <span className="text-xl font-black text-[#DC2626]">{t('trust_1_title')}</span>
              <span className="text-[11px] uppercase font-bold text-slate-600 tracking-wider">{t('trust_1_sub')}</span>
            </div>

            <div className="flex flex-col items-center p-3.5 rounded-2xl bg-blue-50/60 border border-blue-100 hover:border-blue-300 transition-colors">
              <span className="text-xl font-black text-[#16387C]">{t('trust_2_title')}</span>
              <span className="text-[11px] uppercase font-bold text-slate-600 tracking-wider">{t('trust_2_sub')}</span>
            </div>

            <div className="flex flex-col items-center p-3.5 rounded-2xl bg-red-50/60 border border-red-100 hover:border-red-300 transition-colors">
              <span className="text-xl font-black text-[#DC2626]">{t('trust_3_title')}</span>
              <span className="text-[11px] uppercase font-bold text-slate-600 tracking-wider">{t('trust_3_sub')}</span>
            </div>

            <div className="flex flex-col items-center p-3.5 rounded-2xl bg-blue-50/60 border border-blue-100 hover:border-blue-300 transition-colors">
              <span className="text-xl font-black text-[#16387C]">{t('trust_4_title')}</span>
              <span className="text-[11px] uppercase font-bold text-slate-600 tracking-wider">{t('trust_4_sub')}</span>
            </div>

            <div className="flex flex-col items-center p-3.5 rounded-2xl bg-[#DC2626] text-white col-span-2 md:col-span-1 shadow-md shadow-red-500/20">
              <span className="text-xl font-black text-white">{t('trust_5_title')}</span>
              <span className="text-[11px] uppercase font-bold text-red-100 tracking-wider">{t('trust_5_sub')}</span>
            </div>

          </div>
        </div>
      </section>

      {/* 2.5 THE ESSENCE OF ITALIAN CLEANING (Gia đình dọn dẹp) */}
      <ItalianEssenceSection onOpenContact={onOpenContact} />

      {/* 3. 3 PROMOTION CATEGORY CARDS */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">

          {/* Promo Card 1: Đỏ Chanteclair chủ đạo */}
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#DC2626] via-[#B91C1C] to-[#991B1B] text-white p-8 sm:p-10 min-h-[380px] flex flex-col justify-end shadow-xl group">
            <div className="absolute top-6 right-6 group-hover:scale-110 transition-transform duration-500">
              <img src="./images/marsiglia-spray.png" alt="Tẩy dầu mỡ" className="h-48 object-contain filter drop-shadow-2xl" />
            </div>
            <div className="relative z-10 space-y-2 max-w-[210px]">
              <span className="text-xs uppercase font-extrabold tracking-widest text-[#FEF08A] bg-black/20 px-2.5 py-1 rounded-md inline-block">
                {t('promo_bestseller')}
              </span>
              <h3 className="text-2xl font-black leading-tight text-white">
                {t('promo1_title')}
              </h3>
              <p className="text-xs text-red-100">
                {t('promo1_desc')}
              </p>
              <div className="pt-2">
                <Link
                  to="/store?category=degreaser"
                  className="inline-block bg-white hover:bg-red-50 text-[#DC2626] px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors shadow-md rounded-xl"
                >
                  {t('promo_btn')}
                </Link>
              </div>
            </div>
          </div>

          {/* Promo Card 2: Trắng hồng thanh lịch */}
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-white via-[#FFF5F5] to-red-50 border-2 border-red-200 text-slate-900 p-8 sm:p-10 min-h-[380px] flex flex-col justify-end shadow-lg group">
            <div className="absolute top-6 right-6 group-hover:scale-110 transition-transform duration-500">
              <img src="./images/muschio-bianco-laundry.png" alt="Xà phòng giặt" className="h-48 object-contain filter drop-shadow-xl" />
            </div>
            <div className="relative z-10 space-y-2 max-w-[210px]">
              <span className="text-xs uppercase font-extrabold tracking-widest text-[#DC2626] bg-red-100/80 px-2.5 py-1 rounded-md inline-block">
                {t('promo_white_musk')}
              </span>
              <h3 className="text-2xl font-black leading-tight text-slate-900">
                {t('promo2_title')}
              </h3>
              <p className="text-xs text-slate-600">
                {t('promo2_desc')}
              </p>
              <div className="pt-2">
                <Link
                  to="/store?category=laundry"
                  className="inline-block bg-[#DC2626] hover:bg-[#B91C1C] text-white px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors shadow-md rounded-xl"
                >
                  {t('promo_btn')}
                </Link>
              </div>
            </div>
          </div>

          {/* Promo Card 3: XANH HOÀNG GIA (Royal Blue) điểm nhấn cho phòng tắm sáng bóng */}
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#16387C] via-[#1E40AF] to-[#2563EB] text-white p-8 sm:p-10 min-h-[380px] flex flex-col justify-end shadow-xl group">
            <div className="absolute top-6 right-6 group-hover:scale-110 transition-transform duration-500">
              <img src="./images/bagno-spray.png" alt="Phòng tắm" className="h-48 object-contain filter drop-shadow-2xl" />
            </div>
            <div className="relative z-10 space-y-2 max-w-[210px]">
              <span className="text-xs uppercase font-extrabold tracking-widest text-[#FEF08A] bg-black/20 px-2.5 py-1 rounded-md inline-block">
                {t('promo_shine')}
              </span>
              <h3 className="text-2xl font-black leading-tight text-white">
                {t('promo3_title')}
              </h3>
              <p className="text-xs text-blue-100">
                {t('promo3_desc')}
              </p>
              <div className="pt-2">
                <Link
                  to="/store?category=bathroom"
                  className="inline-block bg-white hover:bg-blue-50 text-[#16387C] px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors shadow-md rounded-xl"
                >
                  {t('promo_btn')}
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3.5 CHANTECLAIR INTERNATIONAL IDENTITY CARD & CỜ CÁC NƯỚC CHẠY */}
      <IdentityCardSection />

      {/* 4. FEATURED PRODUCTS: Nền sáng, nhãn Xanh hải quân, nút ĐỎ rực rỡ */}
      <section className="py-16 bg-[#FFFBFB] border-t border-b border-red-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-black text-[#DC2626] uppercase tracking-wider">
              {t('featured_badge')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {t('featured_title')}
            </h2>
            <div className="w-16 h-1 bg-[#DC2626] mx-auto my-3 rounded-full" />
            <p className="text-xs sm:text-sm text-slate-500">
              {t('featured_sub')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {featuredProducts.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-2xl border border-red-100 p-5 flex flex-col justify-between hover:shadow-xl hover:border-red-300 transition-all duration-300 group"
              >
                <div>
                  <Link to={`/product/${p.id}`} className="flex flex-col h-72 w-full p-3.5 mb-4 bg-red-50/30 rounded-xl overflow-hidden">
                    <div className="min-h-[24px] flex items-center justify-between mb-2 shrink-0">
                      {p.badge && (
                        <span className="inline-block bg-[#DC2626] text-white text-[10px] font-black uppercase px-2.5 py-1 rounded-full shadow-xs">
                          {p.badge}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-h-0 flex items-center justify-center p-1">
                      <img
                        src={p.image}
                        alt={p.title}
                        className="max-h-full max-w-full mx-auto object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  </Link>

                  {/* Category */}
                  <span className="text-[11px] uppercase tracking-wider text-[#16387C] font-extrabold block mb-1">
                    {p.categoryName}
                  </span>

                  <Link to={`/product/${p.id}`}>
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#DC2626] transition-colors line-clamp-2 leading-snug">
                      {p.title}
                    </h3>
                  </Link>

                  <div className="flex items-center gap-1 my-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                    ))}
                    <span className="text-[10px] text-slate-400 ml-1 font-semibold">(5.0)</span>
                  </div>

                  <p className="text-xs text-slate-500 mb-4">
                    {t('product_capacity_label')} <strong className="text-slate-800">{p.capacity}</strong>
                  </p>
                </div>

                {/* Nút hành động Đỏ nổi bật */}
                <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
                  <button
                    onClick={() => onOpenContact(p)}
                    className="w-full bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold py-2.5 px-3 uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 rounded-xl shadow-md shadow-red-500/20"
                  >
                    <Phone className="w-3.5 h-3.5 fill-white" />
                    <span>{t('product_contact_btn')}</span>
                  </button>
                  <Link
                    to={`/product/${p.id}`}
                    className="w-full text-center text-[11px] font-bold text-[#16387C] hover:text-[#DC2626] py-1"
                  >
                    {t('product_detail_link')}
                  </Link>
                </div>

              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/store"
              className="inline-flex items-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold uppercase tracking-widest px-8 py-4 shadow-lg shadow-red-500/25 hover:shadow-red-500/40 transition-all rounded-xl"
            >
              <span>{t('product_view_all_btn')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

      {/* 5. SPECIAL BANNER */}
      <section className="relative py-16 bg-gradient-to-r from-[#DC2626] via-[#B91C1C] to-[#991B1B] text-white overflow-hidden shadow-inner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="text-xs uppercase font-extrabold tracking-widest text-[#FEF08A] bg-black/20 px-3 py-1 rounded-full inline-block">
            {t('special_badge')}
          </span>
          <h2 className="text-2xl sm:text-4xl font-black max-w-2xl mx-auto leading-tight text-white">
            {t('special_title')}
          </h2>
          <p className="text-xs sm:text-sm text-red-100 max-w-xl mx-auto leading-relaxed">
            {t('special_desc')}
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onOpenContact()}
              className="bg-white hover:bg-red-50 text-[#DC2626] text-xs font-bold uppercase tracking-widest px-8 py-3.5 transition-colors shadow-lg rounded-xl"
            >
              {t('special_call_btn')} {companyInfo.hotline}
            </button>
            <Link
              to="/contact"
              className="border-2 border-white text-white hover:bg-white/10 text-xs font-bold uppercase tracking-widest px-8 py-3.5 transition-colors rounded-xl"
            >
              {t('special_quote_btn')}
            </Link>
          </div>
        </div>
      </section>

      {/* 6. 4 FEATURES BAR */}
      <section className="py-16 bg-white border-b border-red-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center sm:text-left">

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-5 rounded-2xl bg-[#FFF5F5] border border-red-100">
              <div className="w-12 h-12 rounded-xl bg-[#DC2626] text-white flex items-center justify-center shrink-0 shadow-sm">
                <Truck className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-slate-900 uppercase">{t('feat1_title')}</h4>
                <p className="text-xs text-slate-600">{t('feat1_desc')}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-5 rounded-2xl bg-blue-50/50 border border-blue-100">
              <div className="w-12 h-12 rounded-xl bg-[#16387C] text-white flex items-center justify-center shrink-0 shadow-sm">
                <Award className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-slate-900 uppercase">{t('feat2_title')}</h4>
                <p className="text-xs text-slate-600">{t('feat2_desc')}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-5 rounded-2xl bg-[#FFF5F5] border border-red-100">
              <div className="w-12 h-12 rounded-xl bg-[#DC2626] text-white flex items-center justify-center shrink-0 shadow-sm">
                <Percent className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-slate-900 uppercase">{t('feat3_title')}</h4>
                <p className="text-xs text-slate-600">{t('feat3_desc')}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-5 rounded-2xl bg-blue-50/50 border border-blue-100">
              <div className="w-12 h-12 rounded-xl bg-[#16387C] text-white flex items-center justify-center shrink-0 shadow-sm">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-slate-900 uppercase">{t('feat4_title')}</h4>
                <p className="text-xs text-slate-600">{t('feat4_desc')}</p>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
