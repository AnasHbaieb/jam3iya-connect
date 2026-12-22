import type { Metadata } from 'next';
import { NO_INDEX } from '@/lib/seo';

export const metadata: Metadata = {
  ...NO_INDEX,
  title: 'إدارة المستخدمين',
};

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
