import React, { useState } from 'react';
import { Sparkles, Flame, Shirt, CheckCircle2, ArrowRight, ShieldCheck, RefreshCw } from 'lucide-react';
import { companyInfo } from '../data/company';

export default function BeforeAfter({ onOpenContact }) {
  const [activeTab, setActiveTab] = useState('shirt'); // 'shirt' or 'kitchen'
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleSliderMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(5, Math.min((x / rect.width) * 100, 95));
    setSliderPosition(percent);
  };

  return (
    <section id="efficacy" className="py-20 bg-white border-b border-slate-200/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 bg-red-50 text-[#D31027] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Bằng Chứng Hiệu Quả Thực Tế (Before & After)</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#002D72] font-serif">
            Mắt Thấy Tai Nghe Sức Mạnh Tẩy Rửa Số 1 Nước Ý
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Kéo thanh trượt so sánh để chứng kiến khả năng đánh bật vết bẩn cứng đầu của Chanteclair chỉ sau một lần sử dụng.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex justify-center mb-10">
          <div className="bg-slate-100 p-1.5 rounded-2xl flex items-center gap-2 border border-slate-200/80">
            <button
              onClick={() => {
                setActiveTab('shirt');
                setSliderPosition(50);
              }}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                activeTab === 'shirt'
                  ? 'bg-[#0A3B8B] text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Shirt className="w-4 h-4 text-pink-300" />
              <span>Vết ố cổ áo & mỹ phẩm</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('kitchen');
                setSliderPosition(50);
              }}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                activeTab === 'kitchen'
                  ? 'bg-[#D31027] text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Flame className="w-4 h-4 text-yellow-300" />
              <span>Dầu mỡ bếp & kiềng gas</span>
            </button>
          </div>
        </div>

        {/* Interactive Before & After Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Interactive Slider Container */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl overflow-hidden border-2 border-slate-200/80 shadow-2xl bg-slate-900 select-none">
              
              {/* Scenario 1: Shirt Stains (Colli & Polsini) using catalog image */}
              {activeTab === 'shirt' && (
                <div 
                  className="relative h-[360px] sm:h-[440px] w-full cursor-ew-resize overflow-hidden"
                  onMouseMove={(e) => isDragging && handleSliderMove(e)}
                  onMouseDown={() => setIsDragging(true)}
                  onMouseUp={() => setIsDragging(false)}
                  onTouchMove={handleSliderMove}
                  onClick={handleSliderMove}
                >
                  {/* Full image base (After) */}
                  <div className="absolute inset-0">
                    <img
                      src="./images/extra_power_demo.png"
                      alt="Hiệu quả tẩy cổ áo Chanteclair Extra Power"
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute top-4 right-4 bg-emerald-600/90 text-white text-xs font-black px-3.5 py-1.5 rounded-full shadow-lg backdrop-blur-xs flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>SAU KHI DÙNG (SẠCH TINH KHÔI)</span>
                    </div>
                  </div>

                  {/* Clipped overlay (Before) */}
                  <div 
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                  >
                    <img
                      src="./images/extra_power_demo.png"
                      alt="Trước khi dùng"
                      className="w-full h-full object-cover object-center filter sepia-[0.35] contrast-125 brightness-90"
                    />
                    {/* Simulated dirt darken overlay on the left shirt to clearly emphasize the 'before' stain */}
                    <div className="absolute inset-0 bg-amber-950/20 mix-blend-multiply pointer-events-none" />
                    
                    <div className="absolute top-4 left-4 bg-red-600/90 text-white text-xs font-black px-3.5 py-1.5 rounded-full shadow-lg backdrop-blur-xs flex items-center gap-1.5">
                      <span>TRƯỚC KHI DÙNG (Ố VÀNG & VẾT BẨN)</span>
                    </div>
                  </div>

                  {/* Vertical Divider Line with handle */}
                  <div 
                    className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_12px_rgba(0,0,0,0.5)] z-20 pointer-events-none"
                    style={{ left: `${sliderPosition}%` }}
                  >
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white text-slate-800 shadow-2xl border-2 border-[#D31027] flex items-center justify-center font-bold text-xs pointer-events-auto cursor-ew-resize">
                      ↔
                    </div>
                  </div>

                  {/* Hint overlay */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-md text-white text-[11px] font-semibold px-4 py-1.5 rounded-full pointer-events-none flex items-center gap-2">
                    <RefreshCw className="w-3 h-3 animate-spin text-yellow-400" />
                    <span>Kéo thanh tròn qua lại để so sánh</span>
                  </div>
                </div>
              )}

              {/* Scenario 2: Kitchen Grease & Oven */}
              {activeTab === 'kitchen' && (
                <div 
                  className="relative h-[360px] sm:h-[440px] w-full cursor-ew-resize overflow-hidden"
                  onMouseMove={(e) => isDragging && handleSliderMove(e)}
                  onMouseDown={() => setIsDragging(true)}
                  onMouseUp={() => setIsDragging(false)}
                  onTouchMove={handleSliderMove}
                  onClick={handleSliderMove}
                >
                  {/* Clean side (After) */}
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-100 to-slate-200">
                    <img
                      src="./images/multi_surface.png"
                      alt="Bếp sạch bóng dầu mỡ"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-emerald-600/90 text-white text-xs font-black px-3.5 py-1.5 rounded-full shadow-lg backdrop-blur-xs flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>SAU KHI DÙNG (SẠCH BÓNG NHƯ MỚI)</span>
                    </div>
                  </div>

                  {/* Dirty side (Before) */}
                  <div 
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                  >
                    <img
                      src="./images/multi_surface.png"
                      alt="Bếp bám dầu mỡ cháy khét"
                      className="w-full h-full object-cover filter brightness-75 contrast-125 sepia-[0.6]"
                    />
                    <div className="absolute inset-0 bg-amber-900/30 mix-blend-multiply" />
                    <div className="absolute top-4 left-4 bg-red-600/90 text-white text-xs font-black px-3.5 py-1.5 rounded-full shadow-lg backdrop-blur-xs flex items-center gap-1.5">
                      <span>TRƯỚC KHI DÙNG (DẦU MỠ BÁM KÉT)</span>
                    </div>
                  </div>

                  {/* Vertical Divider */}
                  <div 
                    className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_12px_rgba(0,0,0,0.5)] z-20 pointer-events-none"
                    style={{ left: `${sliderPosition}%` }}
                  >
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white text-slate-800 shadow-2xl border-2 border-[#D31027] flex items-center justify-center font-bold text-xs pointer-events-auto cursor-ew-resize">
                      ↔
                    </div>
                  </div>

                  {/* Hint overlay */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-md text-white text-[11px] font-semibold px-4 py-1.5 rounded-full pointer-events-none flex items-center gap-2">
                    <RefreshCw className="w-3 h-3 animate-spin text-yellow-400" />
                    <span>Kéo thanh tròn qua lại để so sánh</span>
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* Right Column: Explanations & Claims from Catalog */}
          <div className="lg:col-span-5 space-y-6">
            
            {activeTab === 'shirt' ? (
              <div className="space-y-4 animate-fadeIn">
                <div className="inline-flex items-center gap-1.5 bg-blue-50 text-[#0A3B8B] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  <Shirt className="w-3.5 h-3.5" />
                  <span>Dòng Extra Power Colli & Polsini</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug">
                  Đánh Bật Vết Ố Vàng Cổ Áo & Vết Trang Điểm Ngay Lần Giặt Đầu
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">
                  Vết mồ hôi dầu nhờn quanh cổ áo sơ mi, cổ tay áo và vết son phấn kem nền thường khiến áo nhanh cũ và ố vàng vĩnh viễn nếu không được xử lý đúng cách.
                </p>

                <div className="space-y-3 pt-1">
                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200/70">
                    <div className="w-7 h-7 rounded-xl bg-blue-100 text-[#0A3B8B] flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                      01
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-800">Hiệu quả cả ở nhiệt độ nước thấp</h4>
                      <p className="text-xs text-slate-600">Hoạt hóa enzyme đánh tan vết mồ hôi dầu mỡ mà không cần ngâm nước nóng.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200/70">
                    <div className="w-7 h-7 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                      02
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-800">Loại bỏ triệt để mọi vết trang điểm</h4>
                      <p className="text-xs text-slate-600">Phân rã liên kết phấn nền, son môi, kem chống nắng dính vào cổ áo.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200/70">
                    <div className="w-7 h-7 rounded-xl bg-pink-100 text-pink-800 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                      03
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-800">Giữ nguyên màu sắc & độ bền sợi vải</h4>
                      <p className="text-xs text-slate-600">An toàn tuyệt đối cho vải cotton, vải sợi lanh tự nhiên, sơ mi lụa và áo thun màu.</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={onOpenContact}
                    className="inline-flex items-center gap-2 bg-[#0A3B8B] hover:bg-[#002D72] text-white px-5 py-3 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all hover:-translate-y-0.5"
                  >
                    <span>Tư vấn mua xịt tẩy cổ áo chính hãng</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4 animate-fadeIn">
                <div className="inline-flex items-center gap-1.5 bg-red-50 text-[#D31027] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  <Flame className="w-3.5 h-3.5" />
                  <span>Sgrassatore Universale Marseille & Chanh</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug">
                  Đánh Tan Dầu Mỡ Cháy Khét Bám Két Lâu Ngày
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">
                  Lưới lọc máy hút mùi, kiềng bếp ga, đáy xoong chảo chiên rán đóng tảng dầu mỡ nâu đen cứng đầu sẽ tan biến chỉ sau vài giây xịt bọt Chanteclair.
                </p>

                <div className="space-y-3 pt-1">
                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200/70">
                    <div className="w-7 h-7 rounded-xl bg-red-100 text-[#D31027] flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                      01
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-800">Đánh bại cả 4 nhóm chất bẩn cực đoan</h4>
                      <p className="text-xs text-slate-600">Dầu mỡ thực vật, dầu nhờn khoáng chất cơ khí, vết bẩn sinh học và dầu cháy bám chặt.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200/70">
                    <div className="w-7 h-7 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                      02
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-800">Sạch bóng không cần cọ chà kiệt sức</h4>
                      <p className="text-xs text-slate-600">Hoạt chất tạo bọt thẩm thấu sâu bóc tách màng dầu mỡ, chỉ cần lau nhẹ lại bằng khăn ẩm.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200/70">
                    <div className="w-7 h-7 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                      03
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-800">Bảo vệ bề mặt inox & lớp men bếp</h4>
                      <p className="text-xs text-slate-600">Công thức không chứa axit ăn mòn độc hại, giữ inox luôn sáng gương không bị ố loang lổ.</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={onOpenContact}
                    className="inline-flex items-center gap-2 bg-[#D31027] hover:bg-[#BA0C2F] text-white px-5 py-3 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all hover:-translate-y-0.5"
                  >
                    <span>Tư vấn mua chai tẩy dầu mỡ số 1 Ý</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
