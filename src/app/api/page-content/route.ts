import { NextRequest, NextResponse } from 'next/server';
import { join } from 'path';
import { unlink } from 'fs/promises';
import { existsSync } from 'fs';
import { prisma } from '@/lib/prisma';
import { requireAdmin, unauthorized } from '@/lib/auth';
import {
  uploadFile,
  deleteFile,
  getKeyFromPublicUrl,
  UploadError,
  DOCUMENT_TYPES,
  MAX_DOCUMENT_BYTES,
} from '@/lib/storage';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const pageName = searchParams.get('pageName');

  if (!pageName) {
    return NextResponse.json({ message: 'اسم الصفحة مطلوب' }, { status: 400 });
  }

  try {
    const pageContent = await prisma.pageContent.findUnique({
      where: { pageName },
      include: { documents: true },
    });

    if (!pageContent) {
      return NextResponse.json(
        { documents: [], message: 'لم يتم العثور على محتوى لهذه الصفحة.' },
        { status: 200 }
      );
    }

    return NextResponse.json(pageContent);
  } catch (error) {
    console.error('خطأ في جلب المحتوى:', error);
    return NextResponse.json({ message: 'فشل جلب المحتوى.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const admin = await requireAdmin();
  if (!admin) return unauthorized();

  try {
    const formData = await req.formData();
    const pageName = (formData.get('pageName') as string | null)?.trim();
    const title = (formData.get('title') as string | null)?.trim();
    const pdfFile = formData.get('pdfFile');

    if (!pageName || !title || !(pdfFile instanceof File) || !pdfFile.name) {
      return NextResponse.json(
        { message: 'اسم الصفحة وملف PDF والعنوان مطلوبون.' },
        { status: 400 }
      );
    }

    const fileUrl = await uploadFile(pdfFile, {
      folder: 'page-documents',
      maxBytes: MAX_DOCUMENT_BYTES,
      allowedTypes: DOCUMENT_TYPES,
    });

    const pageContent = await prisma.pageContent.upsert({
      where: { pageName },
      update: {},
      create: { pageName },
    });

    const newDocument = await prisma.pageDocument.create({
      data: {
        title,
        url: fileUrl,
        pageContent: { connect: { id: pageContent.id } },
      },
    });

    return NextResponse.json(
      { message: 'تم حفظ المستند بنجاح!', document: newDocument },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof UploadError) {
      return NextResponse.json({ message: error.message }, { status: error.status });
    }
    console.error('خطأ في حفظ المستند:', error);
    return NextResponse.json({ message: 'فشل حفظ المستند.' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const admin = await requireAdmin();
  if (!admin) return unauthorized();

  const { searchParams } = new URL(req.url);
  const documentId = searchParams.get('documentId');

  if (!documentId) {
    return NextResponse.json({ message: 'معرف المستند مطلوب.' }, { status: 400 });
  }

  try {
    const id = Number.parseInt(documentId, 10);
    if (Number.isNaN(id)) {
      return NextResponse.json({ message: 'معرف المستند غير صالح.' }, { status: 400 });
    }

    const docToDelete = await prisma.pageDocument.findUnique({ where: { id } });
    if (!docToDelete) {
      return NextResponse.json({ message: 'المستند غير موجود.' }, { status: 404 });
    }

    const storageKey = getKeyFromPublicUrl(docToDelete.url);
    if (storageKey) {
      await deleteFile(storageKey);
    } else if (docToDelete.url.startsWith('/uploads/')) {
      // توافق مع الملفات القديمة المخزنة محليًا
      const filePath = join(process.cwd(), 'public', docToDelete.url);
      if (existsSync(filePath)) await unlink(filePath);
    }

    await prisma.pageDocument.delete({ where: { id } });

    return NextResponse.json({ message: 'تم حذف المستند بنجاح!' }, { status: 200 });
  } catch (error) {
    console.error('خطأ في حذف المستند:', error);
    return NextResponse.json({ message: 'فشل حذف المستند.' }, { status: 500 });
  }
}
