import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'اتصل بنا',
  description: 'تواصل مع الجمعية الخيرية الكلمة الطيبة عبر البريد الإلكتروني أو نموذج الاتصال.',
  path: '/Contact',
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
