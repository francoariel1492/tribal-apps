import { type Lang, type SiteCopy } from '../content/copy';
import { team } from '../content/team';

interface TeamProps {
  lang: Lang;
  t: SiteCopy;
}

export function Team({ lang, t }: TeamProps) {
  return (
    <section id="team" className="scroll-mt-20 px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow">{t.team.eyebrow}</p>
            <h2 className="section-title mt-4">{t.team.title}</h2>
            <p className="mt-6 max-w-md leading-relaxed text-muted">{t.team.remote}</p>
          </div>

          <ul className="grid gap-10 sm:grid-cols-2 md:col-span-7 md:gap-8">
            {team.map((member) => (
              <li key={member.name} className="flex flex-col gap-5 border-t border-line pt-6">
                {member.photo ? (
                  <img
                    src={member.photo}
                    alt={member.photoAlt[lang]}
                    loading="lazy"
                    className="aspect-square w-28 rounded-2xl object-cover"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex aspect-square w-28 items-center justify-center rounded-2xl bg-panel font-display text-3xl text-paper"
                  >
                    {member.initials}
                  </span>
                )}
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">{member.name}</h3>
                  <p className="mt-1 text-sm font-medium text-accent">{member.role[lang]}</p>
                  <p className="mt-3 leading-relaxed text-muted">{member.bio[lang]}</p>
                  {member.links.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-4 text-sm">
                      {member.links.map((link) => (
                        <li key={link.url}>
                          <a
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link-underline"
                          >
                            {link.label}
                            <span className="sr-only"> ({t.team.linkLabel})</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
