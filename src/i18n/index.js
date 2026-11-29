import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './en.json';
import ur from './ur.json';
import urLatn from './ur-Latn.json';

export const SUPPORTED_LANGUAGES = ['ur', 'en', 'ur-Latn'];
const STORAGE_KEY = 'kaam_pakka_lang';

function getInitialLanguage() {
  if (typeof window === 'undefined') return 'ur';
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return SUPPORTED_LANGUAGES.includes(saved) ? saved : 'ur';
}

export function applyDocumentDirection(lng) {
  if (typeof document === 'undefined') return;
  const isRtl = lng === 'ur';
  document.documentElement.lang = lng;
  document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
}

const initialLanguage = getInitialLanguage();
applyDocumentDirection(initialLanguage);

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ur: { translation: ur },
    'ur-Latn': { translation: urLatn },
  },
  lng: initialLanguage,
  fallbackLng: 'ur',
  interpolation: {
    escapeValue: false,
  },
});

i18n.on('languageChanged', (lng) => {
  applyDocumentDirection(lng);
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, lng);
  }
});

export default i18n;
