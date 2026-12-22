import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin, unauthorized } from '@/lib/auth';
import { deleteFile, getKeyFromPublicUrl } from '@/lib/storage';

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) return unauthorized();

  try {
    const id = Number((await params).id);
    if (Number.isNaN(id)) {
      return NextResponse.json({ message: 'Invalid image ID' }, { status: 400 });
    }

    const image = await prisma.carouselImage.findUnique({ where: { id } });
    if (!image) {
      return NextResponse.json({ message: 'Image not found' }, { status: 404 });
    }

    const key = getKeyFromPublicUrl(image.imageUrl);
    if (key) await deleteFile(key);

    await prisma.carouselImage.delete({ where: { id } });

    return NextResponse.json({ message: 'Image deleted successfully' }, { status: 200 });
  } catch (error) {
    console.error('Error deleting carousel image:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) return unauthorized();

  try {
    const id = Number((await params).id);
    const { order } = await request.json();

    if (Number.isNaN(id) || typeof order !== 'number') {
      return NextResponse.json({ message: 'Invalid request data' }, { status: 400 });
    }

    const existingImageWithOrder = await prisma.carouselImage.findFirst({ where: { order } });

    if (existingImageWithOrder && existingImageWithOrder.id !== id) {
      await prisma.$transaction(async (tx) => {
        const currentImage = await tx.carouselImage.findUnique({ where: { id } });
        if (!currentImage) throw new Error('Image not found');

        await tx.carouselImage.update({
          where: { id: existingImageWithOrder.id },
          data: { order: currentImage.order },
        });
        await tx.carouselImage.update({
          where: { id },
          data: { order },
        });
      });

      return NextResponse.json({ message: 'Image order swapped successfully' }, { status: 200 });
    }

    const updatedImage = await prisma.carouselImage.update({
      where: { id },
      data: { order },
    });
    return NextResponse.json(updatedImage, { status: 200 });
  } catch (error) {
    console.error('Error updating image order by ID:', error);
    return NextResponse.json({ message: 'Failed to update image order' }, { status: 500 });
  }
}
