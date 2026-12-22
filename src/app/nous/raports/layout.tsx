import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'التقارير السنوية',
  description: 'التقارير السنوية والوثائق الرسمية للجمعية الخيرية الكلمة الطيبة.',
  path: '/nous/raports',
});

export default function ReportsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
