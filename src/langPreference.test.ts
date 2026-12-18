import { browserLang } from './langPreference';

describe('browserLang', () => {
  it('matches a supported language exactly or by its base language', () => {
    expect(browserLang(['fr'])).toBe('fr');
    expect(browserLang(['de-AT'])).toBe('de');
    expect(browserLang(['EN-gb'])).toBe('en');
  });

  it('maps Traditional Chinese tags to zh-Hant', () => {
    expect(browserLang(['zh-TW'])).toBe('zh-Hant');
    expect(browserLang(['zh-HK'])).toBe('zh-Hant');
    expect(browserLang(['zh-MO'])).toBe('zh-Hant');
    expect(browserLang(['zh-Hant'])).toBe('zh-Hant');
    expect(browserLang(['zh-Hant-TW'])).toBe('zh-Hant');
  });

  it('treats Simplified and plain Chinese as unsupported', () => {
    expect(browserLang(['zh-CN'])).toBeUndefined();
    expect(browserLang(['zh'])).toBeUndefined();
    expect(browserLang(['zh-Hans-CN'])).toBeUndefined();
  });

  it('returns the first supported language in the browser order', () => {
    expect(browserLang(['pt-BR', 'zh-CN', 'ja-JP', 'de'])).toBe('ja');
  });

  it('returns undefined when nothing is supported', () => {
    expect(browserLang(['pt-BR', 'nl'])).toBeUndefined();
    expect(browserLang([])).toBeUndefined();
  });
});
