'use client';

import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';

export interface CarouselImageItem {
  id: number;
  imageUrl: string;
}

export default function HomeHeroCarousel({ images }: { images: CarouselImageItem[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (images.length <= 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <motion.div
      animate={reduced ? undefined : { y: [0, -8, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      className="mx-auto w-full max-w-xl"
    >
      <div className="pulse-gold relative aspect-[4/3] w-full rounded-3xl bg-white/10 p-1 ring-1 ring-gold-300/30">
        <div className="relative h-full w-full overflow-hidden rounded-[20px] bg-brand-800/60 shadow-lift ring-1 ring-white/20">
          <AnimatePresence mode="wait">
            {images.length > 0 ? (
              <motion.div
                key={images[currentIndex].id}
                initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 1.07, rotate: 0.8 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                transition={{ duration: reduced ? 0.15 : 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={images[currentIndex].imageUrl}
                  alt="صورة من أنشطة الجمعية"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain"
                  priority
                />
              </motion.div>
            ) : (
              <motion.div
                key="fallback"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex flex-col items-center justify-center gap-3"
              >
                <Image
                  src="/kalima.jpg"
                  alt="شعار الجمعية الخيرية الكلمة الطيبة"
                  width={160}
                  height={160}
                  loading="eager"
                  className="rounded-full opacity-90 ring-4 ring-gold-300/30"
                />
                <span className="text-sm font-semibold text-brand-100">
                  الجمعية الخيرية الكلمة الطيبة
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-900/15 via-transparent to-gold-300/10"
          />
        </div>
      </div>

      {images.length > 1 && (
        <div className="mt-4 flex justify-center gap-1" aria-label="اختيار صورة">
          {images.map((image, index) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`عرض الصورة ${index + 1}`}
              aria-current={index === currentIndex}
              className="group flex h-11 w-6 items-center justify-center rounded-full"
            >
              <motion.span
                animate={{
                  width: index === currentIndex ? 28 : 10,
                  backgroundColor: index === currentIndex ? '#e9c46a' : 'rgba(255,255,255,0.4)',
                }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="h-2.5 rounded-full group-hover:bg-white/70"
              />
            </button>
          ))}
        </div>
      )}
    </motion.div>
  );
}
