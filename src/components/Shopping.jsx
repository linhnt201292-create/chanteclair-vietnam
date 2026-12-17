import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Copy, ExternalLink, X, Check, ArrowRight } from 'lucide-react';
import { connected, useLead } from './useLead';
import { companyInfo } from '../data/company';
import { useLanguage } from '../context/LanguageContext';

export function Sheet({ title, close, children, side = false }) {
  const { language } = useLanguage();
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog ref={ref} aria-label={title} className={side ? 'shop-sheet menu-sheet' : 'shop-sheet'}
      onCancel={close} onClick={event => { if (event.target === ref.current) close(); }}>
      <div className="p-4 sm:p-6">
        <div className="flex items-center justify-between mb-4 text-blue-950">
          <h2 className="font-bold text-lg">{title}</h2>
          <button aria-label={language === 'en' ? 'Close' : 'Đóng'} className="p-2 bg-slate-100 rounded-full" onClick={close}><X size={20}/></button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

function CopyText({ text, label }) {
  const { language } = useLanguage();
  const en = language === 'en';
  const [status, setStatus] = useState('');
  useEffect(() => setStatus(''), [text]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('ok');
    } catch {
      setStatus('manual');
    }
  }
  return <>
    <button type="button" className="flex items-center justify-center gap-2 text-sm font-semibold text-blue-900 py-3 w-full" onClick={copy}>
      <Copy size={15}/>{label}
    </button>
    <div role="status" className="text-center text-xs text-slate-700">
      {status === 'ok' && (en ? 'Copied' : 'Đã sao chép')}
      {status === 'manual' && <textarea readOnly aria-label={label} className="w-full border p-2 text-base" value={text} onFocus={e => e.target.select()} />}
    </div>
  </>;
}

export function ShopLinks({ product, compact = false }) {
  const en = useLanguage().language === 'en';
  return <div className="shop-links">
    {Number.isFinite(product?.priceVnd) && <p className="font-bold text-red-700">
      {new Intl.NumberFormat(en ? 'en-US' : 'vi-VN', { style:'currency', currency:'VND' }).format(product.priceVnd)}
    </p>}
    {product && !compact && <CopyText text={product.title} label={en ? 'Copy name to search in store' : 'Sao chép tên để tìm trong shop'}/>}
    <div className="grid grid-cols-2 gap-2">
      <a href={product?.shopeeUrl || companyInfo.shopeeUrl} target="_blank" rel="noopener noreferrer">Shopee <ExternalLink size={14}/></a>
      <a href={product?.tiktokShopUrl || companyInfo.tiktokShopUrl} target="_blank" rel="noopener noreferrer">TikTok Shop <ExternalLink size={14}/></a>
    </div>
  </div>;
}

