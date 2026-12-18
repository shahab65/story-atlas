import { useState } from 'react';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { StoryCard } from './components/StoryCard';
import type { Lang } from './data/languages';
import { STORIES } from './data/stories';
import { t } from './i18n';
import { initialLang, saveLang } from './langPreference';

export function App() {
  const [lang, setLang] = useState<Lang>(initialLang);

  function chooseLang(next: Lang) {
    setLang(next);
    saveLang(next);
  }

  return (
    <main>
      <h1>{t('heading', lang)}</h1>
      <LanguageSwitcher lang={lang} onChange={chooseLang} />
      {STORIES.map((story) => (
        <StoryCard key={story.id} story={story} lang={lang} />
      ))}
    </main>
  );
}
