import { Sheet, Inquiry } from '../components/Shopping';
import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin, Leaf, Trophy, ArrowRight, Star, Phone, Truck, Award, Percent,
  ShieldCheck, CheckCircle2, Sparkles, Flame, Droplets, Check
} from 'lucide-react';
import { products, getLocalizedProduct } from '../data/products';
import ItalianEssenceSection from '../components/ItalianEssenceSection';
import IdentityCardSection from '../components/IdentityCardSection';
import { useLanguage } from '../context/LanguageContext';

const featuredNames = {
  'marsiglia-spray': { vi: 'Xịt tẩy dầu mỡ Marseille', en: 'Marseille degreaser' },
  'limone-spray': { vi: 'Xịt tẩy dầu mỡ hương Chanh', en: 'Lemon degreaser' },
  'muschio-bianco-laundry': { vi: 'Nước giặt Xạ Hương Trắng', en: 'White musk laundry detergent' },
  'lingerie-laundry': { vi: 'Nước giặt chuyên dụng đồ lót', en: 'Lingerie & delicates laundry soap' },
  'colli-polsini': { vi: 'Xịt tẩy cổ và tay áo Extra Power', en: 'Extra Power collar & cuff spray' },
  'piatti-arancia': { vi: 'Nước rửa chén Cam & Quýt', en: 'Orange & mandarin dish soap' },
  'bagno-spray': { vi: 'Xịt vệ sinh phòng tắm', en: 'Bathroom spray' },
  'wc-disincrostante': { vi: 'Xịt bọt tẩy cặn WC 360°', en: 'WC active foam descaler 360°' },
};

