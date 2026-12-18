import { LANGUAGES, type Lang } from '../data/languages';
import { t } from '../i18n';

interface Props {
  lang: Lang;
  onChange: (lang: Lang) => void;
}

export function LanguageSwitcher({ lang, onChange }: Props) {
  const label = t('language', lang);
  return (
    <label>
      <span lang={label.lang}>{label.text}</span>{' '}
      <select value={lang} onChange={(e) => onChange(e.target.value as Lang)}>
        {Object.entries(LANGUAGES).map(([code, name]) => (
          <option key={code} value={code} lang={code}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );
}
