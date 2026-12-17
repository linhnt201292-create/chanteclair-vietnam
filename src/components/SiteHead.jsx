import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { metadata, paths } from '../data/pages';

import { startAnalytics, trackEvent } from '../analytics';

function trackChannel(event) {
  const link = event.target.closest('a');
  if (!link) return;
  const channel = link.protocol === 'tel:' ? 'phone' : {
    'zalo.me':'zalo', 'vn.shp.ee':'shopee', 'vt.tiktok.com':'tiktok'
  }[link.hostname];
  if (channel) trackEvent('contact_click', { channel });
}

export default function SiteHead() {
  const { pathname } = useLocation();
  const { language } = useLanguage();
  const en = language === 'en';
  const path = pathname.replace(/\/$/,'') || '/';
  useEffect(() => {
    const { title, description, image } = metadata(path, language);
    document.documentElement.lang = language;
    document.title = title;
    const base = import.meta.env.VITE_SITE_URL || 'https://chanteclair.com.vn';
    const root = base.replace(/\/+$/,'') + '/';
    const url = root + (paths.includes(path) && path !== '/' ? path.slice(1) + '/' : '');
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = url;
    const fields = { description, 'og:title':title, 'og:description':description, 'og:image':root+image,
      'og:url':url, 'og:locale':en ? 'en_US':'vi_VN', 'twitter:title':title, 'twitter:description':description, 'twitter:image':root+image };
    for (const [key,value] of Object.entries(fields)) {
      const tag = document.querySelector(`meta[name="${key}"], meta[property="${key}"]`);
      if (tag) tag.content = value;
    }
    if (!paths.includes(path)) return;
    startAnalytics();
    document.addEventListener('click',trackChannel);
    return () => document.removeEventListener('click',trackChannel);
  }, [path,language]);

  return null;
}
