import { type SiteCopy } from '../content/copy';
import { LogoMark } from './LogoMark';

export function Footer({ t }: { t: SiteCopy }) {
  return (
    <footer className="border-t border-line px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-center text-sm text-muted md:flex-row md:justify-between md:text-left">
        <div className="flex items-center gap-3 text-ink">
          <LogoMark className="size-7" />
          <span className="font-display text-base">Tribal Apps</span>
        </div>
        <p>{t.footer.tagline}</p>
        <p>
          © {new Date().getFullYear()} Tribal Apps. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
