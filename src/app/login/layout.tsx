import type { Metadata } from 'next';
import { NO_INDEX } from '@/lib/seo';

export const metadata: Metadata = {
  ...NO_INDEX,
  title: 'تسجيل الدخول',
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
