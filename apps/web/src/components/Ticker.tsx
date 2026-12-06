import { type SiteCopy } from '../content/copy';

export function Ticker({ t }: { t: SiteCopy }) {
  const words = t.services.items.map((item) => item.title);
  const sequence = [...words, ...words];

  return (
    <div className="ticker py-5" aria-hidden="true">
      <div className="ticker-track">
        {sequence.map((word, index) => (
          <span
            key={`${word}-${String(index)}`}
            className="flex shrink-0 items-center gap-10 pr-10 font-display text-3xl text-muted sm:text-4xl"
          >
            {word}
            <span className="size-2 rounded-full bg-teal" />
          </span>
        ))}
      </div>
    </div>
  );
}
