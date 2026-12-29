"use client";

import Image from 'next/image';
import GlowCard from './motion/GlowCard';

export interface ProjectCardProduct {
  id: number;
  name: string;
  description: string;
  shortDescription: string | null;
  secondaryImageUrl: string | null;
}

interface ProjectCardProps {
  product: ProjectCardProduct;
  onClick: () => void;
}

export default function ProjectCard({ product, onClick }: ProjectCardProps) {
  return (
    <div className="w-[78vw] max-w-[220px] flex-none snap-start sm:w-56 lg:w-60">
      <GlowCard tilt={5} className="rounded-2xl">
        <button
          type="button"
          onClick={onClick}
          className="group flex h-full w-full flex-col items-center rounded-2xl p-6 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        >
          <div className="relative mb-4 flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-brand-50 ring-1 ring-gold-200/70 transition-shadow duration-300 group-hover:shadow-[0_0_0_6px_rgb(233_196_106_/_0.18)]">
            {product.secondaryImageUrl ? (
              <Image
                src={product.secondaryImageUrl}
                alt={product.name}
                fill
                sizes="64px"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
            ) : (
              <span className="text-xs text-muted">لا توجد صورة</span>
            )}
          </div>
          <h3 className="mb-2 line-clamp-1 text-lg font-bold text-brand-900">{product.name}</h3>
          <p className="line-clamp-3 text-sm leading-relaxed text-muted">
            {product.shortDescription || product.description}
          </p>
        </button>
      </GlowCard>
    </div>
  );
}
