import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin, unauthorized } from '@/lib/auth';
import { uploadFile, UploadError, IMAGE_TYPES, MAX_IMAGE_BYTES } from '@/lib/storage';
import type { Product } from '@prisma/client';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const id = Number((await params).id);
    if (Number.isNaN(id)) {
      return NextResponse.json({ error: 'Invalid product id' }, { status: 400 });
    }

    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json(product);
  } catch (error) {
    console.error('Error fetching product:', error);
    return NextResponse.json({ error: 'Failed to fetch product' }, { status: 500 });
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
    if (Number.isNaN(id)) {
      return NextResponse.json({ error: 'Invalid product id' }, { status: 400 });
    }

    const formData = await request.formData();
    const name = (formData.get('name') as string | null)?.trim();
    const description = (formData.get('description') as string | null)?.trim();
    const shortDescription = formData.get('shortDescription') as string | null;
    const category = (formData.get('category') as string | null)?.trim();
    const imageFile = formData.get('image');
    const secondaryImageFile = formData.get('secondaryImage');

    const existingProduct: Product | null = await prisma.product.findUnique({ where: { id } });
    if (!existingProduct) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    const imageUrl =
      imageFile instanceof File && imageFile.name
        ? await uploadFile(imageFile, {
            folder: 'projects-images',
            maxBytes: MAX_IMAGE_BYTES,
            allowedTypes: IMAGE_TYPES,
          })
        : existingProduct.imageUrl;

    const secondaryImageUrl =
      secondaryImageFile instanceof File && secondaryImageFile.name
        ? await uploadFile(secondaryImageFile, {
            folder: 'projects-images',
            suffix: '-secondary',
            maxBytes: MAX_IMAGE_BYTES,
            allowedTypes: IMAGE_TYPES,
          })
        : existingProduct.secondaryImageUrl;

    const updatedProduct = await prisma.product.update({
      where: { id },
      data: {
        name: name || existingProduct.name,
        description: description || existingProduct.description,
        shortDescription: shortDescription ?? existingProduct.shortDescription,
        category: category || existingProduct.category,
        imageUrl,
        secondaryImageUrl,
      },
    });

    return NextResponse.json(updatedProduct);
  } catch (error) {
    if (error instanceof UploadError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error('Error updating product:', error);
    return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) return unauthorized();

  try {
    const id = Number((await params).id);
    if (Number.isNaN(id)) {
      return NextResponse.json({ error: 'Invalid product id' }, { status: 400 });
    }

    const product = await prisma.product.delete({ where: { id } });
    return NextResponse.json(product);
  } catch (error) {
    console.error('Error deleting product:', error);
    return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
  }
}
