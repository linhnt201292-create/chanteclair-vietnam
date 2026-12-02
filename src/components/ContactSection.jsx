import React, { useState } from 'react';
import { 
  Phone, Mail, MapPin, Clock, Send, CheckCircle2, 
  MessageSquare, ShieldCheck, Building2, Store 
} from 'lucide-react';
import { companyInfo } from '../data/company';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    type: 'Mua lẻ dùng cho gia đình',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 bg-white border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 bg-red-50 text-[#D31027] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            <Phone className="w-3.5 h-3.5" />
            <span>Kết Nối Với Chúng Tôi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#002D72] font-serif">
            Điểm Bán & Văn Phòng Đại Diện Chanteclair
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Quý khách hàng cá nhân hoặc đối tác cần trải nghiệm trực tiếp sản phẩm, nhận mẫu thử hoặc tư vấn đơn hàng sỉ xin vui lòng liên hệ.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Info: Contact channels & Offices */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Primary Hotline Card */}
            <div className="bg-gradient-to-br from-[#D31027] to-[#BA0C2F] rounded-3xl p-6 sm:p-8 text-white shadow-xl space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-red-200">
                Đường Dây Nóng Hỗ Trợ 24/7
              </span>
              <div className="space-y-1">
                <a
                  href={`tel:${companyInfo.hotline.replace(/\./g, '')}`}
                  className="text-3xl sm:text-4xl font-black text-white hover:text-amber-200 transition-colors block tracking-wide"
                >
                  {companyInfo.hotline}
                </a>
                <p className="text-xs text-red-100">
                  Hotline phụ: {companyInfo.hotlineSecondary} • Chat Zalo: {companyInfo.zalo}
                </p>
              </div>

              <div className="pt-2 flex gap-3">
                <a
                  href={`tel:${companyInfo.hotline.replace(/\./g, '')}`}
                  className="flex-1 bg-white text-[#D31027] py-2.5 rounded-xl font-bold text-xs text-center shadow-md hover:bg-slate-100 transition-colors"
                >
                  Gọi Ngay
                </a>
                <a
                  href={companyInfo.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#0068FF] text-white py-2.5 rounded-xl font-bold text-xs text-center shadow-md hover:bg-[#0052cc] transition-colors"
                >
                  Nhắn Zalo
                </a>
              </div>
            </div>

            {/* Office Locations */}
            <div className="bg-slate-50 rounded-3xl p-6 border border-slate-200/80 space-y-4">
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#0A3B8B]" />
                Văn Phòng & Tổng Kho Chanteclair Việt Nam
              </h4>

              <div className="space-y-3.5 text-xs sm:text-sm text-slate-600">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#D31027] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block">Tổng kho miền Nam & Showroom TP.HCM:</strong>
                    <span>{companyInfo.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#0A3B8B] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block">Tổng kho miền Bắc & Chi nhánh Hà Nội:</strong>
                    <span>{companyInfo.hanoiOffice}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block">Email phòng kinh doanh:</strong>
                    <span>{companyInfo.email}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block">Thời gian làm việc kho:</strong>
                    <span>{companyInfo.workingHours}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Nationwide Shipping badge */}
            <div className="flex items-center gap-3 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-800">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Giao hàng toàn quốc trong 24-48h. Kiểm tra hàng trước khi thanh toán.</span>
            </div>

          </div>

          {/* Right Form: Quick Inquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-6">
            <div>
              <span className="text-xs font-bold text-[#D31027] uppercase tracking-wider block mb-1">
                Để Lại Lời Nhắn
              </span>
              <h3 className="text-2xl font-black text-slate-900 font-serif">
                Gửi Tin Nhắn Tư Vấn Trực Tuyến
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Điền thông tin và nhu cầu của bạn, tư vấn viên Chanteclair sẽ phản hồi trong vòng 15 phút.
              </p>
            </div>

            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-3 animate-fadeIn">
                <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-emerald-900">
                  Gửi Thông Tin Thành Công!
                </h4>
                <p className="text-xs sm:text-sm text-emerald-800 leading-relaxed">
                  Cảm ơn bạn đã gửi tin nhắn. Đội ngũ Chanteclair Việt Nam sẽ liên hệ lại qua số điện thoại <strong>{formData.phone}</strong> trong ít phút.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-xs font-bold text-[#0A3B8B] hover:underline"
                >
                  Gửi yêu cầu khác
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Họ và tên của bạn *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Nguyễn Văn A"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-[#D31027] focus:ring-1 focus:ring-[#D31027]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Số điện thoại *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="0931xxxxxx"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-[#D31027] focus:ring-1 focus:ring-[#D31027]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-[#D31027] focus:ring-1 focus:ring-[#D31027]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Nhu cầu mua hàng
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-[#D31027] focus:ring-1 focus:ring-[#D31027] bg-white text-slate-700"
                    >
                      <option value="Mua lẻ dùng cho gia đình">Mua lẻ dùng cho gia đình</option>
                      <option value="Đại lý / Mua sỉ số lượng lớn">Đại lý / Mua sỉ số lượng lớn</option>
                      <option value="Nhà hàng / Khách sạn / Bếp công nghiệp">Nhà hàng / Khách sạn / Bếp công nghiệp</option>
                      <option value="Hợp tác kinh doanh phân phối">Hợp tác kinh doanh phân phối</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Nội dung tin nhắn / Sản phẩm cần báo giá
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Cho mình xin thông tin tư vấn chai xịt tẩy dầu mỡ Marseille và nước giặt đồ lót..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-[#D31027] focus:ring-1 focus:ring-[#D31027]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#D31027] hover:bg-[#BA0C2F] text-white px-8 py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-red-500/25 transition-transform hover:-translate-y-0.5"
                >
                  <Send className="w-4 h-4" />
                  <span>Gửi Tin Nhắn Yêu Cầu</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
