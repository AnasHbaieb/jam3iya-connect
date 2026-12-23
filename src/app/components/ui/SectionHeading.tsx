import { cn } from '@/lib/cn';

interface SectionHeadingProps {
  title: string;
  description?: string;
  align?: 'center' | 'start';
  tone?: 'light' | 'dark';
  className?: string;
}

export default function SectionHeading({
  title,
  description,
  align = 'center',
  tone = 'light',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'mb-10 space-y-3',
        align === 'center' ? 'text-center' : 'text-start',
        className
      )}
    >
      <h2
        className={cn(
          'text-3xl font-bold tracking-tight sm:text-4xl',
          tone === 'dark' ? 'text-white' : 'text-brand-900'
        )}
      >
        {title}
      </h2>
      <div
        className={cn(
          'h-1 w-20 rounded-full bg-gradient-to-r from-brand-600 to-gold-400',
          align === 'center' && 'mx-auto'
        )}
      />
      {description && (
        <p
          className={cn(
            'mx-auto max-w-2xl text-base leading-relaxed',
            tone === 'dark' ? 'text-brand-100' : 'text-muted'
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
