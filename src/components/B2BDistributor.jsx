import React, { useState } from 'react';
import { 
  Building2, Percent, FileCheck, Award, Users, CheckCircle2, 
  Send, Phone, MapPin, DollarSign, ShieldAlert, Sparkles 
} from 'lucide-react';
import { companyInfo } from '../data/company';

export default function B2BDistributor() {
  const [formData, setFormData] = useState({
    name: '',
    city: '',
    phone: '',
    capitalScale: '50-100tr',
    note: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const cities = [
    "Hà Nội",
    "TP. Hồ Chí Minh",
    "Đà Nẵng",
    "Hải Phòng",
    "Cần Thơ",
    "Bình Dương",
    "Đồng Nai",
    "Quảng Ninh",
    "Nghệ An",
    "Khánh Hòa",
    "Thanh Hóa",
    "Tỉnh/Thành phố khác"
  ];

  return (
    <section id="b2b" className="py-20 bg-gradient-to-b from-slate-50 via-white to-slate-50 border-b border-slate-200/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 bg-red-50 text-[#D31027] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            <Building2 className="w-3.5 h-3.5" />
            <span>Hợp Tác Phân Phối B2B Toàn Quốc</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#002D72] font-serif">
            Trở Thành Đại Lý & Nhà Phân Phối Chanteclair
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Cơ hội kinh doanh đón đầu dòng sản phẩm tẩy rửa cao cấp số 1 từ Ý với chính sách chiết khấu vượt trội và bảo hộ vùng phân phối độc quyền.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: 4 Distributor Benefits */}
          <div className="lg:col-span-6 space-y-6">
            <div className="border-l-4 border-[#D31027] pl-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#D31027]">
                Quyền Lợi Đại Lý 2026
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
                Chính Sách Hợp Tác Minh Bạch & Lợi Nhuận Bền Vững
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {companyInfo.b2bBenefits.map((item, idx) => (
                <div 
                  key={idx}
                  className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:shadow-md transition-shadow space-y-2"
                >
                  <div className="w-9 h-9 rounded-xl bg-red-50 text-[#D31027] flex items-center justify-center font-bold text-sm">
                    {idx === 0 && <Percent className="w-5 h-5" />}
                    {idx === 1 && <FileCheck className="w-5 h-5" />}
                    {idx === 2 && <Award className="w-5 h-5" />}
                    {idx === 3 && <Users className="w-5 h-5" />}
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Verification and Legal guarantee */}
            <div className="bg-[#0A3B8B]/5 border border-[#0A3B8B]/15 rounded-2xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0A3B8B]">
                <FileCheck className="w-4 h-4 text-[#0A3B8B]" />
                <span>Cam kết pháp lý & Nguồn gốc xuất xứ CO/CQ:</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                100% lô hàng Chanteclair nhập khẩu chính ngạch vào Việt Nam đều có Giấy chứng nhận xuất xứ hàng hóa (C/O Form EUR.1) từ Ý, Giấy chứng nhận chất lượng (C/Q) của nhà máy Real Chimica Srl, tờ khai hải quan thông quan và hóa đơn giá trị gia tăng (VAT).
              </p>
            </div>

            {/* Quick Hotline for B2B */}
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <div className="w-11 h-11 rounded-xl bg-[#D31027] text-white flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 fill-white animate-pulse" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-slate-500 uppercase block">
                  Trưởng phòng kinh doanh B2B:
                </span>
                <a 
                  href={`tel:${companyInfo.hotline.replace(/\./g, '')}`}
                  className="text-lg font-black text-[#D31027] hover:underline"
                >
                  {companyInfo.hotline}
                </a>
              </div>
            </div>

          </div>

          {/* Right: B2B Registration Form */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200/80 relative">
              
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0A3B8B] mb-2">
                <Sparkles className="w-4 h-4 text-[#D31027]" />
                <span>Form Đăng Ký Đại Lý / Nhà Phân Phối</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-1">
                Nhận Báo Giá Sỉ & Chính Sách Chiết Khấu
              </h3>
              <p className="text-xs text-slate-500 mb-6">
                Vui lòng điền đầy đủ các thông tin dưới đây để bộ phận phát triển thị trường liên hệ gửi chính sách đại lý.
              </p>

              {submitted ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-3 animate-fadeIn">
                  <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-lg font-bold text-emerald-900">
                    Đăng Ký Thành Công!
                  </h4>
                  <p className="text-xs sm:text-sm text-emerald-800 leading-relaxed">
                    Cảm ơn đối tác <strong>{formData.name}</strong> đã quan tâm đến thương hiệu Chanteclair. Chuyên viên phụ trách khu vực <strong>{formData.city}</strong> sẽ liên hệ qua số <strong>{formData.phone}</strong> trong vòng 1-2 giờ làm việc để gửi bộ catalog, bảng giá và mẫu thử sản phẩm.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-bold text-emerald-700 underline pt-2"
                  >
                    Gửi yêu cầu đăng ký khác
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Field 1: Họ tên */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Họ và tên của bạn / Tên doanh nghiệp <span className="text-[#D31027]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ví dụ: Nguyễn Văn A (Công ty TNHH TMDV...)"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-[#D31027] focus:ring-1 focus:ring-[#D31027]"
                    />
                  </div>

                  {/* Field 2 & 3: Tỉnh/Thành phố & SĐT */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Tỉnh / Thành phố dự kiến phân phối <span className="text-[#D31027]">*</span>
                      </label>
                      <select
                        required
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full px-3 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-[#D31027] focus:ring-1 focus:ring-[#D31027] bg-white text-slate-700"
                      >
                        <option value="">-- Chọn Tỉnh / TP --</option>
                        {cities.map((city, idx) => (
                          <option key={idx} value={city}>
                            {city}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Số điện thoại liên hệ <span className="text-[#D31027]">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="Số điện thoại / Zalo"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-[#D31027] focus:ring-1 focus:ring-[#D31027]"
                      />
                    </div>
                  </div>

                  {/* Field 4: Số vốn / Quy mô dự kiến */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Số vốn / Quy mô dự kiến nhập hàng <span className="text-[#D31027]">*</span>
                    </label>
                    <select
                      value={formData.capitalScale}
                      onChange={(e) => setFormData({ ...formData, capitalScale: e.target.value })}
                      className="w-full px-3 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-[#D31027] focus:ring-1 focus:ring-[#D31027] bg-white text-slate-700"
                    >
                      <option value="duoi-50tr">Dưới 50 triệu VNĐ (Đại lý bán lẻ, Cửa hàng tiện lợi)</option>
                      <option value="50-100tr">Từ 50 - 100 triệu VNĐ (Đại lý cấp 2, Siêu thị mini)</option>
                      <option value="100-300tr">Từ 100 - 300 triệu VNĐ (Đại lý cấp 1 khu vực quận/huyện)</option>
                      <option value="tren-300tr">Trên 300 triệu VNĐ (Nhà phân phối độc quyền tỉnh/thành)</option>
                    </select>
                  </div>

                  {/* Note */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Mô hình kinh doanh hiện tại & Yêu cầu hỗ trợ thêm:
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Ví dụ: Đang phân phối hàng tiêu dùng nhập khẩu, có chuỗi cửa hàng mẹ & bé,..."
                      value={formData.note}
                      onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                      className="w-full px-4 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-[#D31027] focus:ring-1 focus:ring-[#D31027]"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-[#D31027] hover:bg-[#BA0C2F] text-white font-bold text-sm py-3.5 px-6 rounded-xl shadow-lg shadow-red-600/25 transition-all duration-200 flex items-center justify-center gap-2 hover:-translate-y-0.5"
                  >
                    <Send className="w-4 h-4" />
                    <span>ĐĂNG KÝ NHẬN CHÍNH SÁCH ĐẠI LÝ & BẢNG GIÁ SỈ</span>
                  </button>

                  <p className="text-[11px] text-center text-slate-400">
                    Bảo mật 100% thông tin đối tác. Cam kết không làm phiền ngoài mục đích gửi chính sách phân phối.
                  </p>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
