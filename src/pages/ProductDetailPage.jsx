import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { 
  ChevronRight, Star, Phone, MessageSquare, CheckCircle2, ShoppingBag, ExternalLink
} from 'lucide-react';
import { products, getLocalizedProduct } from '../data/products';
import { companyInfo } from '../data/company';
import { useLanguage } from '../context/LanguageContext';

export default function ProductDetailPage({ onOpenContact }) {
  const { id } = useParams();
  const { language, t } = useLanguage();
  const isEn = language === 'en';

  const rawProduct = products.find(p => p.id === id);
  const product = getLocalizedProduct(rawProduct, language);
  const [activeTab, setActiveTab] = useState('desc');

  React.useEffect(() => setActiveTab('desc'), [id]);
  if (!rawProduct) return <Navigate to="/store" replace />;
  const sameLine = products
    .filter(p => p.id !== rawProduct.id && p.category === rawProduct.category);
  const relatedProducts = (sameLine.length ? sameLine : products.filter(p => p.isFeatured && p.id !== id))
    .slice(0, 4)
    .map(p => getLocalizedProduct(p, language));

  return (
    <div className="detail-view bg-white min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-8">
          <Link to="/" className="hover:text-[#DC2626]">{t('store_breadcrumb_home')}</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/store" className="hover:text-[#DC2626]">{t('store_breadcrumb_all')}</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-900 font-semibold line-clamp-1">{product.title}</span>
        </div>

        {/* Product Main Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-8">
          
          {/* Left: Product Image Box */}
          <div className="lg:col-span-6 bg-[#FFF5F5]/50 border-2 border-red-100 rounded-3xl p-6 sm:p-8 flex flex-col min-h-[480px]">
            {product.badge && (
              <div className="mb-4 flex justify-start">
                <span className="inline-block bg-[#DC2626] text-white text-xs font-black uppercase px-3 py-1 rounded-full shadow-xs">
                  {product.badge}
                </span>
              </div>
            )}
            <div className="flex-1 flex items-center justify-center">
              <img
                src={product.image}
                alt={product.title}
                className="max-h-[390px] max-w-full object-contain filter drop-shadow-xl hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>

          {/* Right: Product Details & Contact Action */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <span className="text-xs uppercase font-extrabold tracking-widest text-[#16387C] block mb-1">
                {product.categoryName}
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                {product.title}
              </h1>
              {product.italianName && (
                <p className="text-xs italic text-slate-400 mt-1">
                  {isEn ? 'Original Italian Name:' : 'Tên gốc Ý:'} {product.italianName}
                </p>
              )}
            </div>

            {/* Stars & Reviews */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
                ))}
              </div>
              <span className="text-xs text-slate-500 font-medium">
                {isEn 
                  ? '5.0 (Rated by European & Vietnamese customers)' 
                  : '5.0 (Đánh giá chuẩn từ khách hàng Châu Âu & Việt Nam)'}
              </span>
            </div>

            {/* Tagline */}
            {product.tagline && (
              <div className="p-3 bg-red-50 border-l-4 border-[#DC2626] text-xs font-bold text-[#DC2626] rounded-r-lg">
                {product.tagline}
              </div>
            )}

            {/* Short Desc */}
            <p className="text-sm text-slate-600 leading-relaxed">
              {product.shortDesc}
            </p>

            {/* Specs quick view */}
            <div className="border-t border-b border-red-100 py-3 space-y-2 text-xs">
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-500">{isEn ? 'Fragrance:' : 'Mùi hương:'}</span>
                <span className="font-bold text-slate-900 text-right">{product.scent}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-500">{isEn ? 'Volume / Size:' : 'Quy cách:'}</span>
                <span className="font-bold text-slate-900 text-right">{product.volume}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-500">{isEn ? 'Origin:' : 'Xuất xứ:'}</span>
                <span className="font-bold text-[#16387C] text-right">{product.origin}</span>
              </div>
            </div>

            {/* Prominent Hotline Order Action Box (Classic Layout + Shopee Mall & TikTok Shop) */}
            <div className="bg-[#FFF5F5] border-2 border-red-200 rounded-2xl p-5 space-y-3">
              <span className="text-xs uppercase font-extrabold text-[#DC2626] block tracking-wider">
                {isEn ? 'Order & Wholesale / Retail Inquiries:' : 'Đặt mua & Tư vấn báo giá sỉ/lẻ:'}
              </span>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => onOpenContact(product)}
                  className="flex-1 bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold uppercase tracking-widest py-3.5 px-4 flex items-center justify-center gap-2 shadow-md shadow-red-500/25 transition-colors rounded-xl"
                >
                  <Phone className="w-4 h-4 fill-white" />
                  <span>{isEn ? `ORDER NOW (${companyInfo.hotline})` : `LIÊN HỆ ĐẶT HÀNG (${companyInfo.hotline})`}</span>
                </button>

                <a
                  href={companyInfo.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#0068FF] hover:bg-[#0052cc] text-white text-xs font-bold uppercase tracking-widest py-3.5 px-6 flex items-center justify-center gap-2 transition-colors rounded-xl shadow-md"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{isEn ? 'ZALO SUPPORT' : 'TƯ VẤN ZALO'}</span>
                </a>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={product?.shopeeUrl || companyInfo.shopeeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 bg-[#EE4D2D] hover:bg-[#d43f20] text-white text-xs font-bold uppercase tracking-wider py-3 px-3 rounded-xl shadow-sm transition-colors"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Shopee Mall</span>
                  <ExternalLink className="w-3 h-3 opacity-80" />
                </a>
                <a
                  href={product?.tiktokShopUrl || companyInfo.tiktokShopUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 bg-[#111827] hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider py-3 px-3 rounded-xl shadow-sm transition-colors"
                >
                  <span>TikTok Shop</span>
                  <ExternalLink className="w-3 h-3 opacity-80" />
                </a>
              </div>

              <p className="text-[11px] text-slate-500 text-center sm:text-left">
                {isEn 
                  ? '✓ 100% Authentic Guaranteed • Fast Nationwide Delivery' 
                  : '✓ Cam kết 100% hàng chính hãng • Giao hàng tận nơi toàn quốc'}
              </p>
            </div>
          </div>
        </div>

        {/* Detailed Tabs */}
        <div className="border border-red-100 rounded-2xl overflow-hidden mb-16 shadow-xs">
          <div className="detail-tabs flex border-b border-red-100 bg-[#FFF5F5]/60">
            <button
              onClick={() => setActiveTab('desc')}
              className={`px-6 py-3.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                activeTab === 'desc'
                  ? 'bg-white border-t-2 border-t-[#DC2626] text-[#DC2626]'
                  : 'text-slate-600 hover:text-[#DC2626]'
              }`}
            >
              {isEn ? 'Product Highlights' : 'Mô Tả Chi Tiết'}
            </button>
            <button
              onClick={() => setActiveTab('surfaces')}
              className={`px-6 py-3.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                activeTab === 'surfaces'
                  ? 'bg-white border-t-2 border-t-[#DC2626] text-[#DC2626]'
                  : 'text-slate-600 hover:text-[#DC2626]'
              }`}
            >
              {isEn ? 'Suitable Surfaces' : 'Bề Mặt Phù Hợp'}
            </button>
            <button
              onClick={() => setActiveTab('usage')}
              className={`px-6 py-3.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                activeTab === 'usage'
                  ? 'bg-white border-t-2 border-t-[#DC2626] text-[#DC2626]'
                  : 'text-slate-600 hover:text-[#DC2626]'
              }`}
            >
              {isEn ? 'How To Use' : 'Hướng Dẫn Sử Dụng'}
            </button>
          </div>

          <div className="p-8 text-sm text-slate-700 leading-relaxed bg-white">
            {activeTab === 'desc' && (
              <div className="space-y-4">
                <h4 className="font-bold text-slate-900 text-base">
                  {isEn ? `Key features of ${product.title}:` : `Đặc điểm nổi bật của ${product.title}:`}
                </h4>
                <ul className="space-y-2">
                  {product.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'surfaces' && (
              <div className="space-y-4">
                <h4 className="font-bold text-slate-900 text-base">
                  {isEn ? 'Recommended surfaces & applications:' : 'Các bề mặt và vết bẩn khuyên dùng:'}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {product.surfaces.map((s, idx) => (
                    <span key={idx} className="bg-red-50 text-[#DC2626] px-3 py-1 text-xs font-bold rounded-lg border border-red-100">
                      ✓ {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'usage' && (
              <div className="space-y-4">
                <h4 className="font-bold text-slate-900 text-base">
                  {isEn ? 'Usage instructions for optimal results:' : 'Cách sử dụng đạt hiệu quả cao nhất:'}
                </h4>
                <p className="bg-amber-50 p-4 border border-amber-200 text-slate-800 rounded-xl">
                  {product.instructions}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Related Products Carousel */}
        {relatedProducts.length > 0 && (
          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-6 pb-2 border-b border-red-100 uppercase">
              {isEn ? 'Related Products' : (sameLine.length ? 'Sản phẩm cùng dòng' : 'Có thể bạn quan tâm')}
            </h3>
            <div className="product-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <div key={p.id} className="border border-red-100 rounded-2xl p-4 bg-white flex flex-col justify-between hover:shadow-lg transition-shadow">
                  <div>
                    <Link to={`/product/${p.id}`} className="block h-48 bg-[#FFF5F5]/40 rounded-xl p-2 mb-3">
                      <img loading="lazy" src={p.image} alt={p.title} className="max-h-full max-w-full mx-auto object-contain" />
                    </Link>
                    <Link to={`/product/${p.id}`}>
                      <h4 className="text-xs font-bold text-slate-900 hover:text-[#DC2626] line-clamp-2">
                        {p.title}
                      </h4>
                    </Link>
                  </div>
                  <button
                    onClick={() => onOpenContact(p)}
                    className="mt-3 w-full bg-[#DC2626] hover:bg-[#B91C1C] text-white text-[11px] font-bold uppercase py-2 rounded-lg transition-colors"
                  >
                    {t('product_contact_btn')}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
