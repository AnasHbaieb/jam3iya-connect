import { Sparkles } from 'lucide-react';

export default function MarqueeRibbon({ items }: { items: string[] }) {
  if (items.length === 0) return null;

  const track = [...items, ...items];

  return (
    <div
      className="marquee-wrap relative overflow-hidden border-y border-gold-200/60 bg-gradient-to-l from-gold-100 via-cream to-gold-100 py-3"
      aria-label="مشاريع الجمعية"
    >
      <div className="marquee-track" dir="ltr">
        {track.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="inline-flex shrink-0 items-center gap-6 px-6 text-sm font-bold text-brand-800 sm:text-base"
          >
            <span>{item}</span>
            <Sparkles className="h-3.5 w-3.5 text-gold-500" aria-hidden />
          </span>
        ))}
      </div>
    </div>
  );
}
