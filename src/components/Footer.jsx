import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import { companyInfo } from '../data/company';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t, language } = useLanguage();
  const isEn = language === 'en';

  return (
    <footer className="bg-[#102950] text-slate-300 pt-16 pb-12 border-t-4 border-[#DC2626]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-7 pb-10 border-b border-white/20">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-xl p-1 flex items-center justify-center shadow-md">
                <img loading="lazy" src="./images/logo.webp" alt="Chanteclair Logo" className="max-h-full max-w-full object-contain" />
              </div>
              <div>
                <span className="text-xl font-black text-white tracking-wide uppercase">
                  CHANTECLAIR
                </span>
                <span className="block text-[10px] text-[#FEF08A] font-bold tracking-widest uppercase">
                  {t('brand_sub')}
                </span>
              </div>
            </Link>

            <p className="text-xs text-red-100/70 leading-relaxed">
              {t('footer_desc')}
            </p>

            <div className="pt-2 text-xs space-y-1.5 text-blue-100">
              <p>{t('footer_check1')}</p>
              <p>{t('footer_check2')}</p>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest border-l-2 border-[#DC2626] pl-2">
              {t('footer_quicklinks')}
            </h4>
            <ul className="space-y-2 text-xs text-red-100/70">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  {t('nav_home')}
                </Link>
              </li>
              <li>
                <Link to="/store" className="hover:text-white transition-colors">
                  {t('nav_store')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  {t('nav_about')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  {t('nav_contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Categories */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest border-l-2 border-[#DC2626] pl-2">
              {t('footer_categories')}
            </h4>
            <ul className="space-y-2 text-xs text-red-100/70">
              <li>
                <Link to="/store?category=degreaser" className="hover:text-white transition-colors">
                  {t('promo1_title')}
                </Link>
              </li>
              <li>
                <Link to="/store?category=bathroom" className="hover:text-white transition-colors">
                  {t('promo3_title')}
                </Link>
              </li>
              <li>
                <Link to="/store?category=laundry" className="hover:text-white transition-colors">
                  {t('promo2_title')}
                </Link>
              </li>
              <li>
                <Link to="/store?category=dish" className="hover:text-white transition-colors">
                  {isEn ? 'Dishwashing liquids' : 'Nước rửa chén'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Hotline */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest border-l-2 border-[#DC2626] pl-2">
              {t('footer_hotline_title')}
            </h4>
            
            <div className="bg-white/5 p-4 rounded-2xl border border-white/10 space-y-2 text-xs">
              <div>
                <span className="text-blue-100 block text-[11px]">{t('footer_hotline_main')}</span>
                <a
                  href={`tel:${companyInfo.hotline.replace(/[\s.]/g, '')}`}
                  className="text-xl font-black text-[#FEF08A] hover:underline"
                >
                  {companyInfo.hotline}
                </a>
              </div>
              <div>
                <span className="text-blue-100 block text-[11px]">{t('footer_zalo')}</span>
                <a 
                  href={`https://zalo.me/${companyInfo.zalo}`} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-sky-300 hover:underline font-semibold"
                >
                  {companyInfo.zalo}
                </a>
              </div>
              <div>
                <span className="text-blue-100 block text-[11px]">{t('footer_email')}</span>
                <a className="text-white hover:underline" href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a>
              </div>
              <div className="pt-2 border-t border-white/10">
                <span className="text-blue-100 block text-[11px] mb-1.5">
                  {isEn ? 'Official Online Stores:' : 'Gian Hàng Chính Hãng:'}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={companyInfo.shopeeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center bg-[#EE4D2D] hover:bg-[#d43f20] text-white font-bold py-2 px-2 rounded-lg text-[11px] transition-colors uppercase tracking-wide"
                  >
                    Shopee Mall
                  </a>
                  <a
                    href={companyInfo.tiktokShopUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center bg-black hover:bg-slate-800 text-white font-bold py-2 px-2 rounded-lg text-[11px] border border-white/20 transition-colors uppercase tracking-wide"
                  >
                    TikTok Shop
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

        <address className="pt-6 text-sm not-italic leading-relaxed">
          <div className="font-bold text-white">{companyInfo.legalName}</div>
          <div>{isEn ? 'Tax ID' : 'Mã số thuế'} {companyInfo.taxId}</div>
          {isEn ? companyInfo.addressEn : companyInfo.address}
        </address>
        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-red-200/60">
          <p>{t('footer_copyright')}</p>
          <p>
            {isEn ? 'Website developed by ' : 'Website được phát triển bởi '}
            <a
              href="https://onecx.vn"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-100 hover:text-white hover:underline font-medium transition-colors"
            >
              onecx.vn
            </a>
          </p>
        </div>

      </div>
    </footer>
  );
}
