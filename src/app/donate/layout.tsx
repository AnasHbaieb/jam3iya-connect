import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'التبرع',
  description: 'ساهم في دعم مشاريع الجمعية الخيرية الكلمة الطيبة وتبرّع لمشروعك المفضّل.',
  path: '/donate',
});

export default function DonateLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
