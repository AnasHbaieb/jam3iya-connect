import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin, unauthorized } from '@/lib/auth';
import {
  uploadFile,
  deleteFile,
  getKeyFromPublicUrl,
  UploadError,
  IMAGE_TYPES,
  MAX_IMAGE_BYTES,
} from '@/lib/storage';

const TEMPORARY_ORDER = 999999999;

export async function GET() {
  try {
    const carouselImages = await prisma.carouselImage.findMany({
      orderBy: { order: 'asc' },
    });
    return NextResponse.json(carouselImages, { status: 200 });
  } catch (error) {
    console.error('Error fetching carousel images:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const admin = await requireAdmin();
  if (!admin) return unauthorized();

  try {
    const formData = await request.formData();
    const imageFile = formData.get('image');

    if (!(imageFile instanceof File) || !imageFile.name) {
      return NextResponse.json({ message: 'No image file provided' }, { status: 400 });
    }

    const imageUrl = await uploadFile(imageFile, {
      folder: 'carousel-images',
      maxBytes: MAX_IMAGE_BYTES,
      allowedTypes: IMAGE_TYPES,
    });

    const newCarouselImage = await prisma.$transaction(async (tx) => {
      const lastImage = await tx.carouselImage.findFirst({ orderBy: { order: 'desc' } });
      const newOrder = lastImage ? lastImage.order + 1 : 1;
      return tx.carouselImage.create({ data: { imageUrl, order: newOrder } });
    });

    return NextResponse.json(newCarouselImage, { status: 201 });
  } catch (error) {
    if (error instanceof UploadError) {
      return NextResponse.json({ message: error.message }, { status: error.status });
    }
    console.error('Error uploading carousel image:', error);
    return NextResponse.json({ message: 'Failed to upload image' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const admin = await requireAdmin();
  if (!admin) return unauthorized();

  try {
    const { id, order: newOrder } = await request.json();

    if (typeof id !== 'number' || typeof newOrder !== 'number') {
      return NextResponse.json({ message: 'معرف الصورة والترتيب مطلوبان' }, { status: 400 });
    }

    const imageToUpdate = await prisma.carouselImage.findUnique({ where: { id } });
    if (!imageToUpdate) {
      return NextResponse.json({ message: 'الصورة غير موجودة' }, { status: 404 });
    }

    const originalOrder = imageToUpdate.order;
    if (originalOrder === newOrder) {
      return NextResponse.json({ message: 'الترتيب هو نفسه بالفعل' }, { status: 200 });
    }

    await prisma.$transaction(async (tx) => {
      const imageAtNewOrder = await tx.carouselImage.findFirst({ where: { order: newOrder } });

      if (imageAtNewOrder) {
        await tx.carouselImage.update({
          where: { id },
          data: { order: TEMPORARY_ORDER },
        });
        await tx.carouselImage.update({
          where: { id: imageAtNewOrder.id },
          data: { order: originalOrder },
        });
      }

      await tx.carouselImage.update({
        where: { id },
        data: { order: newOrder },
      });
    });

    return NextResponse.json({ message: 'تم تحديث ترتيب الصورة بنجاح' }, { status: 200 });
  } catch (error) {
    console.error('Error updating carousel image order:', error);
    return NextResponse.json({ message: 'فشل تحديث ترتيب الصورة' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const admin = await requireAdmin();
  if (!admin) return unauthorized();

  try {
    const { id } = await request.json();

    if (typeof id !== 'number') {
      return NextResponse.json({ message: 'Image ID is required' }, { status: 400 });
    }

    const imageToDelete = await prisma.carouselImage.findUnique({ where: { id } });
    if (!imageToDelete) {
      return NextResponse.json({ message: 'Image not found' }, { status: 404 });
    }

    const key = getKeyFromPublicUrl(imageToDelete.imageUrl);
    if (key) await deleteFile(key);

    await prisma.carouselImage.delete({ where: { id } });

    return NextResponse.json({ message: 'Image deleted successfully' }, { status: 200 });
  } catch (error) {
    console.error('Error deleting carousel image:', error);
    return NextResponse.json({ message: 'Failed to delete image' }, { status: 500 });
  }
}
