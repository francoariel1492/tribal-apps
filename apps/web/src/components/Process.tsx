import { type CSSProperties } from 'react';
import { type SiteCopy } from '../content/copy';
import { Reveal } from './Reveal';

export function Process({ t }: { t: SiteCopy }) {
  return (
    <section id="process" className="scroll-mt-20 border-t border-line bg-surface px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto text-center max-w-2xl md:mx-0 md:text-left">
          <p className="eyebrow">{t.process.eyebrow}</p>
          <h2 className="section-title mt-4">{t.process.title}</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">{t.process.intro}</p>
        </Reveal>

        <ol className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {t.process.steps.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 150}>
                <div
                  className="draw-rule h-px bg-ink"
                  style={{ '--delay': `${String(index * 150 + 200)}ms` } as CSSProperties}
                />
                <span className="mt-6 block font-display text-sm tracking-widest text-accent">
                  0{index + 1}
                </span>
                <h3 className="mt-4 text-xl font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{step.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal>
          <p className="mt-16 max-w-2xl border-l-2 border-teal pl-5 text-base leading-relaxed text-muted">
            {t.process.progress}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
