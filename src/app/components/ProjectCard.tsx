"use client";

import Image from 'next/image';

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
    <div className="w-[85vw] max-w-xs flex-none snap-start sm:w-72 sm:max-w-none">
      <button
        type="button"
        onClick={onClick}
        className="group flex h-full w-full flex-col items-center rounded-2xl border border-line bg-white p-6 text-center shadow-soft transition-all duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
      >
        <div className="relative mb-4 flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-brand-50 ring-1 ring-brand-100">
          {product.secondaryImageUrl ? (
            <Image
              src={product.secondaryImageUrl}
              alt={product.name}
              fill
              sizes="64px"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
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
    </div>
  );
}
