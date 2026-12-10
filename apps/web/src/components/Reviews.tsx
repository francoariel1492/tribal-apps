import { useState } from 'react';
import { type SiteCopy } from '../content/copy';
import { reviews } from '../content/reviews';
import { Reveal } from './Reveal';

export function Reviews({ t }: { t: SiteCopy }) {
  const [index, setIndex] = useState(0);
  const review = reviews[index];
  if (!review) throw new Error(`Missing review at index ${String(index)}`);

  function move(direction: number) {
    setIndex((current) => (current + direction + reviews.length) % reviews.length);
  }

  return (
    <section id="reviews" className="scroll-mt-20 border-t border-line bg-surface px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-12 md:gap-12">
        <Reveal className="text-center md:col-span-4 md:text-left">
          <p className="eyebrow">{t.reviews.eyebrow}</p>
          <h2 className="section-title mt-4">{t.reviews.title}</h2>
          <p className="mx-auto mt-6 max-w-md leading-relaxed text-muted md:mx-0">
            {t.reviews.intro}
          </p>
        </Reveal>

        <div className="rounded-3xl border border-line bg-paper p-6 text-center sm:p-10 md:col-span-8 md:text-left">
          <div aria-live="polite" aria-atomic="true">
            <a
              href={review.screenshot}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.reviews.screenshotAlt} ${review.name}. ${t.reviews.enlarge}`}
              className="block overflow-hidden rounded-xl border border-line bg-white"
            >
              <img
                src={review.screenshot}
                alt={`${t.reviews.screenshotAlt} ${review.name}`}
                className="mx-auto max-h-[28rem] w-full object-contain"
              />
            </a>
          </div>
          <div className="mt-8 flex items-center justify-center gap-4 border-t border-line pt-6 md:justify-start">
            <button
              type="button"
              onClick={() => { move(-1); }}
              aria-label={t.reviews.previous}
              className="grid size-11 place-items-center rounded-full border border-line text-xl transition-colors hover:border-accent hover:text-accent"
            >
              <span aria-hidden="true">←</span>
            </button>
            <span className="min-w-16 text-center text-sm tabular-nums text-muted">
              <span className="sr-only">{t.reviews.position} </span>
              {index + 1} / {reviews.length}
            </span>
            <button
              type="button"
              onClick={() => { move(1); }}
              aria-label={t.reviews.next}
              className="grid size-11 place-items-center rounded-full border border-line text-xl transition-colors hover:border-accent hover:text-accent"
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
