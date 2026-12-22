import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'المستجدات',
  description: 'آخر الأخبار والمستجدات والفعاليات الخاصة بالجمعية الخيرية الكلمة الطيبة.',
  path: '/new',
});

export default function NewLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
