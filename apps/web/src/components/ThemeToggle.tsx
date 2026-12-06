import { useEffect, useState } from 'react';
import type { SiteCopy } from '../content/copy';
import {
  applyTheme,
  getCurrentTheme,
  getStoredThemeChoice,
  getSystemTheme,
  storeThemeChoice,
  type Theme,
} from '../lib/theme';

export function ThemeToggle({ t }: { t: SiteCopy }) {
  const [theme, setTheme] = useState<Theme>(() => getCurrentTheme());

  // Follow device changes only until the visitor makes an explicit choice.
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      if (getStoredThemeChoice() !== null) return;
      const next = getSystemTheme();
      applyTheme(next);
      setTheme(next);
    };
    media.addEventListener('change', onChange);
    return () => {
      media.removeEventListener('change', onChange);
    };
  }, []);

  const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark';
  const label = nextTheme === 'dark' ? t.theme.toDark : t.theme.toLight;

  function toggle() {
    applyTheme(nextTheme);
    storeThemeChoice(nextTheme);
    setTheme(nextTheme);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="inline-flex size-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink"
    >
      {theme === 'dark' ? (
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      )}
    </button>
  );
}
