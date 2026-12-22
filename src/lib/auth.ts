import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { SESSION_MAX_AGE_SECONDS, verifySession, type SessionUser } from './session';

export * from './session';

export const AUTH_COOKIE = 'session';

/** يقرأ الجلسة من كوكي HttpOnly الخاص بالطلب الحالي. */
export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE)?.value;
  return token ? verifySession(token) : null;
}

/** يعيد الجلسة فقط إذا كان المستخدم مديرًا، وإلا null. */
export async function requireAdmin(): Promise<SessionUser | null> {
  const session = await getSession();
  return session?.role === 'ADMIN' ? session : null;
}

export function unauthorized(): NextResponse {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
}

export function setSessionCookie(response: NextResponse, token: string): NextResponse {
  response.cookies.set({
    name: AUTH_COOKIE,
    value: token,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
  return response;
}

export function clearSessionCookie(response: NextResponse): NextResponse {
  response.cookies.set({
    name: AUTH_COOKIE,
    value: '',
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
  return response;
}
