import { connected, useLead } from '../components/useLead';
import { Sheet } from '../components/Shopping';
import React, { useState } from 'react';
import { Phone, Check, ArrowRight } from 'lucide-react';
import { companyInfo } from '../data/company';
import { useLanguage } from '../context/LanguageContext';

export default function ContactModal({ isOpen, onClose, selectedProduct }) {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    note: ''
  });
  const isEn = language === 'en';
  const { submitted, sending, error, handleSubmit } = useLead(
    { ...formData, subject: selectedProduct ? 'Retail' : 'Other' },
    isEn,
    selectedProduct
  );

  if (!isOpen) return null;

  return (
    <Sheet title={isEn ? 'Order & get advice' : 'Đặt hàng & tư vấn'} close={onClose}>
      <div className="space-y-4 text-sm">
        {selectedProduct && (
          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
            <div className="w-12 h-12 bg-white rounded-lg p-1 shrink-0 border border-slate-200 flex items-center justify-center">
              <img src={selectedProduct.image} alt={selectedProduct.title} className="max-h-full max-w-full object-contain" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-slate-900 line-clamp-2">{selectedProduct.title}</p>
              <span className="text-xs text-slate-500">{selectedProduct.volume || selectedProduct.capacity}</span>
            </div>
          </div>
        )}
        <a href={`tel:${companyInfo.hotline.replace(/\D/g, '')}`}
          className="flex items-center justify-center gap-2 rounded-xl bg-red-50 text-[#CB182C] font-bold py-3 text-lg">
          <Phone size={18} />{isEn ? 'Call' : 'Gọi'} {companyInfo.hotline}
        </a>
        <div className="space-y-3">
            <h3 className="font-bold text-base">{isEn ? 'Request a callback' : 'Để lại thông tin để được gọi lại'}</h3>
            {submitted ? (
              <div role="status" className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center space-y-1 text-emerald-800 animate-fadeIn">
                <Check className="w-7 h-7 text-emerald-600 mx-auto" />
                <p className="text-sm font-bold">{t('modal_form_success')}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-2.5">
                  <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden"/>
                  {!connected && <p role="status">{isEn ? 'Form unavailable. Please call the number above.' : 'Biểu mẫu tạm ngưng. Bạn vui lòng gọi số phía trên.'}</p>}
                  {error && <p role="alert" className="text-red-700 text-sm">{error}</p>}
                  {sending && <p role="status" className="text-slate-600 text-xs">{isEn ? 'Sending…' : 'Đang gửi…'}</p>}
                <div className="grid gap-3">
                  <input
                    type="text" autoComplete="name" aria-label={t('modal_form_name')}
                    required
                    placeholder={t('modal_form_name')}
                    maxLength={120} value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-3 text-base rounded-xl bg-white border border-slate-200 focus:outline-none focus:border-[#D31027] focus:ring-1 focus:ring-[#D31027]"
                  />
                  <input
                    type="tel" autoComplete="tel" aria-label={t('modal_form_phone')}
                    required
                    placeholder={t('modal_form_phone')}
                    maxLength={25} value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3 py-3 text-base rounded-xl bg-white border border-slate-200 focus:outline-none focus:border-[#D31027] focus:ring-1 focus:ring-[#D31027]"
                  />
                </div>
                <input
                  type="text"
                  aria-label={t('modal_form_note')} placeholder={isEn ? 'Note (optional)' : 'Ghi chú (không bắt buộc)'}
                  maxLength={1000} value={formData.note}
                  onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                  className="w-full px-3 py-3 text-base rounded-xl bg-white border border-slate-200 focus:outline-none focus:border-[#D31027] focus:ring-1 focus:ring-[#D31027]"
                />
                <button
                  type="submit" disabled={sending || !connected} aria-busy={sending}
                  className="w-full bg-[#0A3B8B] hover:bg-[#002D72] disabled:opacity-60 disabled:cursor-not-allowed text-white text-base font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <span>{isEn ? 'Request a callback' : 'Gửi yêu cầu gọi lại'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
        </div>
      </div>
    </Sheet>
  );
}
