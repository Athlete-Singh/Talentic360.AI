import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import enMessages from '../locales/en.json';

const LOCALE_LOADERS = {
  hi: () => import('../locales/hi.json'),
  mr: () => import('../locales/mr.json'),
  'zh-CN': () => import('../locales/zh-CN.json'),
  de: () => import('../locales/de.json'),
  ru: () => import('../locales/ru.json'),
  ja: () => import('../locales/ja.json')
};

const RTL_CODES = new Set(['ar', 'sd']);
const localeCache = { en: enMessages };

function getNestedValue(obj, path) {
  if (!obj || !path) return undefined;
  const parts = path.split('.');
  let cur = obj;
  for (let i = 0; i < parts.length; i += 1) {
    if (cur == null || typeof cur !== 'object') return undefined;
    cur = cur[parts[i]];
  }
  return typeof cur === 'string' ? cur : undefined;
}

function persistLanguage(code, short) {
  try {
    localStorage.setItem('talentic_lang_code', code);
    localStorage.setItem('talentic_lang_short', short);
    document.cookie = `talentic_lang=${encodeURIComponent(code)}; path=/; max-age=31536000; SameSite=Lax`;
  } catch {
    // ignore storage errors
  }
}

function applyHtmlAttributes(code) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.lang = code || 'en';
  root.dir = RTL_CODES.has(code) ? 'rtl' : 'ltr';
}

const I18nContext = createContext({
  lang: 'en',
  langShort: 'English',
  isSwitching: false,
  t: (key, fallback) => fallback || key,
  setLanguage: async () => {},
  preloadLanguage: () => {}
});

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('talentic_lang_code') || 'en';
    }
    return 'en';
  });

  const [langShort, setLangShort] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('talentic_lang_short') || 'English';
    }
    return 'English';
  });

  const [messages, setMessages] = useState(() => localeCache[lang] || enMessages);
  const [isSwitching, setIsSwitching] = useState(false);

  const loadLocale = useCallback(async (code) => {
    if (localeCache[code]) return localeCache[code];
    const loader = LOCALE_LOADERS[code];
    if (!loader) return enMessages;
    try {
      const mod = await loader();
      const data = mod.default || mod;
      localeCache[code] = data;
      return data;
    } catch {
      return enMessages;
    }
  }, []);

  const preloadLanguage = useCallback(
    (code) => {
      if (code && code !== 'en' && !localeCache[code] && LOCALE_LOADERS[code]) {
        loadLocale(code);
      }
    },
    [loadLocale]
  );

  // Sync initial persisted language on mount
  useEffect(() => {
    applyHtmlAttributes(lang);
    if (lang !== 'en') {
      loadLocale(lang).then((data) => setMessages(data));
    }
  }, [lang, loadLocale]);

  const setLanguage = useCallback(
    async (item) => {
      const nextCode = item?.code || 'en';
      const nextShort = item?.short || 'English';

      if (nextCode === lang && nextShort === langShort) return;

      setIsSwitching(true);
      const nextMessages = await loadLocale(nextCode);

      setTimeout(() => {
        setLang(nextCode);
        setLangShort(nextShort);
        setMessages(nextMessages);
        persistLanguage(nextCode, nextShort);
        applyHtmlAttributes(nextCode);
        setIsSwitching(false);
      }, 90);
    },
    [lang, langShort, loadLocale]
  );

  const t = useCallback(
    (key, fallback) => {
      const translated = getNestedValue(messages, key);
      if (translated !== undefined) return translated;
      const enFallback = getNestedValue(enMessages, key);
      if (enFallback !== undefined) return enFallback;
      return fallback !== undefined ? fallback : key;
    },
    [messages]
  );

  return (
    <I18nContext.Provider
      value={{
        lang,
        langShort,
        isSwitching,
        t,
        setLanguage,
        preloadLanguage
      }}
    >
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}

