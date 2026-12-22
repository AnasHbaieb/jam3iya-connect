import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin, unauthorized } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      fullName,
      ageCategory,
      gender,
      phone,
      email,
      educationLevel,
      previousExperience,
      organizationName,
      interestAreas,
    } = body ?? {};

    if (!fullName || !ageCategory || !gender || !phone || !email || !educationLevel || !interestAreas) {
      return NextResponse.json({ error: 'جميع الحقول المطلوبة غير متوفرة.' }, { status: 400 });
    }

    const newApplication = await prisma.volunteerApplication.create({
      data: {
        fullName,
        ageCategory,
        gender,
        phone,
        email,
        educationLevel,
        previousExperience,
        organizationName,
        interestAreas,
      },
    });

    return NextResponse.json(newApplication, { status: 201 });
  } catch (error) {
    console.error('خطأ في معالجة طلب التطوع:', error);
    return NextResponse.json({ error: 'خطأ داخلي في الخادم' }, { status: 500 });
  }
}

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return unauthorized();

  try {
    const applications = await prisma.volunteerApplication.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(applications, { status: 200 });
  } catch (error) {
    console.error('خطأ في جلب طلبات التطوع:', error);
    return NextResponse.json({ error: 'خطأ داخلي في الخادم' }, { status: 500 });
  }
}
