import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'المشاريع',
  description: 'تعرّف على مشاريع الجمعية الخيرية الكلمة الطيبة ومساهماتها في دعم الأطفال والأسر.',
  path: '/produits',
});

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
