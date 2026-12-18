import type { Lang } from '../data/languages';
import type { Story } from '../data/stories';
import { t } from '../i18n';

interface Props {
  story: Story;
  lang: Lang;
}

export function StoryCard({ story, lang }: Props) {
  const text = story.text[lang];
  const missing = t('missing', lang);
  return (
    <article aria-label={`${story.place}, ${story.year}`}>
      <p>
        {story.place} · {story.year}
      </p>
      {text ? (
        <>
          <h2>{text.title}</h2>
          <p>{text.body}</p>
        </>
      ) : (
        <p role="note" lang={missing.lang}>
          {missing.text}
        </p>
      )}
    </article>
  );
}
