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
    <div className="flex-none w-[85vw] max-w-xs sm:w-72 sm:max-w-none snap-start">
      <div
        className="p-6 rounded-lg shadow-md bg-gray-100 cursor-pointer hover:shadow-lg transition-shadow duration-300 h-[250px]"
        onClick={onClick}
      >
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 relative overflow-hidden">
          {product.secondaryImageUrl ? (
            <Image
              src={product.secondaryImageUrl}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              style={{ objectFit: 'cover' }}
              className="rounded-full"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
              لا توجد صورة
            </div>
          )}
        </div>
        <h3 className="text-xl font-bold text-center mb-2">{product.name}</h3>
        <p className="text-gray-600 text-center text-sm">
          {product.shortDescription || product.description}
        </p>
      </div>
    </div>
  );
}
