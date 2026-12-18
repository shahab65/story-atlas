import type { Lang } from './data/languages';

const UI: Record<'heading' | 'language' | 'missing', Partial<Record<Lang, string>>> = {
  heading: { en: 'Stories from the past', de: 'Geschichten aus der Vergangenheit', fr: 'Histoires du passé' },
  language: { en: 'Language', de: 'Sprache', fr: 'Langue' },
  missing: { en: 'This story is not available in your language yet.', de: 'Diese Geschichte gibt es noch nicht in deiner Sprache.' },
};

export interface Translation {
  text: string;
  /** The language `text` is actually in: an untranslated string falls back to English. */
  lang: Lang;
}

export function t(key: keyof typeof UI, lang: Lang): Translation {
  const text = UI[key][lang];
  if (text !== undefined) return { text, lang };
  return { text: UI[key].en ?? key, lang: 'en' };
}
