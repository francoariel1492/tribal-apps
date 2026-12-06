import { useLocation, useNavigate } from 'react-router';
import { type Lang } from '../content/copy';
import { currentSectionId } from '../lib/sections';

export function LanguageSwitcher({ lang, label }: { lang: Lang; label: string }) {
  const navigate = useNavigate();
  const location = useLocation();
  const target: Lang = lang === 'en' ? 'es' : 'en';

  function switchLanguage() {
    const section = currentSectionId();
    const hash = section && section !== 'top' ? `#${section}` : '';
    void navigate({ pathname: `/${target}`, hash }, { replace: location.pathname === `/${target}` });
  }

  return (
    <button
      type="button"
      onClick={switchLanguage}
      lang={target}
      className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm font-medium text-ink transition-colors hover:border-ink"
    >
      {label}
    </button>
  );
}
