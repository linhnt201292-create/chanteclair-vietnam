import { trackEvent } from '../analytics';
import { useRef, useState } from 'react';

const endpoint = import.meta.env.VITE_LEADS_URL || 'https://script.google.com/macros/s/AKfycbzn9B9yHdsjiLLQr01J1Od1sML6X54w79XICHa3WMOHBn_ReBeedk3YYP3xfQItkE61/exec';
export const connected = /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(endpoint);

export function useLead(form, en, product) {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const attempt = useRef({});
  async function handleSubmit(event) {
    event.preventDefault();
    if (sending || !connected) return;
    const payload = {
      name:form.name.trim(), phone:form.phone.replace(/[\s().-]/g,''),
      email:form.email?.trim() || '', subject:form.subject || 'Other',
      message:(form.note || form.message || '').trim(), product:product?.title || '',
      website:event.currentTarget.elements.website?.value || ''
    };
    if (!payload.name || !/^\+?\d{8,15}$/.test(payload.phone)) {
      setError(en ? 'Check your name and phone number.' : 'Vui lòng kiểm tra họ tên và số điện thoại.');
      return;
    }
    setError('');
    const key = JSON.stringify(payload);
    if (attempt.current.key !== key) attempt.current = { key, id:crypto.randomUUID() };
    const id = attempt.current.id;
    setSending(true);
    try {
      const response = await fetch(endpoint, {
        method:'POST', credentials:'omit', referrerPolicy:'no-referrer',
        body:JSON.stringify({...payload,id}), signal:AbortSignal.timeout(20000)
      });
      if (!response.ok) throw new Error();
      const result = await response.json();
      if (result.ok !== true || result.id !== id) throw new Error();
      setSubmitted(true);
      attempt.current = {};
      trackEvent('generate_lead',{method:product ? 'product' : (form.subject === 'Dealer' ? 'wholesale' : 'contact')});
    } catch {
      setError(en ? 'Cannot confirm receipt. Retry or call our hotline.' : 'Chưa xác nhận được yêu cầu. Bạn thử lại hoặc gọi hotline nhé.');
    } finally {
      setSending(false);
    }
  }
  return {submitted,setSubmitted,sending,error,handleSubmit};
}
