import React from 'react';
import { ShieldCheck, Award, Leaf, HeartHandshake, CheckCircle2, Sparkles, AlertCircle } from 'lucide-react';
import { companyInfo } from '../data/company';

export default function TrustStats() {
  return (
    <section className="bg-white py-12 border-b border-slate-200/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 4 MANDATORY TRUST BADGES */}
        <div className="mb-12">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-xs font-bold text-[#D31027] uppercase tracking-wider block mb-1">
              Cam Kết Thương Hiệu & Nguồn Gốc
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#002D72] font-serif">
              4 Giá Trị Cốt Lõi Từ Chanteclair Italy
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Badge 1: 100% Nhập khẩu chính ngạch từ Ý */}
            <div className="p-6 rounded-3xl bg-slate-50/80 border border-slate-200/80 hover:border-[#D31027]/40 hover:shadow-lg transition-all duration-300 group">
              <div className="w-12 h-12 rounded-2xl bg-red-100/80 text-[#D31027] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#D31027] bg-red-50 px-2 py-0.5 rounded-md inline-block mb-1">
                Sản xuất tại Ý
              </span>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-[#D31027] transition-colors mb-2">
                100% Nhập Khẩu Chính Ngạch Từ Ý
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Nhập khẩu nguyên chai trực tiếp từ tập đoàn Real Chimica Srl (Milan, Ý), đầy đủ chứng từ CO/CQ và tem phụ tiêu chuẩn.
              </p>
            </div>

            {/* Badge 2: Công thức gốc xà phòng Marseille từ năm 1900 */}
            <div className="p-6 rounded-3xl bg-slate-50/80 border border-slate-200/80 hover:border-[#D31027]/40 hover:shadow-lg transition-all duration-300 group">
              <div className="w-12 h-12 rounded-2xl bg-amber-100/80 text-amber-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Sparkles className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md inline-block mb-1">
                Dal 1900 • Marseille
              </span>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-[#D31027] transition-colors mb-2">
                Công Thức Gốc Marseille Từ 1900
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Di sản xà phòng Marseille hơn 120 năm, làm sạch dầu mỡ cực mạnh bằng cơ chế tự nhiên mà không gây hại cho chất liệu.
              </p>
            </div>

            {/* Badge 3: Đạt chuẩn an toàn da liễu & HACCP châu Âu */}
            <div className="p-6 rounded-3xl bg-slate-50/80 border border-slate-200/80 hover:border-[#D31027]/40 hover:shadow-lg transition-all duration-300 group">
              <div className="w-12 h-12 rounded-2xl bg-blue-100/80 text-[#0A3B8B] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Award className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#0A3B8B] bg-blue-50 px-2 py-0.5 rounded-md inline-block mb-1">
                Chuẩn HACCP & Da Liễu
              </span>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-[#0A3B8B] transition-colors mb-2">
                Đạt Chuẩn An Toàn Da Liễu & HACCP
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Được kiểm nghiệm da liễu khắt khe tại châu Âu và đạt chuẩn HACCP, an toàn sử dụng trong các khu vực chuẩn bị thực phẩm.
              </p>
            </div>

            {/* Badge 4: Không hóa chất ăn mòn độc hại */}
            <div className="p-6 rounded-3xl bg-slate-50/80 border border-slate-200/80 hover:border-[#D31027]/40 hover:shadow-lg transition-all duration-300 group">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100/80 text-emerald-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Leaf className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md inline-block mb-1">
                Thân Thiện Eco & Non-Toxic Không Độc Hại
              </span>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors mb-2">
                Không Hóa Chất Ăn Mòn Độc Hại
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Tuyệt đối không chứa Clo bay hơi hay axit ăn mòn cực đoan, bảo vệ lớp men gốm sứ, kính, crom và đường hô hấp gia đình bạn.
              </p>
            </div>

          </div>
        </div>

        {/* Brand Key Stats Row */}
        <div className="pt-8 border-t border-slate-200/80 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {companyInfo.stats.map((stat, idx) => (
            <div key={idx} className="space-y-1">
              <span className="text-3xl sm:text-4xl md:text-5xl font-black text-[#0A3B8B] tracking-tight font-serif block">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm font-semibold text-slate-600 max-w-[180px] mx-auto block leading-snug">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