export function Inquiry({ product, wholesale = false }) {
  const en = useLanguage().language === 'en';
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState('');
  const [needs, setNeeds] = useState('');
  const message = [
    area.trim() ? (en ? `City / province: ${area.trim()}` : `Tỉnh/TP: ${area.trim()}`) : '',
    needs.trim(),
  ].filter(Boolean).join('\n');
  const { submitted, setSubmitted, sending, error, handleSubmit } = useLead(
    { name, phone, subject: wholesale ? 'Dealer' : 'Retail', message },
    en,
    product
  );

  const resetForm = () => {
    setName('');
    setPhone('');
    setArea('');
    setNeeds('');
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div role="status" className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 text-center space-y-2 text-emerald-800 animate-fadeIn">
        <Check className="w-8 h-8 text-emerald-600 mx-auto" />
        <p className="text-sm font-bold">
          {en ? 'We have received your wholesale quote request.' : 'Chanteclair đã nhận được yêu cầu báo giá của bạn.'}
        </p>
        <p className="text-xs text-emerald-700">
          {en ? 'Our sales team has been notified automatically and will contact you shortly.' : 'Đội ngũ kinh doanh sẽ tự động nhận thông báo và liên hệ lại sớm nhất.'}
        </p>
        <button
          type="button"
          onClick={resetForm}
          className="mt-2 inline-block text-xs font-bold text-[#D9232E] hover:underline"
        >
          {en ? 'Send another request' : 'Gửi yêu cầu khác'}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 text-sm text-slate-700">
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <p className="text-xs text-slate-600">
        {connected
          ? (en ? 'Leave your details below — our team will receive an instant notification and contact you.' : 'Để lại thông tin bên dưới — hệ thống sẽ tự động gửi thông báo tới đội ngũ kinh doanh để liên hệ lại bạn.')
          : (en ? 'Form unavailable. Please call our hotline.' : 'Biểu mẫu tạm ngưng. Bạn vui lòng gọi hotline.')}
      </p>
      {error && <p role="alert" className="text-red-700 text-sm font-medium">{error}</p>}
      {sending && <p role="status" className="text-slate-600 text-xs">{en ? 'Sending…' : 'Đang gửi…'}</p>}
      <div className="space-y-1">
        <label htmlFor="inquiry-name" className="block text-xs font-semibold text-slate-700">
          {en ? 'Store or contact name *' : 'Tên cửa hàng hoặc người liên hệ *'}
        </label>
        <input
          id="inquiry-name"
          type="text"
          required
          autoComplete="name"
          maxLength={120}
          placeholder={en ? 'Store or contact name' : 'Tên cửa hàng hoặc người liên hệ'}
          value={name}
          onChange={e => setName(e.target.value)}
          className="block rounded-xl border border-slate-200 p-3 text-base w-full focus:outline-none focus:border-[#D31027] focus:ring-1 focus:ring-[#D31027]"
        />
      </div>
      <div className="space-y-1">
        <label htmlFor="inquiry-phone" className="block text-xs font-semibold text-slate-700">
          {en ? 'Phone number *' : 'Số điện thoại liên hệ *'}
        </label>
        <input
          id="inquiry-phone"
          type="tel"
          required
          autoComplete="tel"
          maxLength={25}
          placeholder="0767xxxxxx"
          value={phone}
          onChange={e => setPhone(e.target.value)}
          className="block rounded-xl border border-slate-200 p-3 text-base w-full focus:outline-none focus:border-[#D31027] focus:ring-1 focus:ring-[#D31027]"
        />
      </div>
      <div className="space-y-1">
        <label htmlFor="inquiry-area" className="block text-xs font-semibold text-slate-700">
          {en ? 'City / province' : 'Tỉnh, thành phố'}
        </label>
        <input
          id="inquiry-area"
          type="text"
          maxLength={120}
          placeholder={en ? 'Ho Chi Minh City, Hanoi...' : 'TP. Hồ Chí Minh, Hà Nội...'}
          value={area}
          onChange={e => setArea(e.target.value)}
          className="block rounded-xl border border-slate-200 p-3 text-base w-full focus:outline-none focus:border-[#D31027] focus:ring-1 focus:ring-[#D31027]"
        />
      </div>
      <div className="space-y-1">
        <label htmlFor="inquiry-needs" className="block text-xs font-semibold text-slate-700">
          {en ? 'Products and estimated quantities' : 'Sản phẩm và số lượng dự kiến'}
        </label>
        <textarea
          id="inquiry-needs"
          rows={3}
          maxLength={1000}
          placeholder={en ? 'Products and estimated quantities...' : 'Ví dụ: 5 thùng xịt dầu mỡ Marseille, 3 thùng nước giặt...'}
          value={needs}
          onChange={e => setNeeds(e.target.value)}
          className="block rounded-xl border border-slate-200 p-3 text-base w-full focus:outline-none focus:border-[#D31027] focus:ring-1 focus:ring-[#D31027]"
        />
      </div>
      <button
        type="submit"
        disabled={sending || !connected}
        aria-busy={sending}
        className="w-full bg-[#0A3B8B] hover:bg-[#002D72] disabled:opacity-60 disabled:cursor-not-allowed text-white text-base font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-sm"
      >
        <span>{en ? 'Send wholesale request' : 'Gửi yêu cầu báo giá'}</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}

export function Compare({ items, close, onOpenContact }) {
  const en = useLanguage().language === 'en';
  const rows = [
    [en ? 'Size' : 'Quy cách', 'volume', (p) => p.volume || p.capacity || '—'],
    [en ? 'Scent' : 'Mùi hương', 'scent', (p) => p.scent || '—'],
    [en ? 'Uses' : 'Công dụng', 'shortDesc', (p) => p.shortDesc || '—'],
  ];
  return <Sheet title={en ? 'Compare products' : 'So sánh sản phẩm'} close={close}>
    <div className="grid grid-cols-2 gap-3">
      {items.map(p => <Link key={p.id} to={`/product/${p.id}`} onClick={close} className="text-sm text-blue-950 hover:text-[#D9232E]">
        <img className="h-32 w-full object-contain mb-3" src={p.image} alt=""/>
        <strong>{p.title}</strong>
      </Link>)}
    </div>
    {rows.map(([label, key, getValue]) =>
      <div key={key} className="border-t mt-3 pt-2 text-sm">
        <h3 className="font-bold text-slate-600 mb-1">{label}</h3>
        <div className="grid grid-cols-2 gap-3">{items.map(p => <p key={p.id}>{getValue(p)}</p>)}</div>
      </div>)}
    <div className="grid grid-cols-2 gap-3 border-t mt-4 pt-4">
      {items.map(p => (
        <div key={p.id} className="flex flex-col gap-2">
          {onOpenContact && (
            <button
              type="button"
              onClick={() => { close(); onOpenContact(p); }}
              className="w-full bg-[#D9232E] hover:bg-[#B51B24] text-white text-xs font-bold py-2.5 px-2 rounded-lg transition-colors"
            >
              {en ? 'Order & inquire' : 'Liên hệ đặt hàng'}
            </button>
          )}
          <Link
            to={`/product/${p.id}`}
            onClick={close}
            className="text-center text-xs font-bold text-[#16387C] hover:text-[#D9232E] py-1"
          >
            {en ? 'View Details →' : 'Xem chi tiết →'}
          </Link>
        </div>
      ))}
    </div>
  </Sheet>;
}
