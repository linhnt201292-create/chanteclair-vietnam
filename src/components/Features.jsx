import React from 'react';
import { Sparkles, Leaf, ShieldCheck, Award } from 'lucide-react';
import { companyInfo } from '../data/company';

const iconMap = {
  Sparkles,
  Leaf,
  ShieldCheck,
  Award
};

export default function Features() {
  return (
    <section className="py-16 bg-[#FDFBF7] border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#D9232E] uppercase tracking-wider block mb-1">
            Chìa Khóa Thành Công Của Chanteclair
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-serif">
            Tại Sao Hàng Triệu Gia Đình Tin Dùng?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {companyInfo.commitments.map((item, idx) => {
            const Icon = iconMap[item.icon] || Sparkles;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-lg hover:border-[#D9232E]/30 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-red-50 text-[#D9232E] group-hover:bg-[#D9232E] group-hover:text-white transition-colors duration-300 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-[#D9232E] transition-colors mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center text-[11px] font-bold text-[#16387C]">
                  <span>Chuẩn mực chất lượng Ý</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
