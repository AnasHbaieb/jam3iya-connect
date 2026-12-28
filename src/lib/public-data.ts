import { unstable_cache } from 'next/cache';
import { prisma } from '@/lib/prisma';

const REVALIDATE_SECONDS = 60;

async function safeQuery<T>(query: () => Promise<T>, fallback: T, label: string): Promise<T> {
  try {
    return await query();
  } catch (error) {
    console.error(`[public-data] Failed to load ${label}:`, error);
    return fallback;
  }
}

export const getCarouselImages = unstable_cache(
  () =>
    safeQuery(
      () => prisma.carouselImage.findMany({ orderBy: { order: 'asc' } }),
      [],
      'carousel images'
    ),
  ['public-carousel-images'],
  { revalidate: REVALIDATE_SECONDS, tags: ['carousel-images'] }
);

export const getProducts = unstable_cache(
  () =>
    safeQuery(
      () => prisma.product.findMany({ orderBy: { rang: 'asc' } }),
      [],
      'products'
    ),
  ['public-products'],
  { revalidate: REVALIDATE_SECONDS, tags: ['products'] }
);

export const getContentPosts = unstable_cache(
  () =>
    safeQuery(
      () => prisma.contentPost.findMany({ orderBy: { rang: 'desc' } }),
      [],
      'content posts'
    ),
  ['public-content-posts'],
  { revalidate: REVALIDATE_SECONDS, tags: ['content-posts'] }
);

export const getContentPostById = unstable_cache(
  (id: number) =>
    safeQuery(
      () => prisma.contentPost.findUnique({ where: { id } }),
      null,
      `content post ${id}`
    ),
  ['public-content-post'],
  { revalidate: REVALIDATE_SECONDS, tags: ['content-posts'] }
);

export const getRichTextContent = unstable_cache(
  (pageName: string) =>
    safeQuery(
      () => prisma.pageContent.findUnique({ where: { pageName } }),
      null,
      `rich text ${pageName}`
    ),
  ['public-rich-text'],
  { revalidate: REVALIDATE_SECONDS, tags: ['page-content'] }
);

export const getPageDocuments = unstable_cache(
  (pageName: string) =>
    safeQuery(
      async () => {
        const page = await prisma.pageContent.findUnique({
          where: { pageName },
          include: { documents: true },
        });
        return page?.documents ?? [];
      },
      [],
      `documents ${pageName}`
    ),
  ['public-page-documents'],
  { revalidate: REVALIDATE_SECONDS, tags: ['page-documents'] }
);
