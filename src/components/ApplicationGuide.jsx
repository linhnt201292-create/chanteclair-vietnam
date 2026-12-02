import React from 'react';
import { Layers, Sparkles, Shirt, Utensils, Bath, Home } from 'lucide-react';

export default function ApplicationGuide({ onOpenContact }) {
  const guides = [
    {
      title: "Nhà Bếp & Dầu Mỡ Cháy Khét",
      desc: "Xử lý triệt để dầu mỡ thực vật, mỡ bám dính, lưới hút mùi, xoong nồi cháy đen.",
      product: "Chất tẩy dầu mỡ đa năng Marseille / Chanh 600ml",
      surfaces: ["Bếp gas / Bếp từ", "Lưới máy hút mùi", "Lò vi sóng / Lò nướng", "Nồi chiên không dầu", "Xoong chảo khét"],
      icon: Utensils,
      color: "from-amber-500/10 to-orange-500/10 border-amber-200"
    },
    {
      title: "Phòng Tắm, Vòi Sen & Kính Cường Lực",
      desc: "Hòa tan cặn vôi canxi nước cứng, cặn xà phòng đóng màng, làm vòi sen inox sáng gương.",
      product: "Xịt phòng tắm Bagno & Xịt bồn cầu bọt hoạt tính WC 360°",
      surfaces: ["Vòi sen mạ crom / Inox", "Vách kính tắm", "Bồn rửa mặt sứ", "Bồn cầu và vành góc khuất"],
      icon: Bath,
      color: "from-blue-500/10 to-cyan-500/10 border-blue-200"
    },
    {
      title: "Quần Áo, Vải Mỏng & Vết Ố Cổ Áo",
      desc: "Tẩy sạch vết ố vàng mồ hôi, vết son phấn, dầu mỡ trên vải mỏng manh mà không phai màu.",
      product: "Xịt cổ áo Extra Power & Xà phòng Marseille truyền thống",
      surfaces: ["Cổ áo & cổ tay sơ mi", "Đồ lót mỏng manh", "Vải cotton & linen", "Len & lụa nhạy cảm"],
      icon: Shirt,
      color: "from-pink-500/10 to-rose-500/10 border-pink-200"
    },
    {
      title: "Sàn Nhà Rộng & Đá Hoa Cương",
      desc: "Làm sạch sâu các bề mặt rộng, chống bám bẩn trở lại, không cần lau xả lại với nước.",
      product: "Nước lau sàn bách dụng hương xạ hương trắng 750ml",
      surfaces: ["Gạch men & gres bóng", "Đá cẩm thạch / granite", "Sàn gỗ công nghiệp", "Mặt đá nhân tạo"],
      icon: Home,
      color: "from-emerald-500/10 to-teal-500/10 border-emerald-200"
    }
  ];

  return (
    <section id="guide" className="py-20 bg-slate-50 border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 bg-red-50 text-[#D31027] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            <span>Hướng Dẫn Ứng Dụng Thực Tế</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#002D72] font-serif">
            Hiệu Quả Trên Mọi Bề Mặt & Mọi Loại Vết Bẩn
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Dù là dầu mỡ thực vật, dầu mỡ khoáng cơ khí, cặn canxi nước cứng hay vết bẩn sinh học — Chanteclair đều có giải pháp hoàn hảo.
          </p>
        </div>

        {/* 4 Application Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {guides.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-[#0A3B8B]">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                      <p className="text-xs text-[#D31027] font-semibold">{item.product}</p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                    {item.desc}
                  </p>

                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold uppercase text-slate-400 block tracking-wider">
                      Bề mặt khuyên dùng:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {item.surfaces.map((s, sidx) => (
                        <span key={sidx} className="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg font-medium">
                          ✓ {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500">Cần tư vấn sử dụng chi tiết?</span>
                  <button
                    onClick={onOpenContact}
                    className="text-xs font-bold text-[#D31027] hover:underline"
                  >
                    Hỏi chuyên viên ngay →
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
