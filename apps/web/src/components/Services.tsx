import { type SiteCopy } from '../content/copy';
import { Reveal } from './Reveal';

export function Services({ t }: { t: SiteCopy }) {
  return (
    <section id="services" className="scroll-mt-20 px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 md:grid-cols-12">
          <Reveal className="text-center md:col-span-4 md:text-left">
            <p className="eyebrow">{t.services.eyebrow}</p>
            <h2 className="section-title mt-4">{t.services.title}</h2>
          </Reveal>
          <ul className="md:col-span-8">
            {t.services.items.map((item, index) => (
              <li
                key={item.title}
                onPointerMove={(event) => {
                  const rect = event.currentTarget.getBoundingClientRect();
                  event.currentTarget.style.setProperty('--mx', `${String(event.clientX - rect.left)}px`);
                  event.currentTarget.style.setProperty('--my', `${String(event.clientY - rect.top)}px`);
                }}
                className="spotlight border-t border-line py-8 first:border-t-0 first:pt-0"
              >
                <Reveal
                  delay={index * 120}
                  className="grid grid-cols-[2.5rem_1fr] gap-4 sm:grid-cols-[3rem_1fr] sm:gap-6"
                >
                  <span className="font-display text-2xl text-accent">0{index + 1}</span>
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight">{item.title}</h3>
                    <p className="mt-2 max-w-xl text-base leading-relaxed text-muted">
                      {item.description}
                    </p>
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
