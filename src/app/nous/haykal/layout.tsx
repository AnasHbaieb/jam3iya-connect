import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'الهيكل الإداري',
  description: 'الهيكل الإداري وأعضاء مكتب الجمعية الخيرية الكلمة الطيبة.',
  path: '/nous/haykal',
});

export default function StructureLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
