export const PRIMARY_LANGUAGES = [
  { label: 'English', short: 'English', code: 'en' },
  { label: 'हिन्दी (Hindi)', short: 'हिन्दी', code: 'hi' },
  { label: 'मराठी (Marathi)', short: 'मराठी', code: 'mr' },
  { label: '中文 (Chinese)', short: '中文', code: 'zh-CN' },
  { label: 'Deutsch (German)', short: 'Deutsch', code: 'de' },
  { label: 'Русский (Russian)', short: 'Русский', code: 'ru' },
  { label: '日本語 (Japanese)', short: '日本語', code: 'ja' }
];

export const LANGUAGE_GROUPS = [
  {
    id: 'south',
    label: 'South Indian',
    items: [
      { label: 'தமிழ் (Tamil)', short: 'தமிழ்', code: 'ta' },
      { label: 'తెలుగు (Telugu)', short: 'తెలుగు', code: 'te' },
      { label: 'ಕನ್ನಡ (Kannada)', short: 'ಕನ್ನಡ', code: 'kn' },
      { label: 'മലയാളം (Malayalam)', short: 'മലയാളം', code: 'ml' }
    ]
  },
  {
    id: 'east',
    label: 'East Indian',
    items: [
      { label: 'বাংলা (Bengali)', short: 'বাংলা', code: 'bn' },
      { label: 'ଓଡ଼ିଆ (Odia)', short: 'ଓଡ଼ିଆ', code: 'or' },
      { label: 'অসমীয়া (Assamese)', short: 'অসমীয়া', code: 'as' },
      { label: 'मैथिली (Maithili)', short: 'मैथिली', code: 'mai' },
      { label: 'মণিপুরী (Manipuri / Meitei)', short: 'মণিপুরী', code: 'mni-Mtei' }
    ]
  },
  {
    id: 'west',
    label: 'West Indian',
    items: [
      { label: 'मराठी (Marathi)', short: 'मराठी', code: 'mr' },
      { label: 'ગુજરાતી (Gujarati)', short: 'ગુજરાતી', code: 'gu' },
      { label: 'कोंकणी (Konkani)', short: 'कोंकणी', code: 'gom' },
      { label: 'राजस्थानी (Rajasthani)', short: 'राजस्थानी', code: 'hi' },
      { label: 'सिंधी (Sindhi)', short: 'सिंधी', code: 'sd' }
    ]
  },
  {
    id: 'other',
    label: 'Other',
    items: [
      { label: 'Mandarin Chinese — 中文 (简体)', short: '中文', code: 'zh-CN' },
      { label: 'Arabic — العربية', short: 'العربية', code: 'ar' },
      { label: 'Russian — Русский', short: 'Русский', code: 'ru' },
      { label: 'German — Deutsch', short: 'Deutsch', code: 'de' },
      { label: 'Japanese — 日本語', short: '日本語', code: 'ja' },
      { label: 'Korean — 한국어', short: '한국어', code: 'ko' },
      { label: 'Portuguese — Português', short: 'Português', code: 'pt' },
      { label: 'Indonesian — Bahasa Indonesia', short: 'Indonesia', code: 'id' },
      { label: 'Turkish — Türkçe', short: 'Türkçe', code: 'tr' },
      { label: 'Vietnamese — Tiếng Việt', short: 'Tiếng Việt', code: 'vi' }
    ]
  }
];

function setGoogTransCookie(code) {
  const value = code === 'en' ? '/en/en' : `/en/${code}`;
  document.cookie = `googtrans=${value}; path=/`;
  if (window.location.hostname && window.location.hostname !== 'localhost') {
    document.cookie = `googtrans=${value}; path=/; domain=.${window.location.hostname}`;
  }
}

export function applySiteLanguage(code, attempt = 0) {
  if (typeof document === 'undefined') return;
  const rtl = code === 'ar' || code === 'sd';
  document.documentElement.lang = code || 'en';
  document.documentElement.dir = rtl ? 'rtl' : 'ltr';
  setGoogTransCookie(code);

  const combo = document.querySelector('.goog-te-combo');
  if (combo) {
    combo.value = code;
    combo.dispatchEvent(new Event('change', { bubbles: true }));
    return;
  }

  if (attempt < 15) {
    setTimeout(() => applySiteLanguage(code, attempt + 1), 250);
  }
}

