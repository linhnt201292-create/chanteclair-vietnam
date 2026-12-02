import React from 'react';
import { ShieldCheck, Phone, Sparkles, CheckCircle2, ArrowRight, Award, Flame, Building2 } from 'lucide-react';
import { companyInfo } from '../data/company';

export default function Hero({ onExploreProducts, onOpenContact, onB2BClick }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-[#F1F5F9] to-white pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-slate-200/60">
      {/* Decorative Italian Flag color top stripe */}
      <div className="absolute top-0 left-0 right-0 h-1.5 flex">
        <div className="w-1/3 bg-[#009246]" />
        <div className="w-1/3 bg-[#F1F2F1]" />
        <div className="w-1/3 bg-[#CE2B37]" />
      </div>

      {/* Background soft glow blobs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-red-100/50 rounded-full blur-3xl opacity-40 pointer-events-none" />
      <div className="absolute top-1/2 -right-24 w-96 h-96 bg-blue-100/60 rounded-full blur-3xl opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Tag / Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 border border-red-200/80 shadow-xs">
              <span className="flex h-2 w-2 rounded-full bg-[#D31027] animate-ping" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#D31027]">
                Thương Hiệu Tẩy Rửa Số 1 Nước Ý • Ra Mắt Danh Mục 2026
              </span>
            </div>

            {/* Main Slogan strictly matching user request: "Chanteclair - Siêu Tẩy Rửa Đa Năng Số 1 Từ Nước Ý" */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#002D72] tracking-tight leading-[1.15]">
              Chanteclair <br />
              <span className="text-[#D31027] font-serif italic">Siêu Tẩy Rửa Đa Năng</span> Số 1 Từ Nước Ý
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Thường gọi là <strong className="text-slate-900 font-semibold">Chất tẩy rửa Con Gà Trống Ý</strong>. Di sản xà phòng Marseille hơn 120 năm, đánh bật dầu mỡ cháy khét cứng đầu, cặn vôi phòng tắm và vết ố cổ áo sơ mi chỉ trong một lần xịt.
            </p>

            {/* Key Bullet Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-left max-w-lg mx-auto lg:mx-0">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white/90 backdrop-blur-xs p-2.5 rounded-xl border border-slate-200/80 shadow-2xs">
                <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                </div>
                <span>«Bạn dùng cho mọi thứ, ở đâu cũng hiệu quả»</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white/90 backdrop-blur-xs p-2.5 rounded-xl border border-slate-200/80 shadow-2xs">
                <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-600" />
                </div>
                <span>100% Nhập Khẩu Chính Ngạch Từ Ý</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white/90 backdrop-blur-xs p-2.5 rounded-xl border border-slate-200/80 shadow-2xs">
                <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />
                </div>
                <span>Công thức Marseille từ năm 1900</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white/90 backdrop-blur-xs p-2.5 rounded-xl border border-slate-200/80 shadow-2xs">
                <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                </div>
                <span>Đạt chuẩn da liễu & HACCP châu Âu</span>
              </div>
            </div>

            {/* 2 MANDATORY CTA BUTTONS: "Khám phá sản phẩm" & "Tư vấn báo giá sỉ" */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              {/* Nút CTA 1: "Khám phá sản phẩm" */}
              <button
                onClick={onExploreProducts}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#D31027] hover:bg-[#BA0C2F] text-white px-7 py-3.5 rounded-2xl font-bold text-sm sm:text-base shadow-lg shadow-red-600/30 transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Khám phá sản phẩm</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Nút CTA 2: "Tư vấn báo giá sỉ" */}
              <button
                onClick={onB2BClick || onOpenContact}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-[#002D72] border-2 border-[#0A3B8B] px-7 py-3.5 rounded-2xl font-bold text-sm sm:text-base shadow-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                <Building2 className="w-4 h-4 text-[#0A3B8B]" />
                <span>Tư vấn báo giá sỉ</span>
              </button>
            </div>

            {/* Direct hotline call snippet */}
            <div className="pt-2 flex items-center justify-center lg:justify-start gap-3 text-xs text-slate-500">
              <span>Hotline đặt hàng trực tiếp:</span>
              <a
                href={`tel:${companyInfo.hotline.replace(/\./g, '')}`}
                className="font-bold text-[#D31027] hover:underline flex items-center gap-1"
              >
                <Phone className="w-3.5 h-3.5 fill-current" />
                <span>{companyInfo.hotline} (Hỗ trợ 24/7)</span>
              </a>
            </div>

          </div>

          {/* Right Column: Hero Center Product Image with Mandatory Badge */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Product Hero Lineup Card */}
              <div className="relative bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-100 overflow-hidden group">
                
                {/* Italian Badge Top Right */}
                <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full shadow-sm border border-slate-200/80">
                  <div className="flex gap-0.5 w-4 h-3 rounded-xs overflow-hidden">
                    <span className="w-1/3 bg-[#009246]" />
                    <span className="w-1/3 bg-white" />
                    <span className="w-1/3 bg-[#CE2B37]" />
                  </div>
                  <span className="text-[11px] font-black text-slate-800 tracking-wider">
                    SẢN XUẤT TẠI Ý
                  </span>
                </div>

                {/* MANDATORY BADGE: "Nhập Khẩu 100% Từ Ý - Hiệu Quả Từ Lần Đầu Tiên" */}
                <div className="mb-4 inline-flex items-center gap-1.5 bg-gradient-to-r from-red-600 via-red-700 to-blue-800 text-white text-[11px] sm:text-xs font-black px-4 py-2 rounded-2xl shadow-md uppercase tracking-wide">
                  <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                  <span>Nhập Khẩu 100% Từ Ý - Hiệu Quả Từ Lần Đầu Tiên</span>
                </div>

                {/* Central Best-Seller Spray Image */}
                <div className="relative h-72 sm:h-80 flex items-center justify-center py-2">
                  <img
                    src="./images/marsiglia-spray.png"
                    alt="Chanteclair Sgrassatore Universale Marsiglia - Chai xịt dầu mỡ trung tâm"
                    className="max-h-full max-w-full object-contain filter drop-shadow-xl group-hover:scale-106 transition-transform duration-500"
                  />
                  
                  {/* Floating badge left */}
                  <div className="absolute bottom-4 left-0 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-2xl shadow-lg border border-slate-100 flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                      <Flame className="w-4 h-4 text-[#D31027]" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-slate-900 leading-tight">Siêu Mạnh & Đa Năng</p>
                      <p className="text-[10px] text-slate-500">Mọi bề mặt • Mọi vết bẩn</p>
                    </div>
                  </div>

                  {/* Floating badge right */}
                  <div className="absolute top-12 left-0 bg-[#002D72] text-white px-3 py-1.5 rounded-full shadow-md text-[11px] font-bold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#FFD100]" />
                    <span>Hương Marseille Độc Quyền</span>
                  </div>
                </div>

                {/* Bottom Lineup Mini Showcase */}
                <div className="pt-4 border-t border-slate-100 mt-2">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 text-center">
                    Dòng sản phẩm nhập khẩu chính ngạch 2026
                  </p>
                  <div className="grid grid-cols-4 gap-2 items-center text-center">
                    <div className="bg-slate-50 p-1.5 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer" onClick={onExploreProducts}>
                      <img src="./images/limone-spray.png" alt="Hương chanh" className="h-12 mx-auto object-contain" />
                      <span className="text-[9px] font-semibold text-slate-600 block mt-1">Chanh 600ml</span>
                    </div>
                    <div className="bg-slate-50 p-1.5 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer" onClick={onExploreProducts}>
                      <img src="./images/bagno-spray.png" alt="Phòng tắm" className="h-12 mx-auto object-contain" />
                      <span className="text-[9px] font-semibold text-slate-600 block mt-1">Phòng Tắm</span>
                    </div>
                    <div className="bg-slate-50 p-1.5 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer" onClick={onExploreProducts}>
                      <img src="./images/muschio-bianco-laundry.png" alt="Nước giặt xạ hương" className="h-12 mx-auto object-contain" />
                      <span className="text-[9px] font-semibold text-slate-600 block mt-1">Giặt Xạ Hương</span>
                    </div>
                    <div className="bg-slate-50 p-1.5 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer" onClick={onExploreProducts}>
                      <img src="./images/piatti-arancia.png" alt="Nước rửa chén" className="h-12 mx-auto object-contain" />
                      <span className="text-[9px] font-semibold text-slate-600 block mt-1">Rửa Chén Cam</span>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
