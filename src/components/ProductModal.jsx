import React from 'react';
import { 
  X, Phone, MessageSquare, CheckCircle2, ShieldCheck, 
  Sparkles, Layers, Info, ExternalLink, HelpCircle 
} from 'lucide-react';
import { companyInfo } from '../data/company';

export default function ProductModal({ product, isOpen, onClose, onOrderClick }) {
  if (!isOpen || !product) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden transition-all duration-300 max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button Top Right */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-white/90 hover:bg-white text-slate-500 hover:text-slate-900 p-2 rounded-full shadow-md transition-all border border-slate-200"
          aria-label="Đóng"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Scrollable Content */}
        <div className="overflow-y-auto p-5 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Left: Product Image & Badges */}
            <div className="md:col-span-5 flex flex-col items-center">
              <div className="relative w-full h-72 sm:h-80 bg-gradient-to-b from-slate-50 to-slate-100/60 rounded-3xl p-6 flex items-center justify-center border border-slate-100">
                <img
                  src={product.image}
                  alt={product.title}
                  className="max-h-full max-w-full object-contain filter drop-shadow-xl"
                />
                {product.badge && (
                  <span className="absolute top-4 left-4 bg-[#D31027] text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Made in Italy Trust Pill */}
              <div className="mt-4 flex items-center gap-2 bg-emerald-50 text-emerald-800 border border-emerald-200 px-3.5 py-1.5 rounded-full text-xs font-bold">
                <div className="flex gap-0.5 w-4 h-3 rounded-xs overflow-hidden">
                  <span className="w-1/3 bg-[#009246]" />
                  <span className="w-1/3 bg-white" />
                  <span className="w-1/3 bg-[#CE2B37]" />
                </div>
                <span>100% Nhập Khẩu Nguyên Chai Từ Ý</span>
              </div>
            </div>

            {/* Right: Detailed Specifications */}
            <div className="md:col-span-7 space-y-4">
              
              <div>
                <span className="text-xs font-bold text-[#0A3B8B] uppercase tracking-wider block mb-1">
                  {product.categoryName}
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
                  {product.title}
                </h3>
                <p className="text-xs font-medium italic text-slate-500 mt-0.5">
                  {product.italianName}
                </p>
                <div className="mt-2 inline-block bg-red-50 text-[#D31027] border border-red-200 text-xs font-bold px-3 py-1 rounded-full">
                  {product.tagline}
                </div>
              </div>

              {/* Scent & Specs Box */}
              <div className="bg-slate-50 rounded-2xl p-4 space-y-2 text-xs border border-slate-200/60">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Mùi hương:</span>
                  <span className="font-bold text-slate-800">{product.scent}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Dung tích / Quy cách:</span>
                  <span className="font-bold text-slate-800">{product.volume}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Nguồn gốc:</span>
                  <span className="font-bold text-emerald-700">Cộng Hòa Ý (Made in Italy)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Chứng nhận an toàn:</span>
                  <span className="font-bold text-slate-700">Chuẩn da liễu & HACCP châu Âu</span>
                </div>
              </div>

              {/* Outstanding Features */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#D31027]" />
                  Đặc điểm nổi bật:
                </h4>
                <ul className="space-y-1.5">
                  {product.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Suitable Surfaces */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-1.5 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-[#0A3B8B]" />
                  Bề mặt & Ứng dụng khuyên dùng:
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {product.surfaces.map((s, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] bg-blue-50 text-[#0A3B8B] font-semibold px-2.5 py-1 rounded-lg border border-blue-100"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Usage Instructions */}
              <div className="bg-amber-50/80 border border-amber-200/80 rounded-2xl p-3.5 text-xs text-amber-900 space-y-1">
                <p className="font-bold flex items-center gap-1 text-amber-800">
                  <Info className="w-3.5 h-3.5" />
                  Hướng dẫn sử dụng hiệu quả:
                </p>
                <p className="text-slate-700 leading-relaxed text-[11px]">
                  {product.instructions}
                </p>
              </div>

            </div>

          </div>
        </div>

        {/* Modal Footer Call to Action */}
        <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-center sm:text-left">
            <span className="text-[11px] text-slate-500 block">Tư vấn & đặt hàng chính hãng nhanh:</span>
            <a 
              href={`tel:${companyInfo.hotline.replace(/\./g, '')}`}
              className="text-lg font-black text-[#D31027] hover:text-[#BA0C2F] transition-colors flex items-center gap-1 justify-center sm:justify-start"
            >
              <Phone className="w-4 h-4 fill-current" />
              <span>{companyInfo.hotline}</span>
            </a>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              onClick={() => {
                onClose();
                onOrderClick(product);
              }}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-[#D31027] hover:bg-[#BA0C2F] text-white px-6 py-3 rounded-xl font-bold text-sm shadow-md transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              <Phone className="w-4 h-4 fill-white" />
              <span>MUA NGAY / TƯ VẤN</span>
            </button>

            <a
              href={companyInfo.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-[#0068FF] hover:bg-[#0052cc] text-white rounded-xl shadow-md transition-colors"
              title="Chat Zalo nhận ưu đãi"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
