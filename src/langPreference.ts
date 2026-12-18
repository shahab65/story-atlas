import { DEFAULT_LANG, isLang, type Lang } from './data/languages';

const STORAGE_KEY = 'story-atlas.lang';

const TRADITIONAL_CHINESE_REGIONS = new Set(['tw', 'hk', 'mo']);

/** The reader's saved language, or undefined when none is saved, it is unsupported, or storage is blocked. */
export function loadLang(): Lang | undefined {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return isLang(saved) ? saved : undefined;
  } catch {
    return undefined;
  }
}

/** Saves the reader's choice. Blocked storage is ignored: the app still works, it just won't remember. */
export function saveLang(lang: Lang): void {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Storage unavailable (e.g. some private modes).
  }
}

/** Maps one BCP 47 tag to a supported language, if any. */
function matchTag(tag: string): Lang | undefined {
  const [base, ...rest] = tag.toLowerCase().split('-');
  if (base === 'zh') {
    // Only Traditional Chinese is supported; Simplified and plain `zh` are not.
    const subtags = new Set(rest);
    const traditional =
      subtags.has('hant') || (!subtags.has('hans') && rest.some((s) => TRADITIONAL_CHINESE_REGIONS.has(s)));
    return traditional ? 'zh-Hant' : undefined;
  }
  return isLang(base) ? base : undefined;
}

/** The first supported language in the browser's preference order. */
export function browserLang(languages: readonly string[]): Lang | undefined {
  for (const tag of languages) {
    const lang = matchTag(tag);
    if (lang) return lang;
  }
  return undefined;
}

/** Saved choice → browser language → English. */
export function initialLang(): Lang {
  const languages = typeof navigator === 'undefined' ? [] : navigator.languages ?? [navigator.language];
  return loadLang() ?? browserLang(languages) ?? DEFAULT_LANG;
}
