'use client'

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface SessionUser {
  email: string;
  role: string;
}

export default function AdminDashboard() {
  const [user, setUser] = useState<SessionUser | null>(null);
  const router = useRouter();

  useEffect(() => {
    const loadSession = async () => {
      const response = await fetch('/api/me');
      if (!response.ok) {
        router.push('/login?redirect=/admin');
        return;
      }
      const data = await response.json();
      if (data.user?.role !== 'ADMIN') {
        router.push('/');
        return;
      }
      setUser(data.user);
    };

    loadSession();
  }, [router]);

  const handleLogout = async () => {
    await fetch('/api/logout', { method: 'POST' });
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/login');
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <div className="max-w-6xl mx-auto p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-green-700">لوحة تحكم الإدارة</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link href="/admin/products" className="block">
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-green-200">
              <h2 className="text-xl font-semibold mb-2 text-green-800">إدارة المشاريع</h2>
              <p className="text-amber-600">إضافة، تعديل، أو حذف المشاريع  .</p>
              <div className="mt-4 text-green-600 font-medium">إدارة المشاريع →</div>
            </div>
          </Link>
          <Link href="/admin/contact" className="block">
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-green-200">
              <h2 className="text-xl font-semibold mb-2 text-green-800">إدارة الطلبات</h2>
              <p className="text-amber-600">إدارة طلبات العملاء .</p>
              <div className="mt-4 text-green-600 font-medium">إدارة الطلبات →</div>
            </div>
          </Link>
          <Link href="/admin/nous" className="block">
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-green-200">
              <h2 className="text-xl font-semibold mb-2 text-green-800"> إدارة من نحن </h2>
              <p className="text-amber-600"> تعريف الجمعية,الهيكل الإداري,التقارير السنوبة.</p>
              <div className="mt-4 text-green-600 font-medium">إدارة من نحن →</div>
            </div>
          </Link>
          <Link href="/admin/tataw3" className="block">
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-green-200">
              <h2 className="text-xl font-semibold mb-2 text-green-800">إدارة التطوع</h2>
              <p className="text-amber-600">إدارة طلبات التطوع والمشاركين.</p>
              <div className="mt-4 text-green-600 font-medium">إدارة التطوع →</div>
            </div>
          </Link>
          <Link href="/admin/new" className="block">
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-green-200">
              <h2 className="text-xl font-semibold mb-2 text-green-800">إدارة المستجدات</h2>
              <p className="text-amber-600">إضافة، تعديل، أو حذف المستجدات والأخبار.</p>
              <div className="mt-4 text-green-600 font-medium">إدارة المستجدات →</div>
            </div>
          </Link>
          <Link href="/admin/carousel" className="block">
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-green-200">
              <h2 className="text-xl font-semibold mb-2 text-green-800">إدارة صور الواجهة</h2>
              <p className="text-amber-600"> (caroucel)إدارة صور الواجهة </p>
              <div className="mt-4 text-green-600 font-medium"> إدارة صور الواجهة →</div>
            </div>
          </Link>
          <Link href="/register" className="block">
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-green-200">
              <h2 className="text-xl font-semibold mb-2 text-green-800">إدارة المستخدمين</h2>
              <p className="text-amber-600">إضافة مستخدمين جدد إلى النظام.</p>
              <div className="mt-4 text-green-600 font-medium">إضافة مستخدم →</div>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-4 mt-4">
          <span className="text-gray-600">مرحبًا، {user.email}</span>
          <button
            onClick={handleLogout}
            className="text-red-600 hover:text-red-700"
          >
            تسجيل الخروج
          </button>
        </div>
      </div>
    </div>
  );
}
