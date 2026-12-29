import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowRight, CalendarDays, Tag } from 'lucide-react';
import Reveal from '@/app/components/motion/Reveal';
import { getContentPostById } from '@/lib/public-data';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) return {};
  const post = await getContentPostById(numericId);
  return post ? { title: post.title, description: post.excerpt ?? undefined } : {};
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  const year = new Intl.DateTimeFormat('en-US', { year: 'numeric', calendar: 'gregory' }).format(date);
  const month = new Intl.DateTimeFormat('en-US', { month: '2-digit', calendar: 'gregory' }).format(date);
  const day = new Intl.DateTimeFormat('en-US', { day: '2-digit', calendar: 'gregory' }).format(date);
  return `${year}/${month}/${day}`;
}

export default async function ContentPostDetailPage({ params }: PageProps) {
  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) notFound();

  const post = await getContentPostById(numericId);
  if (!post) notFound();

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:px-6 sm:py-12 lg:px-8" dir="rtl">
      <Link
        href="/new"
        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-brand-700 shadow-soft ring-1 ring-line transition hover:bg-brand-50"
      >
        <ArrowRight className="h-4 w-4" />
        العودة إلى المستجدات
      </Link>

      <Reveal immediate>
      <article className="overflow-hidden rounded-3xl border border-line bg-white shadow-soft ring-1 ring-gold-100">
        <div className="hero-mesh px-6 py-6 sm:px-8">
          <h1 className="text-2xl font-bold text-gold-300 sm:text-3xl">تفاصيل المستجد</h1>
        </div>

        <div className="space-y-8 p-6 sm:p-8">
          <div className="space-y-5">
            <h2 className="text-balance text-2xl font-bold leading-tight text-brand-900 sm:text-3xl lg:text-4xl">
              {post.title}
            </h2>

            <div className="flex flex-wrap items-center gap-3 text-sm">
              {post.category && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-100 px-3 py-1.5 font-bold text-gold-700 ring-1 ring-gold-200">
                  <Tag className="h-3.5 w-3.5" />
                  الصنف: {post.category}
                </span>
              )}
              {post.date && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 font-semibold text-brand-800 ring-1 ring-brand-100">
                  <CalendarDays className="h-3.5 w-3.5" />
                  التاريخ: {formatDate(post.date)}
                </span>
              )}
            </div>
          </div>

          {post.imageUrl && (
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-brand-50 shadow-soft ring-1 ring-line">
              <Image
                src={post.imageUrl}
                alt={post.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
                priority
              />
            </div>
          )}

          {post.videoUrl && (
            <div className="overflow-hidden rounded-2xl bg-brand-900 shadow-soft ring-1 ring-line">
              <video src={post.videoUrl} controls className="aspect-video w-full bg-black" />
            </div>
          )}

          {post.description && (
            <div className="rounded-2xl border border-line bg-cream p-6 sm:p-8">
              <p className="whitespace-pre-line text-base leading-loose text-ink sm:text-lg">
                {post.description}
              </p>
            </div>
          )}
        </div>
      </article>
      </Reveal>
    </div>
  );
}
