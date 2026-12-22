import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'التطوع',
  description: 'انضم إلى فريق المتطوعين في الجمعية الخيرية الكلمة الطيبة وشارك بوقتك وخبرتك.',
  path: '/tataw3',
});

export default function VolunteerLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
