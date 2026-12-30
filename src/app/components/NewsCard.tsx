import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, CalendarDays, ImageOff } from 'lucide-react';
import GlowCard from './motion/GlowCard';
import { ParallaxImage } from './motion/Parallax';
import Reveal from './motion/Reveal';

export interface ContentPost {
  id: number;
  imageUrl?: string | null;
  title: string;
  category?: string | null;
  date?: string | null;
  excerpt?: string | null;
}

interface NewsCardProps {
  post: ContentPost;
  index?: number;
}

function formatDate(dateValue?: string | null): string {
  if (!dateValue) return '';
  const dateObj = new Date(dateValue);
  if (Number.isNaN(dateObj.getTime())) return dateValue;
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const day = String(dateObj.getDate()).padStart(2, '0');
  return `${year}/${month}/${day}`;
}

export function NewsCard({ post, index = 0 }: NewsCardProps) {
  const formattedDate = formatDate(post.date);

  return (
    <Reveal delay={Math.min(index * 0.08, 0.32)} className="h-full">
      <GlowCard tilt={3} className="border-brand-900/10 bg-brand-900">
        <article className="group relative flex min-h-[22rem] flex-col overflow-hidden rounded-3xl bg-brand-900">
          <div className="relative h-56 w-full overflow-hidden sm:h-64">
            {post.imageUrl ? (
              <ParallaxImage>
                <Image
                  src={post.imageUrl}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                  priority={index < 2}
                />
              </ParallaxImage>
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-700 to-brand-900 text-brand-100">
                <div className="flex flex-col items-center gap-2 opacity-80">
                  <ImageOff className="h-10 w-10" />
                  <span className="text-sm font-medium">لا توجد صورة</span>
                </div>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-900 via-brand-900/40 to-transparent" />
          </div>

          <div className="relative flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                {post.category && (
                  <span className="inline-flex rounded-full bg-gold-400 px-3 py-1 text-xs font-bold text-brand-900 shadow-soft">
                    {post.category}
                  </span>
                )}
                {formattedDate && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-brand-100 ring-1 ring-white/15">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {formattedDate}
                  </span>
                )}
              </div>

              <h2 className="text-xl font-bold leading-snug text-white sm:text-2xl">
                {post.title.replace(/\n/g, ' ')}
              </h2>

              {post.excerpt && (
                <p className="line-clamp-2 text-sm leading-relaxed text-brand-100/85">
                  {post.excerpt}
                </p>
              )}
            </div>

            <Link
              href={`/news/${post.id}`}
              className="sheen-button inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white ring-1 ring-white/20 transition hover:bg-gold-400 hover:text-brand-900 hover:ring-gold-300"
            >
              التفاصيل
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            </Link>
          </div>
        </article>
      </GlowCard>
    </Reveal>
  );
}
