import { useEffect } from 'react';
import { Navigate, useLocation, useParams } from 'react-router';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { Process } from '../components/Process';
import { Reviews } from '../components/Reviews';
import { Services } from '../components/Services';
import { Team } from '../components/Team';
import { Ticker } from '../components/Ticker';
import { Work } from '../components/Work';
import { copy, isLang, type Lang } from '../content/copy';
import { projects } from '../content/projects';

export function LocalePage() {
  const { lang: rawLang } = useParams();
  const location = useLocation();
  const lang: Lang | null = isLang(rawLang) ? rawLang : null;

  useEffect(() => {
    if (!lang) return;
    const t = copy[lang];
    document.documentElement.lang = lang;
    document.title = t.documentTitle;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = t.metaDescription;
  }, [lang]);

  // Keep the reader on the same section after a language switch or a direct #hash visit.
  useEffect(() => {
    if (!location.hash) return;
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    target?.scrollIntoView({ block: 'start' });
  }, [lang, location.hash]);

  if (!lang) return <Navigate to="/en" replace />;

  const t = copy[lang];
  const hasWork = projects.length > 0;

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
      >
        {t.nav.skip}
      </a>
      <Header lang={lang} t={t} hasWork={hasWork} />
      <main id="main" className="flex-1">
        <Hero lang={lang} t={t} hasWork={hasWork} />
        <Ticker t={t} />
        {hasWork && <Work lang={lang} t={t} />}
        <Reviews t={t} />
        <Services t={t} />
        <Process t={t} />
        <Team lang={lang} t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
    </div>
  );
}
