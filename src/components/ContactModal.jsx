import React, { useState } from 'react';
import { 
  Phone, Copy, Check, MessageSquare, ShieldCheck, 
  Clock, MapPin, X, ArrowRight, UserCheck, ShoppingBag, ExternalLink, Sparkles 
} from 'lucide-react';
import { companyInfo } from '../data/company';
import { useLanguage } from '../context/LanguageContext';

export default function ContactModal({ isOpen, onClose, selectedProduct }) {
  const { t, language } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    note: ''
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(companyInfo.hotline.replace(/\./g, ''));
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const isEn = language === 'en';
  const productTitle = selectedProduct ? selectedProduct.title : "Chanteclair";

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs transition-opacity duration-300"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden transition-all duration-300 max-h-[92vh] flex flex-col scale-100 animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Ribbon */}
        <div className="bg-gradient-to-r from-[#D31027] via-[#BA0C2F] to-[#0A3B8B] text-white p-5 sm:p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white p-1.5 rounded-full hover:bg-white/10 transition-colors"
            aria-label="Đóng popup"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-xs text-[11px] font-bold tracking-wider uppercase text-yellow-200 mb-2">
            <Sparkles className="w-3 h-3 text-yellow-300" />
            <span>{t('modal_badge')}</span>
          </div>

          <h3 className="text-lg sm:text-xl font-extrabold text-white leading-snug">
            {isEn ? `Order authentic ${productTitle}` : `Đặt mua sản phẩm ${productTitle} chính hãng`}
          </h3>
          <p className="text-xs text-red-100 mt-1">
            {t('modal_desc')}
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          {/* Selected Product summary card if any */}
          {selectedProduct && (
            <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
              <div className="w-14 h-14 bg-white rounded-xl p-1 shrink-0 border border-slate-200/60 flex items-center justify-center">
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.title}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#0A3B8B] block">
                  {selectedProduct.categoryName}
                </span>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                  {selectedProduct.title}
                </h4>
                <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5">
                  <span className="font-semibold text-emerald-700">{selectedProduct.volume || selectedProduct.capacity}</span>
                  <span>•</span>
                  <span>{selectedProduct.scent}</span>
                </div>
              </div>
            </div>
          )}

          {/* Hotline Quick Call Box */}
          <div className="bg-gradient-to-br from-red-50 to-orange-50/40 rounded-2xl p-4 border border-red-200/80 text-center space-y-2">
            <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
              {isEn ? 'Direct Hotline & Fast Ordering (Click to call):' : 'Hotline tư vấn & đặt hàng nhanh (Bấm để gọi ngay):'}
            </span>
            <div className="flex items-center justify-center gap-2">
              <a
                href={`tel:${companyInfo.hotline.replace(/\./g, '')}`}
                className="text-2xl sm:text-3xl font-black text-[#D31027] hover:text-[#BA0C2F] transition-colors tracking-wide flex items-center gap-2"
              >
                <Phone className="w-5 h-5 fill-current animate-bounce text-[#D31027]" />
                <span>{companyInfo.hotline}</span>
              </a>
              <button
                onClick={handleCopyPhone}
                className="p-2 rounded-xl bg-white border border-red-200 hover:bg-red-50 text-slate-600 hover:text-[#D31027] transition-colors"
                title={t('modal_copy_success')}
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-[11px] text-slate-500">
              {isEn ? `24/7 Support • Secondary Hotline: ${companyInfo.hotlineSecondary}` : `Hỗ trợ 24/7 • Hotline dự phòng: ${companyInfo.hotlineSecondary}`}
            </p>
          </div>

          {/* 3 MANDATORY BUTTONS ACCORDING TO SPEC */}
          <div className="space-y-2.5">
            {/* NÚT 1: "Gọi điện đặt hàng ngay" */}
            <a
              href={`tel:${companyInfo.hotline.replace(/\./g, '')}`}
              className="w-full flex items-center justify-center gap-2.5 bg-[#D31027] hover:bg-[#BA0C2F] text-white py-3 px-4 rounded-xl font-bold text-sm shadow-md shadow-red-500/20 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              <Phone className="w-4 h-4 fill-white" />
              <span>{isEn ? `Call Now: ${companyInfo.hotline}` : `Gọi điện đặt hàng ngay (${companyInfo.hotline})`}</span>
            </a>

            {/* NÚT 2: "Nhắn tin qua Zalo nhận ưu đãi" */}
            <a
              href={companyInfo.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2.5 bg-[#0068FF] hover:bg-[#0052cc] text-white py-3 px-4 rounded-xl font-bold text-sm shadow-md shadow-blue-500/20 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>{isEn ? 'Chat via Zalo for Support & Offers' : 'Nhắn tin qua Zalo nhận ưu đãi'}</span>
            </a>

            {/* NÚT 3: "Mua lẻ trên Shopee Mall / TikTok Shop" */}
            <div className="grid grid-cols-2 gap-2">
              <a
                href={companyInfo.shopeeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 bg-[#EE4D2D] hover:bg-[#d43f20] text-white py-2.5 px-3 rounded-xl font-bold text-xs shadow-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Shopee Mall</span>
                <ExternalLink className="w-3 h-3 opacity-80" />
              </a>

              <a
                href={companyInfo.tiktokShopUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 bg-black hover:bg-slate-800 text-white py-2.5 px-3 rounded-xl font-bold text-xs shadow-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                <span className="font-extrabold text-[11px]">TikTok</span>
                <span>Shop</span>
                <ExternalLink className="w-3 h-3 opacity-80" />
              </a>
            </div>
            <p className="text-[10px] text-center text-slate-400">
              {isEn ? '*Official Shopee Mall & TikTok Shop with shipping vouchers' : '*Gian hàng Shopee Mall và TikTok Shop chính hãng với đầy đủ mã giảm giá vận chuyển'}
            </p>
          </div>

          {/* Quick Order / Callback Form */}
          <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50/60 space-y-3">
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <UserCheck className="w-4 h-4 text-[#0A3B8B]" />
              {t('modal_form_title')}
            </h4>

            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center space-y-1 text-emerald-800 animate-fadeIn">
                <Check className="w-7 h-7 text-emerald-600 mx-auto" />
                <p className="text-sm font-bold">{t('modal_form_success')}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    placeholder={t('modal_form_name')}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-white border border-slate-200 focus:outline-none focus:border-[#D31027] focus:ring-1 focus:ring-[#D31027]"
                  />
                  <input
                    type="tel"
                    required
                    placeholder={t('modal_form_phone')}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-white border border-slate-200 focus:outline-none focus:border-[#D31027] focus:ring-1 focus:ring-[#D31027]"
                  />
                </div>
                <input
                  type="text"
                  placeholder={t('modal_form_note')}
                  value={formData.note}
                  onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-white border border-slate-200 focus:outline-none focus:border-[#D31027] focus:ring-1 focus:ring-[#D31027]"
                />
                <button
                  type="submit"
                  className="w-full bg-[#0A3B8B] hover:bg-[#002D72] text-white text-xs font-bold py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <span>{t('modal_form_submit')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

          {/* Trust Guarantees */}
          <div className="grid grid-cols-3 gap-2 pt-1 text-center text-[10px] text-slate-500">
            <div className="p-2 rounded-xl bg-white border border-slate-100">
              <ShieldCheck className="w-4 h-4 text-emerald-600 mx-auto mb-1" />
              <span className="font-semibold block text-slate-700">{isEn ? '100% Italy' : '100% Từ Ý'}</span>
              <span>{isEn ? 'Made in Italy' : 'Sản xuất tại Ý'}</span>
            </div>
            <div className="p-2 rounded-xl bg-white border border-slate-100">
              <Clock className="w-4 h-4 text-blue-600 mx-auto mb-1" />
              <span className="font-semibold block text-slate-700">{isEn ? 'Fast Delivery' : 'Giao Hỏa Tốc'}</span>
              <span>{isEn ? 'Secure Packing' : 'Đóng gói chuẩn'}</span>
            </div>
            <div className="p-2 rounded-xl bg-white border border-slate-100">
              <MapPin className="w-4 h-4 text-red-600 mx-auto mb-1" />
              <span className="font-semibold block text-slate-700">{isEn ? 'Inspect First' : 'Kiểm Hàng'}</span>
              <span>{isEn ? 'Pay on Delivery' : 'Trước khi trả tiền'}</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
