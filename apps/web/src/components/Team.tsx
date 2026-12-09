import { type Lang, type SiteCopy } from '../content/copy';
import { team } from '../content/team';
import { Reveal } from './Reveal';

interface TeamProps {
  lang: Lang;
  t: SiteCopy;
}

export function Team({ lang, t }: TeamProps) {
  return (
    <section id="team" className="scroll-mt-20 px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 md:grid-cols-12">
          <Reveal className="text-center md:col-span-5 md:text-left">
            <p className="eyebrow">{t.team.eyebrow}</p>
            <h2 className="section-title mt-4">{t.team.title}</h2>
            <p className="mx-auto mt-6 max-w-md leading-relaxed text-muted md:mx-0">{t.team.remote}</p>
          </Reveal>

          <ul className="grid gap-5 sm:grid-cols-2 md:col-span-7">
            {team.map((member, index) => (
              <li
                key={member.name}
                className="rounded-3xl border border-line bg-surface p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7"
              >
                <Reveal delay={index * 150} className="flex h-full flex-col gap-5 text-center md:text-left">
                  {member.photo ? (
                    <span className="avatar-ring self-center md:self-start">
                      <img
                        src={member.photo}
                        alt={member.photoAlt[lang]}
                        loading="lazy"
                        className="relative aspect-square w-28 rounded-full object-cover"
                      />
                    </span>
                  ) : (
                    <span aria-hidden="true" className="avatar-ring self-center md:self-start">
                      <span                       className="relative flex aspect-square w-28 items-center justify-center rounded-full bg-panel font-display text-3xl text-paper">
                        {member.initials}
                      </span>
                    </span>
                  )}
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight">{member.name}</h3>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-accent">{member.role[lang]}</p>
                    <p className="mt-3 leading-relaxed text-muted">{member.bio[lang]}</p>
                    {member.links.length > 0 && (
                      <ul className="mt-4 flex flex-wrap justify-center gap-4 text-sm md:justify-start">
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
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
