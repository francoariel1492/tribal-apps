import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router';
import { type Lang, type SiteCopy } from '../content/copy';
import { LanguageSwitcher } from './LanguageSwitcher';
import { LogoMark } from './LogoMark';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  lang: Lang;
  t: SiteCopy;
  hasWork: boolean;
}

export function Header({ lang, t, hasWork }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  const links = [
    ...(hasWork ? [{ id: 'work', label: t.nav.work }] : []),
    { id: 'reviews', label: t.nav.reviews },
    { id: 'services', label: t.nav.services },
    { id: 'process', label: t.nav.process },
    { id: 'team', label: t.nav.team },
  ];

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur supports-[backdrop-filter]:bg-paper/75">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          to={`/${lang}`}
          aria-label={t.nav.home}
          className="flex items-center gap-2.5 rounded-md text-ink"
          onClick={closeMenu}
        >
          <LogoMark className="h-7 w-auto" />
          <span className="text-base font-semibold tracking-tight">Tribal Apps</span>
        </Link>

        <nav aria-label={t.nav.menu} className="hidden lg:block">
          <ul className="flex items-center gap-7 text-sm text-muted">
            {links.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className="nav-link transition-colors hover:text-ink">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden lg:block">
            <LanguageSwitcher lang={lang} label={t.switchLanguage} />
          </div>
          <ThemeToggle t={t} />
          <a href="#contact" className="btn-primary hidden min-h-11 px-5 lg:inline-flex">
            {t.nav.contact}
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-line text-ink lg:hidden"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label={t.nav.menu}
            onClick={() => {
              setMenuOpen((open) => !open);
            }}
          >
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id={menuId}
          aria-label={t.nav.menu}
          className="border-t border-line bg-paper px-5 pb-6 pt-2 lg:hidden"
        >
          <ul className="flex flex-col text-center">
            {links.map((link) => (
              <li key={link.id} className="border-b border-line">
                <a
                  href={`#${link.id}`}
                  onClick={closeMenu}
                  className="flex min-h-12 items-center justify-center text-lg text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="border-b border-line">
              <a
                href="#contact"
                onClick={closeMenu}
                className="flex min-h-12 items-center justify-center text-lg text-ink"
              >
                {t.nav.contact}
              </a>
            </li>
          </ul>
          <div className="mt-5 flex items-center justify-center gap-3">
            <LanguageSwitcher lang={lang} label={t.switchLanguage} />
          </div>
        </nav>
      )}
    </header>
  );
}
