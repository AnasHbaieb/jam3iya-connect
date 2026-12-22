import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin, unauthorized } from '@/lib/auth';
import { uploadFile, UploadError, IMAGE_TYPES, MAX_IMAGE_BYTES } from '@/lib/storage';
import type { Product } from '@prisma/client';

export async function POST(request: Request) {
  const admin = await requireAdmin();
  if (!admin) return unauthorized();

  try {
    const formData = await request.formData();
    const name = (formData.get('name') as string | null)?.trim();
    const description = (formData.get('description') as string | null)?.trim() || null;
    const shortDescription = (formData.get('shortDescription') as string | null)?.trim() || null;
    const category = (formData.get('category') as string | null)?.trim() ?? '';
    const imageFile = formData.get('image');
    const secondaryImageFile = formData.get('secondaryImage');

    if (!name) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 });
    }

    const imageUrl =
      imageFile instanceof File && imageFile.name
        ? await uploadFile(imageFile, {
            folder: 'projects-images',
            maxBytes: MAX_IMAGE_BYTES,
            allowedTypes: IMAGE_TYPES,
          })
        : null;

    const secondaryImageUrl =
      secondaryImageFile instanceof File && secondaryImageFile.name
        ? await uploadFile(secondaryImageFile, {
            folder: 'projects-images',
            suffix: '-secondary',
            maxBytes: MAX_IMAGE_BYTES,
            allowedTypes: IMAGE_TYPES,
          })
        : null;

    const product = await prisma.$transaction(async (tx) => {
      const highest = await tx.product.findFirst({
        orderBy: { rang: 'desc' },
        select: { rang: true },
      });
      const nextRang = highest ? highest.rang + 1 : 0;

      return tx.product.create({
        data: {
          name,
          description,
          shortDescription,
          category,
          imageUrl,
          secondaryImageUrl,
          rang: nextRang,
        },
      });
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    if (error instanceof UploadError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error('Error creating product:', error);
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const products: Product[] = await prisma.product.findMany({
      orderBy: { rang: 'asc' },
    });
    return NextResponse.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}
