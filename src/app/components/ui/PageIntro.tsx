import { cn } from '@/lib/cn';

export default function PageIntro({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'hero-mesh animate-fade-up relative overflow-hidden rounded-3xl px-5 py-10 text-center shadow-lift sm:px-10 sm:py-12',
        className
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-gold-400/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-20 -left-10 h-52 w-52 rounded-full bg-brand-400/20 blur-3xl"
      />
      <div className="relative space-y-3">
        {eyebrow && (
          <p className="text-sm font-bold tracking-wide text-gold-300">{eyebrow}</p>
        )}
        <h1 className="text-balance text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <div className="mx-auto h-1 w-20 rounded-full bg-gradient-to-r from-brand-400 to-gold-300" />
        {description && (
          <p className="mx-auto max-w-2xl text-balance text-base leading-relaxed text-brand-100 sm:text-lg">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
