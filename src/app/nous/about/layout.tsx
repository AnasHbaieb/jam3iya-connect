import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'تعريف الجمعية',
  description: 'تعرّف على الجمعية الخيرية الكلمة الطيبة، رسالتها وأهدافها في خدمة المجتمع.',
  path: '/nous/about',
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
