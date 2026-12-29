import { cn } from '@/lib/cn';
import Reveal from '../motion/Reveal';

const DUST = [
  { left: '12%', delay: '0s', duration: '8s', dx: '14px' },
  { left: '24%', delay: '1.7s', duration: '10s', dx: '-10px' },
  { left: '38%', delay: '3.1s', duration: '9s', dx: '18px' },
  { left: '55%', delay: '0.9s', duration: '11s', dx: '-14px' },
  { left: '68%', delay: '2.4s', duration: '8.5s', dx: '10px' },
  { left: '84%', delay: '4s', duration: '10.5s', dx: '-16px' },
];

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
        'hero-mesh-luxe relative overflow-hidden rounded-3xl px-5 py-10 text-center shadow-lift ring-1 ring-gold-300/20 sm:px-10 sm:py-14',
        className
      )}
    >
      <div
        aria-hidden
        className="hero-aurora pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-400/15 blur-3xl"
      />
      <div
        aria-hidden
        className="hero-aurora-slow pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-brand-400/25 blur-3xl"
      />
      {DUST.map((dot, index) => (
        <span
          key={index}
          aria-hidden
          className="gold-dust"
          style={
            {
              left: dot.left,
              '--dust-delay': dot.delay,
              '--dust-duration': dot.duration,
              '--dust-x': dot.dx,
            } as React.CSSProperties
          }
        />
      ))}

      <Reveal immediate className="relative space-y-3">
        {eyebrow && (
          <Reveal immediate delay={0.05}>
            <p className="text-sm font-bold tracking-wide text-gold-300">{eyebrow}</p>
          </Reveal>
        )}
        <Reveal immediate delay={0.12} blur>
          <h1 className="gold-shimmer-text text-balance text-3xl font-bold sm:text-4xl lg:text-5xl">
            {title}
          </h1>
        </Reveal>
        <Reveal immediate delay={0.2}>
          <div className="glow-border mx-auto h-1 w-24 rounded-full bg-gradient-to-r from-brand-400 via-gold-300 to-gold-400" />
        </Reveal>
        {description && (
          <Reveal immediate delay={0.28}>
            <p className="mx-auto max-w-2xl text-balance text-base leading-relaxed text-brand-100 sm:text-lg">
              {description}
            </p>
          </Reveal>
        )}
      </Reveal>
    </div>
  );
}
