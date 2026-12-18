import { LANGUAGES, type Lang } from '../data/languages';
import { t } from '../i18n';

interface Props {
  lang: Lang;
  onChange: (lang: Lang) => void;
}

export function LanguageSwitcher({ lang, onChange }: Props) {
  return (
    <label>
      {t('language', lang)}{' '}
      <select value={lang} onChange={(e) => onChange(e.target.value as Lang)}>
        {Object.entries(LANGUAGES).map(([code, name]) => (
          <option key={code} value={code}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );
}
