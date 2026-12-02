import React from 'react';
import { History, CheckCircle, Sparkles } from 'lucide-react';
import { companyInfo } from '../data/company';

export default function BrandStory() {
  return (
    <section id="about" className="py-20 bg-white border-b border-slate-200/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 bg-blue-50 text-[#0A3B8B] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            <History className="w-3.5 h-3.5" />
            <span>Câu Chuyện Thương Hiệu Quốc Tế</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#002D72] font-serif">
            Di Sản Xà Phòng Marseille & Đỉnh Cao Tẩy Rửa Ý
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Từ xà phòng giặt Marseille lịch sử ra đời chất tẩy rửa bề mặt tốt nhất thế giới. Hiệu quả toàn diện với mọi loại vết bẩn.
          </p>
        </div>

        {/* 2-column Story & Identity */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Brand History Showcase */}
          <div className="lg:col-span-6 space-y-6">
            <div className="relative pl-6 border-l-4 border-[#D31027] space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#D31027]">
                Thẻ Nhận Diện Quốc Tế Chanteclair
              </span>
              <h3 className="text-2xl font-bold text-slate-900 leading-snug">
                Định vị: Thương hiệu hiệu năng cao (Performance Brand)
              </h3>
            </div>

            <p className="text-slate-600 text-sm leading-relaxed">
              Biểu tượng chú gà trống <strong>Chanteclair (Chất tẩy rửa Con Gà Trống Ý)</strong> được người tiêu dùng trên khắp Châu Âu và hơn 40 quốc gia xem là bảo chứng vàng cho sự sạch sẽ tinh khôi và sức mạnh tẩy rửa vượt trội. 
            </p>

            <blockquote className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 text-sm text-slate-700 italic relative">
              <span className="text-3xl font-serif text-[#D31027] absolute -top-3 left-4">“</span>
              «Bạn dùng cho mọi thứ, ở đâu cũng hiệu quả» — Sản phẩm Chanteclair luôn giữ đúng lời hứa chất lượng. Từ bếp gas, lò nướng, hút mùi, vòi crom đến quần áo và cổ áo sơ mi, Chanteclair làm sạch tất cả mà không hề bào mòn bề mặt.
            </blockquote>

            {/* Key Pillars */}
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle className="w-4 h-4 text-[#D31027]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Chất tẩy dầu mỡ nguyên bản (The Original Degreaser)</h4>
                  <p className="text-xs text-slate-600">Được nghiên cứu và sản xuất tại Ý, giữ vững vị trí dẫn đầu thị trường trong nhiều thập kỷ.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Chiết xuất xà phòng Marseille truyền thống</h4>
                  <p className="text-xs text-slate-600">Dồi dào thành phần tự nhiên, không chứa hóa chất ăn mòn cực đoan, thân thiện với làn da và đồ dùng gia đình.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle className="w-4 h-4 text-[#0A3B8B]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Cam kết phân phối chính ngạch tại Việt Nam 2026</h4>
                  <p className="text-xs text-slate-600">Đầy đủ chứng nhận nguồn gốc xuất xứ (CO), chứng nhận chất lượng (CQ), tem nhãn phụ tiếng Việt và hóa đơn VAT.</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right: Graphic Card with Logo & Lineup */}
          <div className="lg:col-span-6">
            <div className="bg-gradient-to-br from-[#0A3B8B] to-[#002D72] rounded-3xl p-8 text-white relative shadow-2xl overflow-hidden">
              {/* Italian flag corner */}
              <div className="absolute top-0 right-0 w-24 h-24 overflow-hidden">
                <div className="bg-[#CE2B37] transform rotate-45 translate-x-8 -translate-y-8 w-24 h-10 shadow-sm" />
              </div>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-white rounded-2xl p-2 shadow-lg flex items-center justify-center">
                  <img src="./images/logo.png" alt="Chanteclair Logo" className="max-h-full max-w-full object-contain" />
                </div>
                <div>
                  <h3 className="text-xl font-black tracking-wide font-serif">CHANTECLAIR</h3>
                  <p className="text-xs text-[#FFD100] font-black uppercase tracking-wider">Dal 1900 • Sản xuất tại Ý</p>
                </div>
              </div>

              <h4 className="text-lg font-bold text-white mb-2">
                Dòng Sản Phẩm Đa Dạng & Chuyên Sâu
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed mb-6">
                Chuyên biệt hóa từng giải pháp làm sạch cho cả ngôi nhà: Chất tẩy dầu mỡ đa năng, xịt phòng tắm siêu sáng bóng, xịt bọt hoạt tính WC 360°, xà phòng giặt lỏng xạ hương, xịt tẩy cổ tay áo Extra Power, xà phòng cục Marseille, nước rửa chén đậm đặc và nước lau sàn đa năng.
              </p>

              {/* Showcase Image extracted from catalog */}
              <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm border border-white/15">
                <img
                  src="./images/range_lineup.png"
                  alt="Dòng sản phẩm Chanteclair tại Việt Nam"
                  className="rounded-xl w-full object-cover shadow-inner"
                />
                <p className="text-[11px] text-center text-slate-200 mt-2 font-medium">
                  Trọn bộ 6 nhóm sản phẩm hóa phẩm gia dụng cao cấp Chanteclair tại thị trường Việt Nam
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
