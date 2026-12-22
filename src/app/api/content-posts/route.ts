import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin, unauthorized } from '@/lib/auth';
import {
  uploadFile,
  UploadError,
  IMAGE_TYPES,
  VIDEO_TYPES,
  MAX_IMAGE_BYTES,
  MAX_VIDEO_BYTES,
} from '@/lib/storage';
import type { ContentPost } from '@prisma/client';

export async function POST(request: Request) {
  const admin = await requireAdmin();
  if (!admin) return unauthorized();

  try {
    const formData = await request.formData();
    const title = (formData.get('title') as string | null)?.trim();
    const category = (formData.get('category') as string | null)?.trim() || null;
    const description = (formData.get('description') as string | null)?.trim() || null;
    const date = (formData.get('date') as string | null)?.trim() || null;
    const imageFile = formData.get('image');
    const videoFile = formData.get('video');

    if (!title) {
      return NextResponse.json({ error: 'Title is required' }, { status: 400 });
    }

    const imageUrl =
      imageFile instanceof File && imageFile.name
        ? await uploadFile(imageFile, {
            folder: 'content-posts-images',
            maxBytes: MAX_IMAGE_BYTES,
            allowedTypes: IMAGE_TYPES,
          })
        : null;

    const videoUrl =
      videoFile instanceof File && videoFile.name
        ? await uploadFile(videoFile, {
            folder: 'content-posts-videos',
            maxBytes: MAX_VIDEO_BYTES,
            allowedTypes: VIDEO_TYPES,
          })
        : null;

    const contentPost = await prisma.$transaction(async (tx) => {
      const highest = await tx.contentPost.findFirst({
        orderBy: { rang: 'desc' },
        select: { rang: true },
      });
      const nextRang = highest ? highest.rang + 1 : 0;

      return tx.contentPost.create({
        data: { title, category, description, date, imageUrl, videoUrl, rang: nextRang },
      });
    });

    return NextResponse.json(contentPost, { status: 201 });
  } catch (error) {
    if (error instanceof UploadError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error('Error creating content post:', error);
    return NextResponse.json({ error: 'Failed to create content post' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const limitParam = searchParams.get('limit');
    const take = limitParam ? Number.parseInt(limitParam, 10) : undefined;

    const contentPosts: ContentPost[] = await prisma.contentPost.findMany({
      orderBy: { rang: 'desc' },
      ...(take && !Number.isNaN(take) ? { take } : {}),
    });

    return NextResponse.json(contentPosts);
  } catch (error) {
    console.error('Error fetching content posts:', error);
    return NextResponse.json({ error: 'Failed to fetch content posts' }, { status: 500 });
  }
}
