import logo from '../assets/logo-full.png';
import { type Lang, type SiteCopy } from '../content/copy';

interface HeroProps {
  lang: Lang;
  t: SiteCopy;
  hasWork: boolean;
}

export function Hero({ t, hasWork }: HeroProps) {
  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-14 pt-10 sm:px-8 md:grid-cols-12 md:gap-10 md:pb-28 md:pt-24">
        <div className="animate-rise text-center md:col-span-7 md:text-left">
          <p className="eyebrow flex flex-col items-center gap-3 text-center md:flex-row md:justify-start md:text-left">
            <span aria-hidden="true" className="live-dot" />
            {t.hero.eyebrow}
          </p>
          <h1 className="mt-6 font-display text-5xl leading-[1.02] tracking-tight text-balance sm:text-6xl lg:text-7xl">
            {t.hero.headline}
          </h1>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted sm:text-xl md:mx-0">
            {t.hero.description}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3 md:justify-start">
            <a href="#contact" className="btn-primary">
              {t.hero.primaryCta}
            </a>
            {hasWork && (
              <a href="#work" className="btn-ghost">
                {t.hero.secondaryCta}
              </a>
            )}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[20rem] sm:max-w-sm md:col-span-5 md:max-w-none md:translate-y-10">
          <div className="animate-rise relative overflow-hidden rounded-[2rem] bg-panel shadow-2xl shadow-black/10 [animation-delay:150ms]">
            <img
              src={logo}
              alt={t.hero.imageAlt}
              width={570}
              height={470}
              className="aspect-[6/5] w-full object-cover"
            />
            <span aria-hidden="true" className="scan-line" />
          </div>
          <span
            aria-hidden="true"
            className="animate-drift absolute -left-6 -top-6 size-16 rounded-full border-[6px] border-teal opacity-80 sm:size-20"
          />
          <span
            aria-hidden="true"
            className="animate-drift absolute -bottom-5 right-8 size-10 rounded-full bg-coral [animation-delay:-3s]"
          />
        </div>
      </div>
      <div aria-hidden="true" className="mx-auto h-px max-w-6xl bg-line" />
    </section>
  );
}
