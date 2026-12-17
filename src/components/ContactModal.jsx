import React, { useState, useEffect } from 'react';
import {
  Phone, Copy, Check, MessageSquare, ShieldCheck,
  Clock, MapPin, X, ArrowRight, UserCheck, ShoppingBag, ExternalLink, Sparkles
} from 'lucide-react';
import { connected, useLead } from '../components/useLead';
import { companyInfo } from '../data/company';
import { useLanguage } from '../context/LanguageContext';

export default function ContactModal({ isOpen, onClose, selectedProduct }) {
  const { t, language } = useLanguage();
  const isEn = language === 'en';
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    note: ''
  });

  const { submitted, sending, error, handleSubmit } = useLead(
    { ...formData, subject: selectedProduct ? 'Retail' : 'Other' },
    isEn,
    selectedProduct
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(companyInfo.hotline.replace(/\D/g, ''));
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const productTitle = selectedProduct ? selectedProduct.title : 'Chanteclair';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs transition-opacity duration-300"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? 'Order & Consultation' : 'Đặt hàng & tư vấn'}
    >
      <div
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden transition-all duration-300 max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Ribbon */}
        <div className="bg-gradient-to-r from-[#D31027] via-[#BA0C2F] to-[#0A3B8B] text-white p-5 sm:p-6 relative shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white p-1.5 rounded-full hover:bg-white/10 transition-colors"
            aria-label={t('modal_close')}
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-bold tracking-wider uppercase text-yellow-200 mb-2">
            <Sparkles className="w-3 h-3 text-yellow-300" />
            <span>{t('modal_badge')}</span>
          </div>

          <h3 className="text-lg sm:text-xl font-extrabold text-white leading-snug pr-8">
            {isEn ? `Order authentic ${productTitle}` : `Đặt mua sản phẩm ${productTitle} chính hãng`}
          </h3>
          <p className="text-xs text-red-100 mt-1">
            {t('modal_desc')}
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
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
                {selectedProduct.categoryName && (
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#0A3B8B] block">
                    {selectedProduct.categoryName}
                  </span>
                )}
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                  {selectedProduct.title}
                </h4>
                <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5 truncate">
                  <span className="font-semibold text-emerald-700">{selectedProduct.volume || selectedProduct.capacity}</span>
                  {selectedProduct.scent && (
                    <>
                      <span>•</span>
                      <span className="truncate">{selectedProduct.scent}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Hotline Quick Call Box (Single Hotline 0767 278 788, no secondary hotline) */}
          <div className="bg-gradient-to-br from-red-50 to-orange-50/40 rounded-2xl p-4 border border-red-200/80 text-center space-y-2">
            <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
              {isEn ? 'Direct Hotline & Fast Ordering (Click to call):' : 'Hotline tư vấn & đặt hàng nhanh (Bấm để gọi ngay):'}
            </span>
            <div className="flex items-center justify-center gap-2">
              <a
                href={`tel:${companyInfo.hotline.replace(/\D/g, '')}`}
                className="text-2xl sm:text-3xl font-black text-[#D31027] hover:text-[#BA0C2F] transition-colors tracking-wide flex items-center gap-2"
              >
                <Phone className="w-5 h-5 fill-current text-[#D31027]" />
                <span>{companyInfo.hotline}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyPhone}
                className="p-2 rounded-xl bg-white border border-red-200 hover:bg-red-50 text-slate-600 hover:text-[#D31027] transition-colors"
                title={t('modal_copy_success')}
                aria-label={t('modal_copy_success')}
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-[11px] text-slate-500">
              {isEn ? '24/7 Support • Direct Delivery Nationwide' : 'Hỗ trợ 24/7 • Tư vấn & giao hàng toàn quốc'}
            </p>
          </div>

          {/* Official Consultation & Shopping Channels */}
          <div className="space-y-2.5">
            <a
              href={`tel:${companyInfo.hotline.replace(/\D/g, '')}`}
              className="w-full flex items-center justify-center gap-2.5 bg-[#D31027] hover:bg-[#BA0C2F] text-white py-3 px-4 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider shadow-md shadow-red-500/20 transition-all"
            >
              <Phone className="w-4 h-4 fill-white" />
              <span>{isEn ? `CALL TO ORDER NOW (${companyInfo.hotline})` : `GỌI ĐIỆN ĐẶT HÀNG NGAY (${companyInfo.hotline})`}</span>
            </a>

            <a
              href={companyInfo.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2.5 bg-[#0068FF] hover:bg-[#0052cc] text-white py-3 px-4 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider shadow-md shadow-blue-500/20 transition-all"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>{isEn ? 'CHAT VIA ZALO FOR SPECIAL OFFERS' : 'NHẮN TIN QUA ZALO NHẬN ƯU ĐÃI'}</span>
            </a>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={selectedProduct?.shopeeUrl || companyInfo.shopeeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 bg-[#EE4D2D] hover:bg-[#d43f20] text-white py-2.5 px-3 rounded-xl font-bold text-xs uppercase tracking-wider shadow-sm transition-all"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Shopee Mall</span>
                <ExternalLink className="w-3 h-3 opacity-80" />
              </a>

              <a
                href={selectedProduct?.tiktokShopUrl || companyInfo.tiktokShopUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 bg-black hover:bg-slate-800 text-white py-2.5 px-3 rounded-xl font-bold text-xs uppercase tracking-wider shadow-sm transition-all"
              >
                <span>TikTok Shop</span>
                <ExternalLink className="w-3 h-3 opacity-80" />
              </a>
            </div>
            <p className="text-[10px] text-center text-slate-400">
              {isEn
                ? '*Official Shopee Mall & TikTok Shop with shipping vouchers'
                : '*Gian hàng Shopee Mall và TikTok Shop chính hãng với đầy đủ mã giảm giá vận chuyển'}
            </p>
          </div>

          {/* Quick Order / Callback Form */}
          <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50/60 space-y-3">
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <UserCheck className="w-4 h-4 text-[#0A3B8B]" />
              <span>{t('modal_form_title')}</span>
            </h4>

            {submitted ? (
              <div role="status" className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center space-y-1 text-emerald-800">
                <Check className="w-7 h-7 text-emerald-600 mx-auto" />
                <p className="text-sm font-bold">{t('modal_form_success')}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-2.5">
                <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                {!connected && (
                  <p role="status" className="text-xs text-slate-600">
                    {isEn ? 'Form unavailable. Please call the hotline above.' : 'Biểu mẫu tạm ngưng. Bạn vui lòng gọi số phía trên.'}
                  </p>
                )}
                {error && <p role="alert" className="text-red-700 text-xs font-medium">{error}</p>}
                {sending && <p role="status" className="text-slate-600 text-xs">{isEn ? 'Sending…' : 'Đang gửi…'}</p>}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    autoComplete="name"
                    aria-label={t('modal_form_name')}
                    required
                    maxLength={120}
                    placeholder={t('modal_form_name')}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-white border border-slate-200 focus:outline-none focus:border-[#D31027] focus:ring-1 focus:ring-[#D31027]"
                  />
                  <input
                    type="tel"
                    autoComplete="tel"
                    aria-label={t('modal_form_phone')}
                    required
                    maxLength={25}
                    placeholder={t('modal_form_phone')}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-white border border-slate-200 focus:outline-none focus:border-[#D31027] focus:ring-1 focus:ring-[#D31027]"
                  />
                </div>
                <input
                  type="text"
                  aria-label={t('modal_form_note')}
                  maxLength={1000}
                  placeholder={t('modal_form_note')}
                  value={formData.note}
                  onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-white border border-slate-200 focus:outline-none focus:border-[#D31027] focus:ring-1 focus:ring-[#D31027]"
                />
                <button
                  type="submit"
                  disabled={sending || !connected}
                  aria-busy={sending}
                  className="w-full bg-[#0A3B8B] hover:bg-[#002D72] disabled:opacity-60 disabled:cursor-not-allowed text-white text-xs font-bold uppercase tracking-wider py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-sm"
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
              <span className="font-semibold block text-slate-700">{isEn ? 'Express Delivery' : 'Giao Hỏa Tốc'}</span>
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
