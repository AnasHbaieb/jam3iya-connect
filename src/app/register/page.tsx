'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AlertCircle, CheckCircle2, LockKeyhole, ShieldAlert, UserPlus } from 'lucide-react';
import { Button, ButtonLink } from '@/app/components/ui/Button';
import Reveal from '@/app/components/motion/Reveal';

type Access = 'loading' | 'allowed' | 'denied';

export default function RegisterPage() {
  const [access, setAccess] = useState<Access>('loading');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const checkAccess = async () => {
      try {
        const response = await fetch('/api/me');
        setAccess(response.ok ? 'allowed' : 'denied');
      } catch {
        setAccess('denied');
      }
    };
    checkAccess();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, name }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'حدث خطأ');
      }

      setSuccess('تم إنشاء المستخدم بنجاح.');
      setEmail('');
      setPassword('');
      setName('');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'حدث خطأ غير متوقع أثناء التسجيل');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (access === 'loading') {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-base font-bold text-muted">
        جار التحميل...
      </div>
    );
  }

  if (access === 'denied') {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-10" dir="rtl">
        <Reveal immediate>
        <div className="space-y-4 rounded-3xl border border-line bg-white p-8 text-center shadow-soft ring-1 ring-gold-100">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-100 text-gold-700 ring-1 ring-gold-200">
            <ShieldAlert className="h-7 w-7" />
          </span>
          <h1 className="text-2xl font-bold text-brand-900">هذه الصفحة مخصصة للإدارة فقط</h1>
          <p className="text-sm leading-relaxed text-muted">
            إنشاء الحسابات متاح فقط للمدير المسجّل الدخول.
          </p>
          <ButtonLink href="/login" size="md">
            تسجيل الدخول
          </ButtonLink>
        </div>
        </Reveal>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-10 sm:px-6" dir="rtl">
      <Reveal immediate>
      <div className="space-y-6 overflow-hidden rounded-3xl border border-line bg-white p-7 shadow-soft ring-1 ring-gold-100 sm:p-9">
        <div aria-hidden className="-mx-7 -mt-7 mb-2 h-1 bg-gradient-to-l from-brand-600 via-gold-300 to-gold-400 sm:-mx-9 sm:-mt-9" />
        <div className="space-y-2 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-600 ring-1 ring-brand-100">
            <UserPlus className="h-6 w-6" />
          </span>
          <h1 className="text-2xl font-bold text-brand-900 sm:text-3xl">إضافة مستخدم جديد</h1>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          {error && (
            <div
              role="alert"
              className="flex items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-bold text-red-700 ring-1 ring-red-200"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              {error}
            </div>
          )}
          {success && (
            <div
              role="status"
              className="flex items-center justify-center gap-2 rounded-xl bg-brand-50 px-4 py-3 text-sm font-bold text-brand-700 ring-1 ring-brand-200"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {success}
            </div>
          )}

          <div>
            <label htmlFor="name" className="form-label">
              الاسم
            </label>
            <input
              id="name"
              type="text"
              required
              className="form-input"
              placeholder="الاسم"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="email" className="form-label">
              البريد الإلكتروني
            </label>
            <input
              id="email"
              type="email"
              required
              className="form-input"
              placeholder="البريد الإلكتروني"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="password" className="form-label">
              كلمة المرور
            </label>
            <input
              id="password"
              type="password"
              required
              className="form-input"
              placeholder="كلمة المرور"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Button type="submit" disabled={isSubmitting} className="w-full">
            <LockKeyhole className="h-4 w-4" />
            {isSubmitting ? 'جار الإنشاء...' : 'إنشاء المستخدم'}
          </Button>
        </form>

        <div className="text-center">
          <Link
            href="/admin"
            className="inline-flex min-h-11 items-center text-sm font-bold text-brand-700 underline underline-offset-4 transition hover:text-brand-900"
          >
            العودة إلى لوحة التحكم
          </Link>
        </div>
      </div>
      </Reveal>
    </div>
  );
}
