import { useState } from 'react';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { StoryCard } from './components/StoryCard';
import { DEFAULT_LANG, type Lang } from './data/languages';
import { STORIES } from './data/stories';
import { t } from './i18n';

export function App() {
  const [lang, setLang] = useState<Lang>(DEFAULT_LANG);

  return (
    <main>
      <h1>{t('heading', lang)}</h1>
      <LanguageSwitcher lang={lang} onChange={setLang} />
      {STORIES.map((story) => (
        <StoryCard key={story.id} story={story} lang={lang} />
      ))}
    </main>
  );
}
