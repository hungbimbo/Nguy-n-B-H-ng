import type { IndustryItem, SiteSettings } from '../types';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let injectedGaId = '';

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(url: string): void {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function upsertJsonLd(data: Record<string, unknown>): void {
  const id = 'structured-data-jsonld';
  let script = document.getElementById(id) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export function syncSeoMetadata(
  settings: SiteSettings,
  industries: IndustryItem[],
  activeIndustry?: IndustryItem | null,
): void {
  const title = activeIndustry ? activeIndustry.seoTitle : settings.seoTitle;
  const description = activeIndustry ? activeIndustry.seoDescription : settings.seoDescription;
  const origin =
    settings.customDomain && settings.domainVerified
      ? `https://${settings.customDomain.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`
      : window.location.origin;
  const canonicalUrl = `${origin}${window.location.pathname}`;
  const ogImage = activeIndustry ? activeIndustry.imageUrl : settings.heroImageUrl;
  const absoluteOgImage = ogImage.startsWith('http') ? ogImage : `${window.location.origin}${ogImage}`;

  document.title = title;
  upsertMeta('name', 'description', description);
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:site_name', settings.brandName);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:image', absoluteOgImage);
  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:image', absoluteOgImage);
  upsertCanonical(canonicalUrl);

  if (activeIndustry) {
    upsertJsonLd({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: activeIndustry.title,
      description: activeIndustry.seoDescription,
      serviceType: activeIndustry.category,
      provider: {
        '@type': 'Person',
        name: settings.brandName,
        email: settings.contactEmail,
        telephone: settings.contactPhone,
      },
      url: canonicalUrl,
    });
  } else {
    upsertJsonLd({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: settings.brandName,
      jobTitle: settings.brandRole,
      description: settings.seoDescription,
      email: settings.contactEmail,
      telephone: settings.contactPhone,
      url: canonicalUrl,
      knowsAbout: industries.map((item) => item.title),
    });
  }
}

export function initGoogleAnalytics(gaMeasurementId?: string): void {
  const cleanId = (gaMeasurementId || '').trim();
  if (!cleanId || !/^G-[A-Z0-9]+$/i.test(cleanId)) {
    return;
  }
  if (injectedGaId === cleanId) {
    return;
  }

  injectedGaId = cleanId;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', cleanId, {
    page_path: window.location.pathname,
  });

  if (!document.querySelector(`script[data-ga-id="${cleanId}"]`)) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(cleanId)}`;
    script.dataset.gaId = cleanId;
    document.head.appendChild(script);
  }
}

export function trackPageView(gaMeasurementId: string | undefined, path: string, title: string): void {
  const cleanId = (gaMeasurementId || '').trim();
  if (!cleanId || !window.gtag) return;
  window.gtag('config', cleanId, {
    page_path: path,
    page_title: title,
  });
}

export function trackAnalyticsEvent(
  gaMeasurementId: string | undefined,
  eventName: string,
  params: Record<string, string | number | boolean>,
): void {
  const cleanId = (gaMeasurementId || '').trim();
  if (!cleanId || !window.gtag) return;
  window.gtag('event', eventName, params);
}
