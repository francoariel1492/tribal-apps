import { type CSSProperties } from 'react';
import { type SiteCopy } from '../content/copy';
import { Reveal } from './Reveal';

export function Process({ t }: { t: SiteCopy }) {
  return (
    <section id="process" className="scroll-mt-20 border-t border-line bg-surface px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center md:mx-0 md:text-left">
          <p className="eyebrow">{t.process.eyebrow}</p>
          <h2 className="section-title mt-4">{t.process.title}</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">{t.process.intro}</p>
        </Reveal>

        <ol className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {t.process.steps.map((step, index) => (
            <li key={step.title} className="text-center md:text-left">
              <Reveal delay={index * 150}>
                <div
                  className="draw-rule mx-auto h-px w-20 bg-ink md:mx-0 md:w-full"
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
          <p className="mx-auto mt-16 max-w-2xl border-t-2 border-teal pt-5 text-center text-base leading-relaxed text-muted md:mx-0 md:border-l-2 md:border-t-0 md:pl-5 md:pt-0 md:text-left">
            {t.process.progress}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
