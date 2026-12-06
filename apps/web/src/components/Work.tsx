import { type Lang, type SiteCopy } from '../content/copy';
import { projects } from '../content/projects';

export function Work({ lang, t }: { lang: Lang; t: SiteCopy }) {
  return (
    <section id="work" className="scroll-mt-20 border-t border-line px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow">{t.work.eyebrow}</p>
        <h2 className="section-title mt-4 max-w-2xl">{t.work.title}</h2>

        <div className="mt-16 space-y-24">
          {projects.map((project, index) => (
            <article
              key={project.slug}
              className="grid items-start gap-8 md:grid-cols-12 md:gap-12"
            >
              <div className={index % 2 === 1 ? 'md:order-2 md:col-span-7' : 'md:col-span-7'}>
                {project.screenshot ? (
                  <img
                    src={project.screenshot}
                    alt=""
                    loading="lazy"
                    className="w-full rounded-2xl border border-line object-cover"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex aspect-[4/3] w-full items-end rounded-2xl bg-surface p-6"
                  >
                    <span className="font-display text-3xl text-muted">{project.name}</span>
                  </div>
                )}
              </div>

              <div className={index % 2 === 1 ? 'md:order-1 md:col-span-5' : 'md:col-span-5'}>
                {project.devOnly && (
                  <p className="mb-4 inline-block rounded-full border border-coral px-3 py-1 text-xs text-ink">
                    {t.work.sampleBadge}
                  </p>
                )}
                <h3 className="font-display text-3xl tracking-tight">{project.name}</h3>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  {project.summary[lang]}
                </p>
                <dl className="mt-8 space-y-6 border-t border-line pt-6">
                  <div>
                    <dt className="eyebrow">{t.work.problem}</dt>
                    <dd className="mt-2 text-base leading-relaxed">{project.problem[lang]}</dd>
                  </div>
                  <div>
                    <dt className="eyebrow">{t.work.built}</dt>
                    <dd className="mt-2 text-base leading-relaxed">{project.built[lang]}</dd>
                  </div>
                  {project.outcome && (
                    <div>
                      <dt className="eyebrow">{t.work.outcome}</dt>
                      <dd className="mt-2 text-base leading-relaxed">{project.outcome[lang]}</dd>
                    </div>
                  )}
                </dl>
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost mt-8"
                  >
                    {t.work.visit}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
