import { connected, useLead } from '../components/useLead';
import React, { useState } from 'react';
import { 
  Phone, Mail, MapPin, Clock, Send, CheckCircle2, 
  Building2, MessageSquare, ShieldCheck, ChevronRight, ShoppingBag, ExternalLink 
} from 'lucide-react';
import { companyInfo } from '../data/company';
import { useLanguage } from '../context/LanguageContext';

export default function ContactPage() {
  const { language } = useLanguage();
  const isEn = language === 'en';

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: ''
  });
  const { submitted, setSubmitted, sending, error, handleSubmit } = useLead(formData, isEn);



  return (
    <div className="bg-white min-h-screen">
      
      {/* 1. Header Banner */}
      <section className="relative bg-gradient-to-r from-red-50 via-white to-blue-50 text-slate-900 pt-12 pb-16 sm:pt-16 sm:pb-24 text-center border-b border-red-100">
        <div className="max-w-4xl mx-auto px-4 relative z-10 flex flex-col items-center gap-5 sm:gap-6">
          <span className="inline-block bg-red-100 text-[#D9232E] text-xs uppercase font-extrabold px-3.5 py-1.5 rounded-full tracking-wider mb-4 sm:mb-6">
            {isEn ? 'Have Questions? We Are Always Here To Help.' : 'Bạn Có Thắc Mắc? Chúng Tôi Luôn Sẵn Sàng Hỗ Trợ.'}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase leading-tight">
            {isEn ? 'Contact Us' : 'Liên Hệ Với Chúng Tôi'}
          </h1>
          <p className="text-sm sm:text-base text-blue-100 max-w-xl mx-auto leading-relaxed">
            {isEn 
              ? 'For retail purchases, bulk hotel & restaurant supply, or official dealership inquiries, please reach out to us.' 
              : 'Quý khách có nhu cầu mua lẻ, đặt mua số lượng lớn cho nhà hàng, khách sạn hoặc đăng ký đại lý phân phối vui lòng kết nối ngay.'}
          </p>
        </div>
      </section>

      {/* 2. Contact channels */}
      <section className="py-16 bg-[#F8F9FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Card 1: Sales / Đặt hàng */}
            <div className="bg-white p-6 rounded-xl border-2 border-red-200 text-center space-y-2 shadow-sm hover:border-[#D9232E] transition-colors">
              <span className="text-xs uppercase font-extrabold text-[#D9232E] tracking-wider block">
                {isEn ? 'Consultation & Orders' : 'Tư Vấn & Đặt Hàng'}
              </span>
              <h3 className="text-base font-bold text-slate-900">
                {isEn ? 'Sales & after-sales support' : 'Bán sỉ, bán lẻ & hỗ trợ sau mua'}
              </h3>
              <a
                href={`tel:${companyInfo.hotline.replace(/[\s.]/g, '')}`}
                className="text-xl font-black text-[#D9232E] hover:underline block"
              >
                {companyInfo.hotline}
              </a>
              <p className="text-[11px] text-slate-500">{isEn ? '24/7 Service including holidays' : 'Phục vụ 24/7 cả ngày lễ và chủ nhật'}</p>
            </div>

            {/* Card 2: Zalo Chat */}
            <div className="bg-white p-6 rounded-xl border border-blue-200 text-center space-y-2 shadow-sm hover:border-blue-500 transition-colors">
              <span className="text-xs uppercase font-extrabold text-[#0068FF] tracking-wider block">
                {isEn ? 'Online Advisory' : 'Tư Vấn Trực Tuyến'}
              </span>
              <h3 className="text-base font-bold text-slate-900">
                {isEn ? 'Official Zalo' : 'Zalo Official'}
              </h3>
              <a 
                href={`https://zalo.me/${companyInfo.zalo}`}
                target="_blank"
                rel="noreferrer"
                className="text-xl font-black text-[#0068FF] hover:underline block"
              >
                {isEn ? 'Chat on Zalo' : 'Nhắn tin qua Zalo'}
              </a>
              <p className="text-[11px] text-slate-500">{isEn ? 'Instant chat for quotes & samples' : 'Chat ngay nhận hình ảnh & báo giá'}</p>
            </div>

            {/* Card 3: Đại Lý & B2B */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 text-center space-y-2 shadow-sm hover:border-emerald-600 transition-colors">
              <span className="text-xs uppercase font-extrabold text-emerald-700 tracking-wider block">
                {isEn ? 'Partnership' : 'Hợp Tác Kinh Doanh'}
              </span>
              <h3 className="text-base font-bold text-slate-900">
                {isEn ? 'Dealer & B2B Supply' : 'Đại Lý & Phân Phối'}
              </h3>
              <a 
                href={`mailto:${companyInfo.email}`}
                className="text-sm font-bold text-slate-800 hover:text-[#D9232E] block truncate"
              >
                {companyInfo.email}
              </a>
              <p className="text-[11px] text-slate-500">{isEn ? 'Original wholesale discount terms' : 'Chính sách chiết khấu tận gốc'}</p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Form & Office Locations */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left: Office Locations & Information */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs uppercase font-bold tracking-widest text-[#D9232E] block mb-1">
                  {isEn ? 'Distribution Representation' : 'Đại Diện Phân Phối'}
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 uppercase">
                  {isEn ? 'Chanteclair Vietnam Office' : 'Văn Phòng Chanteclair Việt Nam'}
                </h2>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-600">
                <div className="font-bold text-slate-900">{companyInfo.legalName}</div>
                <div>{isEn ? 'Tax ID' : 'Mã số thuế'} {companyInfo.taxId}</div>
                <div className="p-4 rounded-xl border-2 border-red-100 bg-red-50/30 space-y-1">
                  <div className="flex items-center gap-2 font-bold text-slate-900">
                    <MapPin className="w-4 h-4 text-[#D9232E]" />
                    <span>{isEn ? 'Headquarters (Ho Chi Minh City):' : 'Trụ sở chính (TP. Hồ Chí Minh):'}</span>
                  </div>
                  <p className="pl-6 text-slate-600">{isEn ? companyInfo.addressEn : companyInfo.address}</p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-1">
                  <div className="flex items-center gap-2 font-bold text-slate-900">
                    <Clock className="w-4 h-4 text-amber-600" />
                    <span>{isEn ? 'Office Working Hours:' : 'Giờ làm việc văn phòng:'}</span>
                  </div>
                  <p className="pl-6 text-slate-600">{isEn ? companyInfo.workingHoursEn : companyInfo.workingHours}</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-red-50 border-2 border-red-200 text-xs text-red-900 space-y-1">
                <p className="font-bold text-[#D9232E]">{isEn ? '✓ 24/7 Sales Consultation:' : '✓ Hỗ trợ tư vấn bán hàng 24/7:'}</p>
                <p>{isEn ? 'You can call our hotline anytime, including evenings and weekends.' : 'Quý khách có thể gọi trực tiếp đến số hotline bất cứ lúc nào, kể cả buổi tối và ngày nghỉ.'}</p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2.5">
                <span className="text-xs uppercase font-extrabold text-slate-800 tracking-wider block">
                  {isEn ? 'Official Online Channels:' : 'Kênh Mua Sắm Chính Hãng:'}
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={companyInfo.shopeeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 bg-[#EE4D2D] hover:bg-[#d43f20] text-white font-bold text-xs uppercase tracking-wider py-2.5 px-3 rounded-xl shadow-sm transition-colors"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Shopee</span>
                    <ExternalLink className="w-3 h-3 opacity-80" />
                  </a>
                  <a
                    href={companyInfo.tiktokShopUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 bg-black hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider py-2.5 px-3 rounded-xl shadow-sm transition-colors"
                  >
                    <span>TikTok Shop</span>
                    <ExternalLink className="w-3 h-3 opacity-80" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="lg:col-span-7 bg-white p-8 rounded-2xl border-2 border-slate-200 shadow-md">
              <span className="text-xs uppercase font-extrabold tracking-widest text-[#D9232E] block mb-1">
                {isEn ? 'Connect With Us!' : 'Hãy Kết Nối Cùng Chúng Tôi!'}
              </span>
              <h2 className="text-2xl font-black text-slate-900 mb-6 uppercase">
                {isEn ? 'We Value Your Feedback & Inquiries' : 'Lắng Nghe Mọi Ý Kiến Của Bạn'}
              </h2>

              {submitted ? (
                <div className="p-8 bg-emerald-50 border border-emerald-200 rounded-xl text-center space-y-3 text-emerald-800">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h3 className="text-lg font-bold">{isEn ? 'Thank you for your message!' : 'Cảm ơn bạn đã gửi tin nhắn!'}</h3>
                  <p className="text-xs sm:text-sm text-emerald-700">
                    {isEn ? 'We have received your request.' : 'Chanteclair đã nhận được yêu cầu của bạn.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormData({ name: '', phone: '', email: '', subject: '', message: '' });
                      setSubmitted(false);
                    }}
                    className="mt-4 text-xs font-bold text-[#D9232E] hover:underline"
                  >
                    {isEn ? 'Send another message' : 'Gửi tin nhắn khác'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden"/>
                  <p className="text-xs text-slate-600">{connected
                    ? (isEn ? 'We use your details to respond to your request.' : 'Thông tin của bạn được dùng để liên hệ tư vấn.')
                    : (isEn ? 'The form is unavailable. Please call our hotline.' : 'Biểu mẫu tạm ngưng. Vui lòng gọi hotline.')}</p>
                  {error && <p role="alert" className="text-red-700 text-sm">{error}</p>}
                  {sending && <p role="status" className="text-slate-600 text-xs">{isEn ? 'Sending…' : 'Đang gửi…'}</p>}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-bold uppercase text-slate-700 mb-1">
                        {isEn ? 'Full Name *' : 'Họ và tên *'}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder={isEn ? 'John Doe' : 'Nguyễn Văn A'}
                        maxLength={120} value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 text-base sm:text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#D9232E]"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-bold uppercase text-slate-700 mb-1">
                        {isEn ? 'Phone Number *' : 'Số điện thoại *'}
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        placeholder="0767xxxxxx"
                        maxLength={25} value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 text-base sm:text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#D9232E]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold uppercase text-slate-700 mb-1">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        maxLength={120}
                        placeholder="email@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 text-base sm:text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#D9232E]"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-subject" className="block text-xs font-bold uppercase text-slate-700 mb-1">
                        {isEn ? 'Inquiry Type' : 'Nhu cầu liên hệ'}
                      </label>
                      <select
                        id="contact-subject"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-2.5 text-base sm:text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#D9232E] bg-white"
                      >
                        <option value="">{isEn ? '-- Select purpose --' : '-- Chọn nhu cầu --'}</option>
                        <option value="Retail">{isEn ? 'Family Retail Consultation' : 'Tư vấn mua lẻ cho gia đình'}</option>
                        <option value="Dealer">{isEn ? 'Become a Distributor / Dealer' : 'Đăng ký làm đại lý phân phối'}</option>
                        <option value="B2B">{isEn ? 'Restaurant / Commercial Supply' : 'Báo giá nhà hàng / bếp công nghiệp'}</option>
                        <option value="Other">{isEn ? 'Other inquiry' : 'Nhu cầu khác'}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      {isEn ? 'Message' : 'Nội dung tin nhắn'}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      placeholder={isEn ? 'Enter product inquiry details, quantity, or questions...' : 'Nhập thông tin sản phẩm cần báo giá hoặc câu hỏi của bạn...'}
                      maxLength={1800} value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2.5 text-base sm:text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#D9232E]"
                    />
                  </div>

                  <button
                    type="submit" disabled={sending || !connected} aria-busy={sending}
                    className="bg-[#D9232E] hover:bg-[#B51B24] disabled:opacity-60 disabled:cursor-not-allowed text-white text-xs font-bold uppercase tracking-widest px-8 py-3.5 transition-colors shadow-md shadow-red-500/25 rounded-lg"
                  >
                    {isEn ? 'Send message' : 'Gửi tin nhắn'}
                  </button>
                </form>
              )}

            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
