import type { Lang } from './data/languages';

const UI: Record<'heading' | 'language' | 'missing', Partial<Record<Lang, string>>> = {
  heading: { en: 'Stories from the past', de: 'Geschichten aus der Vergangenheit', fr: 'Histoires du passé' },
  language: { en: 'Language', de: 'Sprache', fr: 'Langue' },
  missing: { en: 'This story is not available in your language yet.', de: 'Diese Geschichte gibt es noch nicht in deiner Sprache.' },
};

export function t(key: keyof typeof UI, lang: Lang): string {
  return UI[key][lang] ?? UI[key].en ?? key;
}
