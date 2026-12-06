import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from 'react';
import { type SiteCopy } from '../content/copy';

const AUTOPLAY_MS = 5000;
const SWIPE_THRESHOLD_PX = 40;

export function ProjectCarousel({
  name,
  screenshots,
  t,
}: {
  name: string;
  screenshots: string[];
  t: SiteCopy['work'];
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = screenshots.length;
  const multiple = count > 1;

  useEffect(() => {
    if (!multiple || paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, AUTOPLAY_MS);
    return () => {
      window.clearInterval(id);
    };
  }, [count, multiple, paused]);

  const go = (next: number) => {
    setIndex(((next % count) + count) % count);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') go(index + 1);
    if (event.key === 'ArrowLeft') go(index - 1);
  };

  const touchStartX = useRef<number | null>(null);
  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };
  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    const endX = event.changedTouches[0]?.clientX;
    touchStartX.current = null;
    if (startX === null || endX === undefined) return;
    const delta = endX - startX;
    if (Math.abs(delta) < SWIPE_THRESHOLD_PX) return;
    go(delta < 0 ? index + 1 : index - 1);
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={`${t.screenshots}: ${name}`}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => {
        setPaused(true);
      }}
      onMouseLeave={() => {
        setPaused(false);
      }}
      onFocus={() => {
        setPaused(true);
      }}
      onBlur={() => {
        setPaused(false);
      }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="group relative overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_30px_80px_-40px_rgba(0,0,0,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <div
        aria-hidden="true"
        className="flex h-9 items-center gap-1.5 border-b border-line bg-surface px-4"
      >
        <span className="size-2.5 rounded-full bg-coral/70" />
        <span className="size-2.5 rounded-full bg-accent/50" />
        <span className="size-2.5 rounded-full bg-muted/40" />
        <span className="ml-auto font-mono text-[11px] tracking-widest text-muted">
          {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
        </span>
      </div>

      <div className="relative overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${String(index * 100)}%)` }}
        >
          {screenshots.map((src, i) => (
            <div
              key={src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${String(i + 1)} / ${String(count)}`}
              aria-hidden={i !== index}
              className="w-full shrink-0"
            >
              <img
                src={src}
                alt={`${name} ${String(i + 1)}`}
                loading="lazy"
                draggable={false}
                className="block aspect-[16/10] w-full object-cover object-top"
              />
            </div>
          ))}
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,0.04)_50%)] bg-[length:100%_4px]"
        />
      </div>

      {multiple && (
        <>
          <button
            type="button"
            onClick={() => {
              go(index - 1);
            }}
            aria-label={t.previous}
            className="absolute top-1/2 left-3 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-paper/80 text-ink opacity-0 backdrop-blur transition group-hover:opacity-100 group-focus-within:opacity-100 hover:border-accent hover:text-accent focus-visible:opacity-100 max-md:opacity-100"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            onClick={() => {
              go(index + 1);
            }}
            aria-label={t.next}
            className="absolute top-1/2 right-3 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-paper/80 text-ink opacity-0 backdrop-blur transition group-hover:opacity-100 group-focus-within:opacity-100 hover:border-accent hover:text-accent focus-visible:opacity-100 max-md:opacity-100"
          >
            <span aria-hidden="true">→</span>
          </button>

          <div className="flex items-center justify-center gap-2 py-4">
            {screenshots.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => {
                  go(i);
                }}
                aria-label={`${t.goTo} ${String(i + 1)}`}
                aria-current={i === index}
                className="grid size-6 place-items-center"
              >
                <span
                  className={`h-1.5 rounded-full transition-all duration-500 motion-reduce:transition-none ${
                    i === index ? 'w-8 bg-accent' : 'w-3 bg-muted/40 hover:bg-muted'
                  }`}
                />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
