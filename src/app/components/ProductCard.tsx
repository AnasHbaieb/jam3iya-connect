'use client';

import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ImageOff, X } from 'lucide-react';
import GlowCard from './motion/GlowCard';
import { ParallaxImage } from './motion/Parallax';

interface ProductProps {
  id: number;
  name: string;
  imageUrl?: string | null;
  secondaryImageUrl?: string | null;
  category?: string | null;
  description?: string | null;
  shortDescription?: string | null;
}

export default function ProductCard({
  id,
  name,
  imageUrl,
  secondaryImageUrl,
  category,
  description,
  shortDescription,
}: ProductProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const reduced = useReducedMotion();
  const cover = imageUrl || secondaryImageUrl || null;

  useEffect(() => {
    if (!isModalOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsModalOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isModalOpen]);

  return (
    <>
      <GlowCard tilt={3} className="rounded-3xl">
        <div className="group flex h-full flex-col overflow-hidden rounded-3xl bg-transparent">
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-brand-50"
          aria-label={`عرض تفاصيل ${name}`}
        >
          {cover ? (
            <ParallaxImage>
              <Image
                src={cover}
                alt={name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
            </ParallaxImage>
          ) : (
            <span className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted">
              <ImageOff className="h-9 w-9" />
              <span className="text-sm font-semibold">لا توجد صورة</span>
            </span>
          )}
          {category && (
            <span className="absolute right-3 top-3 rounded-full bg-gold-400 px-3 py-1 text-xs font-bold text-brand-900 shadow-soft">
              {category}
            </span>
          )}
        </button>

        <div className="flex flex-1 flex-col gap-2 p-5">
          <h2 className="text-lg font-bold text-brand-900">{name}</h2>
          <p className="line-clamp-2 flex-1 text-sm leading-relaxed text-muted">
            {shortDescription || description || 'لا يوجد وصف متاح لهذا المشروع.'}
          </p>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="mt-2 inline-flex min-h-11 w-fit items-center text-sm font-bold text-brand-600 transition hover:text-brand-800"
          >
            عرض التفاصيل ←
          </button>
        </div>
        </div>
      </GlowCard>

      <AnimatePresence>
      {isModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-900/60 p-4 backdrop-blur-sm"
          onClick={() => setIsModalOpen(false)}
          role="presentation"
        >
          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white shadow-lift ring-1 ring-gold-200/60"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`product-modal-${id}`}
          >
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              aria-label="إغلاق"
              className="absolute left-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-brand-800 shadow-soft ring-1 ring-line transition hover:bg-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[4/3] w-full bg-brand-50">
              {cover ? (
                <Image
                  src={cover}
                  alt={name}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-contain"
                  priority
                />
              ) : (
                <span className="flex h-full w-full items-center justify-center text-muted">
                  <ImageOff className="h-10 w-10" />
                </span>
              )}
            </div>

            <div className="space-y-4 p-6 sm:p-8">
              <h2 id={`product-modal-${id}`} className="text-2xl font-bold text-brand-900">
                {name}
              </h2>
              <p className="text-base leading-relaxed text-muted">
                {description || shortDescription || 'لا يوجد وصف متاح لهذا المشروع.'}
              </p>
              {category && (
                <span className="inline-flex rounded-full bg-gold-100 px-3 py-1 text-sm font-bold text-gold-700 ring-1 ring-gold-200">
                  {category}
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
    </>
  );
}
