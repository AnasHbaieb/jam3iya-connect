import { AlertTriangle, Inbox, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/cn';

export function EmptyState({
  title = 'لا يوجد محتوى حاليًا',
  description,
  className,
}: {
  title?: string;
  description?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'animate-fade-up flex flex-col items-center gap-3 rounded-2xl border border-line bg-white px-6 py-14 text-center shadow-soft',
        className
      )}
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-500 ring-1 ring-brand-100">
        <Inbox className="h-7 w-7" />
      </span>
      <h2 className="text-lg font-bold text-brand-900">{title}</h2>
      {description && <p className="max-w-md text-sm leading-relaxed text-muted">{description}</p>}
    </div>
  );
}

export function ErrorState({ title = 'تعذر تحميل المحتوى' }: { title?: string }) {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 px-4 py-20 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600 ring-1 ring-red-100">
        <AlertTriangle className="h-7 w-7" />
      </span>
      <h2 className="text-xl font-bold text-brand-900">{title}</h2>
      <p className="text-sm leading-relaxed text-muted">
        حدث خطأ غير متوقع أثناء تحميل الصفحة. يرجى المحاولة مرة أخرى.
      </p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="mt-2 inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-sm font-bold text-white shadow-soft transition hover:bg-brand-800"
      >
        <RefreshCw className="h-4 w-4" />
        إعادة المحاولة
      </button>
    </div>
  );
}

export function PageSkeleton({ cards = 6 }: { cards?: number }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" aria-busy="true" aria-label="جاري التحميل">
      <div className="mx-auto mb-12 h-10 w-48 animate-pulse rounded-full bg-brand-100" />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: cards }).map((_, index) => (
          <div key={index} className="overflow-hidden rounded-2xl border border-line bg-white shadow-soft">
            <div className="aspect-[4/3] animate-pulse bg-brand-50" />
            <div className="space-y-3 p-5">
              <div className="h-5 w-3/4 animate-pulse rounded bg-brand-100" />
              <div className="h-4 w-full animate-pulse rounded bg-cream" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
