import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';
import { NO_INDEX } from '@/lib/seo';

export const metadata: Metadata = {
  ...NO_INDEX,
  title: 'لوحة التحكم',
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();

  if (!session || session.role !== 'ADMIN') {
    redirect('/login?redirect=/admin');
  }

  return <>{children}</>;
}
