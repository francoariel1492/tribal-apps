import { type SiteCopy } from '../content/copy';

export function Process({ t }: { t: SiteCopy }) {
  return (
    <section id="process" className="scroll-mt-20 border-t border-line bg-surface px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="eyebrow">{t.process.eyebrow}</p>
          <h2 className="section-title mt-4">{t.process.title}</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">{t.process.intro}</p>
        </div>

        <ol className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {t.process.steps.map((step, index) => (
            <li key={step.title} className="relative border-t border-ink pt-6">
              <span className="font-display text-sm tracking-widest text-accent">
                0{index + 1}
              </span>
              <h3 className="mt-4 text-xl font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{step.description}</p>
            </li>
          ))}
        </ol>

        <p className="mt-16 max-w-2xl border-l-2 border-teal pl-5 text-base leading-relaxed text-muted">
          {t.process.progress}
        </p>
      </div>
    </section>
  );
}
