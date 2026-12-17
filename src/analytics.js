// Public container supplied for Chanteclair. GA4 page views are handled by
// the container on initial load and History API navigation.
const container = 'GTM-KTNRK9J9';
const destination = 'G-2Q645JWZLM';
let started = false;

export function startAnalytics() {
  if (started) return;
  started = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  });
  window.gtag('set', { allow_google_signals:false, allow_ad_personalization_signals:false });
  window.dataLayer.push({ 'gtm.start': Date.now(), event:'gtm.js' });
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtm.js?id=' + container;
  script.onerror = () => { started = false; script.remove(); };
  document.head.append(script);
}

export function trackEvent(name, params) {
  if (started && typeof window.gtag === 'function') {
    window.gtag('event', name, { ...params, send_to:destination });
  }
}