export default function HomePage({ onOpenContact }) {
  const { t, language } = useLanguage();
  const [dealer, setDealer] = React.useState(false);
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
      capacity: t('hero_prod_1_cap'),
      scent: t('hero_prod_1_scent'),
      image: './images/marsiglia-spray.webp',
    },
    {
      id: 'limone-spray',
      name: t('hero_prod_2_name'),
      shortName: language === 'en' ? 'Lemon' : 'Hương Chanh',
      capacity: t('hero_prod_2_cap'),
      scent: t('hero_prod_2_scent'),
      image: './images/limone-spray.webp',
    },
    {
      id: 'bagno-spray',
      name: t('hero_prod_3_name'),
      shortName: language === 'en' ? 'Bathroom' : 'Phòng Tắm',
      capacity: t('hero_prod_3_cap'),
      scent: t('hero_prod_3_scent'),
      image: './images/bagno-spray.webp',
    },
    {
      id: 'muschio-bianco-laundry',
      name: t('hero_prod_4_name'),
      shortName: language === 'en' ? 'Laundry' : 'Xà Phòng Giặt',
      capacity: t('hero_prod_4_cap'),
      scent: t('hero_prod_4_scent'),
      image: './images/muschio-bianco-laundry.webp',
    }
  ];

  const heroKey = `hero_prod_${selectedHeroIndex + 1}`;
  const currentHero = heroProducts[selectedHeroIndex];

  return (
    <div className="bg-white">

      <section className="showcase">
        <div className="showcase-inner">
          <div className="showcase-copy">
            <div className="origin-label">{t('hero_badge')}</div>
            <h1>{t(`${heroKey}_title`)} <span><em>{t(`${heroKey}_accent`)}</em> {t(`${heroKey}_end`)}</span></h1>
            <p>{t(`${heroKey}_desc`)}</p>
            <div className="showcase-actions">
              <Link to="/store">{t('hero_cta_store')} <ArrowRight size={18} /></Link>
              <Link to="/about">{t('hero_cta_about')}</Link>
            </div>
          </div>
          <div className="showcase-gallery">
            <Link className="bottle" to={`/product/${currentHero.id}`}>
              <span className="soap-bubbles" aria-hidden="true">
                {Array.from({ length: 8 }, (_, i) => <span key={i} />)}
              </span>
              <span className="bottle-tag">{t(`${heroKey}_badge`)}</span>
              <img key={currentHero.id} src={currentHero.image} alt={currentHero.name} />
            </Link>
            <div className="variants">
              {heroProducts.map((item, index) => (
                <button key={item.id} aria-pressed={index === selectedHeroIndex}
                  title={item.shortName} onClick={() => setSelectedHeroIndex(index)}>
                  <img src={item.image} alt={item.shortName} />
                </button>
              ))}
            </div>
            <Link aria-live="polite" className="bottle-caption" to={`/product/${currentHero.id}`}>
              <strong>{currentHero.name} <ArrowRight size={16} /></strong>
              <span>{currentHero.capacity} · {currentHero.scent}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. TRUST BADGES STRIP: Nền trắng, Đỏ chủ đạo xen kẽ Xanh điểm nhấn */}
      <section className="brand-highlights">
        <ul>
          {[MapPin, Leaf, Award, ShieldCheck, Trophy].map((Icon, i) => (
            <li key={i}>
              <Icon size={27} strokeWidth={1.8} aria-hidden="true" />
              <strong>{t(`trust_${i + 1}_title`)}</strong>
              <span>{t(`trust_${i + 1}_sub`)}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 2.5 THE ESSENCE OF ITALIAN CLEANING (Gia đình dọn dẹp) */}
      <ItalianEssenceSection onOpenContact={onOpenContact} />

      {/* 3. 3 PROMOTION CATEGORY CARDS */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">

          {/* Promo Card 1: Đỏ Chanteclair chủ đạo */}
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#DC2626] via-[#B91C1C] to-[#991B1B] text-white p-7 sm:p-8 min-h-[380px] flex flex-col justify-between shadow-xl group">
            <div className="flex items-start justify-between gap-3 mb-4">
              <span className="text-[11px] uppercase font-extrabold tracking-wider text-[#FEF08A] bg-black/25 px-2.5 py-1 rounded-md inline-block shrink-0">
                {t('promo_bestseller')}
              </span>
              <div className="shrink-0 group-hover:scale-105 transition-transform duration-500">
                <img loading="lazy" src="./images/marsiglia-spray.webp" alt={t('promo1_title')} className="h-44 sm:h-48 w-auto object-contain filter drop-shadow-2xl" />
              </div>
            </div>
            <div className="relative z-10 space-y-2.5 mt-auto">
              <h3 className="text-xl sm:text-2xl font-black uppercase leading-tight text-white">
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

          {/* Promo Card 2: Emerald Botanical cao cấp làm nổi bật chai trắng & nhãn xanh */}
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#065F46] via-[#047857] to-[#0D9488] text-white p-7 sm:p-8 min-h-[380px] flex flex-col justify-between shadow-xl group">
            <div className="absolute top-10 right-8 w-40 h-40 bg-white/15 blur-2xl rounded-full pointer-events-none" />
            <div className="flex items-start justify-between gap-3 mb-4 relative z-10">
              <span className="text-[11px] uppercase font-extrabold tracking-wider text-[#FEF08A] bg-black/25 px-2.5 py-1 rounded-md inline-block shrink-0">
                {t('promo_white_musk')}
              </span>
              <div className="shrink-0 group-hover:scale-105 transition-transform duration-500">
                <img loading="lazy" src="./images/muschio-bianco-laundry.webp" alt={t('promo2_title')} className="h-44 sm:h-48 w-auto object-contain filter drop-shadow-[0_18px_28px_rgba(0,0,0,0.32)]" />
              </div>
            </div>
            <div className="relative z-10 space-y-2.5 mt-auto">
              <h3 className="text-xl sm:text-2xl font-black uppercase leading-tight text-white">
                {t('promo2_title')}
              </h3>
              <p className="text-xs text-emerald-50/90">
                {t('promo2_desc')}
              </p>
              <div className="pt-2">
                <Link
                  to="/store?category=laundry"
                  className="inline-block bg-white hover:bg-emerald-50 text-[#065F46] px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors shadow-md rounded-xl"
                >
                  {t('promo_btn')}
                </Link>
              </div>
            </div>
          </div>

          {/* Promo Card 3: XANH HOÀNG GIA (Royal Blue) điểm nhấn cho phòng tắm sáng bóng */}
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#16387C] via-[#1E40AF] to-[#2563EB] text-white p-7 sm:p-8 min-h-[380px] flex flex-col justify-between shadow-xl group">
            <div className="flex items-start justify-between gap-3 mb-4">
              <span className="text-[11px] uppercase font-extrabold tracking-wider text-[#FEF08A] bg-black/25 px-2.5 py-1 rounded-md inline-block shrink-0">
                {t('promo_shine')}
              </span>
              <div className="shrink-0 group-hover:scale-105 transition-transform duration-500">
                <img loading="lazy" src="./images/bagno-spray.webp" alt={t('promo3_title')} className="h-44 sm:h-48 w-auto object-contain filter drop-shadow-2xl" />
              </div>
            </div>
            <div className="relative z-10 space-y-2.5 mt-auto">
              <h3 className="text-xl sm:text-2xl font-black uppercase leading-tight text-white">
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
      <IdentityCardSection compact />

      {/* 4. FEATURED PRODUCTS: Nền sáng, nhãn Xanh hải quân, nút ĐỎ rực rỡ */}
      <section className="py-16 bg-[#FFFBFB] border-t border-b border-red-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight uppercase">
              {t('featured_title')}
            </h2>
            <div className="w-16 h-1 bg-[#DC2626] mx-auto my-3 rounded-full" />
            <p className="text-xs sm:text-sm text-slate-500">
              {t('featured_sub')}
            </p>
          </div>

          <div className="product-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {featuredProducts.map((p) => (
              <div
                key={p.id}
                className="catalog-card group"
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
                      <img loading="lazy"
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
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#DC2626] transition-colors leading-snug">
                      {featuredNames[p.id]?.[language] || p.title}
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-5">
          <span className="inline-block bg-black/25 text-[#FEF08A] text-xs font-extrabold uppercase tracking-widest px-3.5 py-1 rounded-full mb-1">
            {t('special_badge')}
          </span>
          <h2 className="text-2xl sm:text-4xl font-black max-w-2xl mx-auto leading-tight text-white uppercase">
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
              {t('special_call_btn')}
            </button>
            <button
              onClick={() => setDealer(true)}
              className="border-2 border-white text-white hover:bg-white/10 text-xs font-bold uppercase tracking-widest px-8 py-3.5 transition-colors rounded-xl"
            >
              {t('special_quote_btn')}
            </button>
            {dealer && <Sheet title={t('special_quote_btn')} close={() => setDealer(false)}>
              <Inquiry wholesale />
            </Sheet>}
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
