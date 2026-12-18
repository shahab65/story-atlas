export const LANGUAGES = {
  en: 'English',
  de: 'Deutsch',
  fr: 'Français',
  es: 'Español',
  it: 'Italiano',
  ja: '日本語',
  ko: '한국어',
  'zh-Hant': '繁體中文',
} as const;

export type Lang = keyof typeof LANGUAGES;

export const DEFAULT_LANG: Lang = 'en';

export function isLang(value: unknown): value is Lang {
  // Own keys only: `in` also accepts inherited names like "constructor".
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(LANGUAGES, value);
}
