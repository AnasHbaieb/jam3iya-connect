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

type ContentPost = Awaited<ReturnType<typeof prisma.contentPost.findFirst>>;

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const id = Number((await params).id);
    if (Number.isNaN(id)) {
      return NextResponse.json({ error: 'Invalid content post id' }, { status: 400 });
    }

    const contentPost = await prisma.contentPost.findUnique({ where: { id } });
    if (!contentPost) {
      return NextResponse.json({ error: 'Content post not found' }, { status: 404 });
    }

    return NextResponse.json({
      ...contentPost,
      date: contentPost.date ? new Date(contentPost.date).toISOString().split('T')[0] : null,
    });
  } catch (error) {
    console.error('Error fetching content post:', error);
    return NextResponse.json({ error: 'Failed to fetch content post' }, { status: 500 });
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
      return NextResponse.json({ error: 'Invalid content post id' }, { status: 400 });
    }

    const formData = await request.formData();
    const title = (formData.get('title') as string | null)?.trim();
    const category = formData.get('category') as string | null;
    const description = formData.get('description') as string | null;
    const date = formData.get('date') as string | null;
    const imageFile = formData.get('image');
    const videoFile = formData.get('video');

    const existingContentPost: ContentPost | null = await prisma.contentPost.findUnique({
      where: { id },
    });
    if (!existingContentPost) {
      return NextResponse.json({ error: 'Content post not found' }, { status: 404 });
    }

    const imageUrl =
      imageFile instanceof File && imageFile.name
        ? await uploadFile(imageFile, {
            folder: 'content-posts-images',
            maxBytes: MAX_IMAGE_BYTES,
            allowedTypes: IMAGE_TYPES,
          })
        : existingContentPost.imageUrl;

    const videoUrl =
      videoFile instanceof File && videoFile.name
        ? await uploadFile(videoFile, {
            folder: 'content-posts-videos',
            maxBytes: MAX_VIDEO_BYTES,
            allowedTypes: VIDEO_TYPES,
          })
        : existingContentPost.videoUrl;

    const updatedContentPost = await prisma.contentPost.update({
      where: { id },
      data: {
        title: title || existingContentPost.title,
        category: category ?? existingContentPost.category,
        description: description ?? existingContentPost.description,
        date: date ?? existingContentPost.date,
        imageUrl,
        videoUrl,
      },
    });

    return NextResponse.json(updatedContentPost);
  } catch (error) {
    if (error instanceof UploadError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error('Error updating content post:', error);
    return NextResponse.json({ error: 'Failed to update content post' }, { status: 500 });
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
      return NextResponse.json({ error: 'Invalid content post id' }, { status: 400 });
    }

    const contentPost = await prisma.contentPost.delete({ where: { id } });
    return NextResponse.json(contentPost);
  } catch (error) {
    console.error('Error deleting content post:', error);
    return NextResponse.json({ error: 'Failed to delete content post' }, { status: 500 });
  }
}
