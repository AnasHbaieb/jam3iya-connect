import { NextResponse } from 'next/server';
import { timingSafeEqual } from 'crypto';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { signSession, setSessionCookie, type Role } from '@/lib/auth';

export const dynamic = 'force-dynamic';

const INVALID_CREDENTIALS = 'Invalid email or password';

function safeEqual(a: string, b: string): boolean {
  const bufferA = Buffer.from(a);
  const bufferB = Buffer.from(b);
  if (bufferA.length !== bufferB.length) return false;
  return timingSafeEqual(bufferA, bufferB);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body ?? {};

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;

    // المسار الإداري المعتمد على متغيرات البيئة (للتوافق مع الإعداد الحالي)
    if (adminEmail && adminPassword && email === adminEmail && safeEqual(password, adminPassword)) {
      const token = signSession({ userId: 'admin', email: adminEmail, role: 'ADMIN' });
      const response = NextResponse.json({
        user: { email: adminEmail, role: 'ADMIN' },
        message: 'Login successful',
      });
      return setSessionCookie(response, token);
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return NextResponse.json({ error: INVALID_CREDENTIALS }, { status: 401 });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return NextResponse.json({ error: INVALID_CREDENTIALS }, { status: 401 });
    }

    const token = signSession({
      userId: user.id,
      email: user.email,
      role: user.role as Role,
    });

    const response = NextResponse.json({
      user: { email: user.email, name: user.name, role: user.role },
      message: 'Login successful',
    });
    return setSessionCookie(response, token);
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Error during login' }, { status: 500 });
  }
}
