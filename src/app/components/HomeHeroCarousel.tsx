'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

export interface CarouselImageItem {
  id: number;
  imageUrl: string;
}

export default function HomeHeroCarousel({ images }: { images: CarouselImageItem[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="mx-auto w-full max-w-xl">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-white/10 shadow-lift ring-1 ring-white/20">
        {images.length > 0 ? (
          <div key={currentIndex} className="animate-fade-up absolute inset-0">
            <Image
              src={images[currentIndex].imageUrl}
              alt="صورة من أنشطة الجمعية"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain"
              priority
            />
          </div>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            <Image
              src="/kalima.jpg"
              alt="شعار الجمعية الخيرية الكلمة الطيبة"
              width={160}
              height={160}
              loading="eager"
              className="rounded-full opacity-90"
            />
            <span className="text-sm font-semibold text-brand-100">
              الجمعية الخيرية الكلمة الطيبة
            </span>
          </div>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-4 flex justify-center gap-2" aria-label="اختيار صورة">
          {images.map((image, index) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`عرض الصورة ${index + 1}`}
              aria-current={index === currentIndex}
              className="group flex h-11 w-6 items-center justify-center rounded-full"
            >
              <span
                className={`h-2.5 rounded-full transition-all duration-200 ${
                  index === currentIndex
                    ? 'w-7 bg-gold-300'
                    : 'w-2.5 bg-white/40 group-hover:bg-white/70'
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
