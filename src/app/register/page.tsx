'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

type Access = 'loading' | 'allowed' | 'denied';

export default function RegisterPage() {
    const [access, setAccess] = useState<Access>('loading');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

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

        try {
            const res = await fetch('/api/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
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
        }
    };

    if (access === 'loading') {
        return <div className="min-h-screen flex items-center justify-center">جار التحميل...</div>;
    }

    if (access === 'denied') {
        return (
            <div className="min-h-screen flex items-center justify-center px-4">
                <div className="max-w-md w-full p-8 rounded-lg shadow-md text-center space-y-4">
                    <h2 className="text-2xl font-bold text-green-700">هذه الصفحة مخصصة للإدارة فقط</h2>
                    <p className="text-gray-600">إنشاء الحسابات متاح فقط للمدير المسجّل الدخول.</p>
                    <Link href="/login" className="inline-block text-green-600 hover:text-green-500">
                        تسجيل الدخول
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="max-w-md w-full space-y-8 p-8 rounded-lg shadow-md">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-green-700">
                        إضافة مستخدم جديد
                    </h2>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    {error && (
                        <div className="text-red-500 text-center text-sm">{error}</div>
                    )}
                    {success && (
                        <div className="text-green-600 text-center text-sm">{success}</div>
                    )}
                    <div className="rounded-md shadow-sm -space-y-px">
                        <div>
                            <input
                                type="text"
                                required
                                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900"
                                placeholder="الاسم"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>
                        <div>
                            <input
                                type="email"
                                required
                                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900"
                                placeholder="البريد الإلكتروني"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div>
                            <input
                                type="password"
                                required
                                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900"
                                placeholder="كلمة المرور"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>
                    <div>
                        <button
                            type="submit"
                            className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
                        >
                            إنشاء المستخدم
                        </button>
                    </div>
                </form>
                <div className="text-center">
                    <Link href="/admin" className="text-green-600 hover:text-green-500">
                        العودة إلى لوحة التحكم
                    </Link>
                </div>
            </div>
        </div>
    );
}
