import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'تفاصيل الخبر',
  description: 'تفاصيل الأخبار والمستجدات الخاصة بالجمعية الخيرية الكلمة الطيبة.',
  path: '/news',
});

export default function NewsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
