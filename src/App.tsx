import { useEffect, useState } from 'react';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { StoryCard } from './components/StoryCard';
import type { Lang } from './data/languages';
import { STORIES } from './data/stories';
import { t } from './i18n';
import { initialLang, saveLang } from './langPreference';

export function App() {
  const [lang, setLang] = useState<Lang>(initialLang);
  const heading = t('heading', lang);

  // Screen readers pick their voice from <html lang>; index.html ships "en".
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function chooseLang(next: Lang) {
    setLang(next);
    saveLang(next);
  }

  return (
    <main>
      <h1 lang={heading.lang}>{heading.text}</h1>
      <LanguageSwitcher lang={lang} onChange={chooseLang} />
      {STORIES.map((story) => (
        <StoryCard key={story.id} story={story} lang={lang} />
      ))}
    </main>
  );
}
