import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export const AUTH_COOKIE = 'session';
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24; // 24 ساعة

export type Role = 'ADMIN' | 'USER';

export interface SessionUser {
  userId: string | number;
  email: string;
  role: Role;
}

function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (secret) return secret;
  if (process.env.NODE_ENV !== 'production') {
    console.warn('JWT_SECRET is not set; using an insecure development-only secret.');
    return 'dev-only-insecure-secret';
  }
  throw new Error('JWT_SECRET is not configured.');
}

export function signSession(user: SessionUser): string {
  return jwt.sign(user, getJwtSecret(), { expiresIn: SESSION_MAX_AGE_SECONDS });
}

export function verifySession(token: string): SessionUser | null {
  try {
    const payload = jwt.verify(token, getJwtSecret());
    if (typeof payload === 'string') return null;
    const { userId, email, role } = payload as jwt.JwtPayload & Partial<SessionUser>;
    if (userId === undefined || !email || (role !== 'ADMIN' && role !== 'USER')) return null;
    return { userId, email, role };
  } catch {
    return null;
  }
}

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
