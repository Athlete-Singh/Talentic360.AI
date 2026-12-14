import { useEffect } from 'react';
import { useI18n } from '../i18n/I18nContext';

export const PAGE_TO_PATH = {
  home: '/',
  about: '/about',
  portfolio: '/portfolio',
  director: '/director',
  solutions: '/solutions',
  staffing: '/staffing',
  industries: '/industries',
  career: '/career',
  insights: '/insights',
  contact: '/contact',
  help: '/help',
  candidate: '/candidate',
  client: '/client'
};

const PATH_TO_PAGE = Object.fromEntries(
  Object.entries(PAGE_TO_PATH).map(([page, path]) => [path, page])
);

export function getPageFromPathname(pathname) {
  const normalized = (pathname || '/').replace(/\/+$/, '') || '/';
  return PATH_TO_PAGE[normalized] || 'not-found';
}

const HREFLANG_CODES = ['en', 'hi', 'mr', 'zh-CN', 'de', 'ru', 'ja'];

function upsertMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href, extraAttrs = {}) {
  const selectorParts = [`link[rel="${rel}"]`];
  Object.entries(extraAttrs).forEach(([k, v]) => {
    selectorParts.push(`[${k}="${v}"]`);
  });
  let el = document.head.querySelector(selectorParts.join(''));
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    Object.entries(extraAttrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function usePageSeo(activePage) {
  const { t, lang } = useI18n();

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const metaKey = activePage === 'not-found' ? 'notFound' : activePage;
    const title = t(`meta.${metaKey}.title`, 'TALENTIC 360.AI | Market Leader in Training & Apprenticeship Programs');
    const description = t(
      `meta.${metaKey}.description`,
      'TALENTIC 360.AI LLP - Transforming talent through innovative training & apprenticeship programs across academic, vocational, corporate, and government sectors.'
    );

    const origin = window.location.origin || 'https://talentic360.ai';
    const path = PAGE_TO_PATH[activePage] || window.location.pathname || '/';
    const canonicalUrl = `${origin}${path}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    upsertLink('canonical', canonicalUrl);
    upsertLink('alternate', canonicalUrl, { hreflang: 'x-default' });
    HREFLANG_CODES.forEach((code) => {
      upsertLink('alternate', canonicalUrl, { hreflang: code });
    });
  }, [activePage, lang, t]);
}

