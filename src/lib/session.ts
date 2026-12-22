import jwt from 'jsonwebtoken';

export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24; // 24 ساعة

export type Role = 'ADMIN' | 'USER';

export interface SessionUser {
  userId: string | number;
  email: string;
  role: Role;
}

export function getJwtSecret(): string {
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
