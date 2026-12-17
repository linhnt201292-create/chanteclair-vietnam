import { ShopLinks } from '../components/Shopping';
import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { 
  ChevronRight, CheckCircle2
} from 'lucide-react';
import { products, getLocalizedProduct } from '../data/products';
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
          <div className="lg:col-span-6 lg:self-center space-y-4 sm:space-y-5">
            <h1 className="text-2xl sm:text-3xl font-black text-[#16387C] leading-tight">
              {product.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {product.shortDesc}
            </p>
            <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 border-y border-slate-200 py-4 text-sm text-slate-600">
              <dt>{isEn ? 'Size' : 'Quy cách'}</dt>
              <dd className="font-semibold text-slate-900">{product.volume}</dd>
              <dt>{isEn ? 'Origin' : 'Xuất xứ'}</dt>
              <dd className="font-semibold text-slate-900">{product.origin}</dd>
            </dl>
            <div className="space-y-2">
              <button className="w-full bg-red-600 hover:bg-red-700 rounded-xl text-white py-3 font-bold" onClick={() => onOpenContact(product)}>
                {isEn ? 'Order & get advice' : 'Đặt hàng & tư vấn'}
              </button>
              <ShopLinks product={product} compact />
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
            <h3 className="text-xl font-bold text-slate-900 mb-6 pb-2 border-b border-red-100">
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
