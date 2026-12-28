'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import ProjectCard, { type ProjectCardProduct } from './ProjectCard';
import { EmptyState } from './ui/PageStates';

export interface HomeProject extends ProjectCardProduct {
  imageUrl?: string | null;
  description: string;
  category: string;
}

function ProjectDetailModal({
  project,
  onClose,
}: {
  project: HomeProject | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const cover = project.imageUrl || project.secondaryImageUrl || '/kalima.jpg';

  return (
    <div
      className="animate-fade-up fixed inset-0 z-50 flex items-center justify-center bg-brand-900/60 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white shadow-lift"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق"
          className="absolute left-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-brand-800 shadow-soft ring-1 ring-line transition hover:bg-white"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative aspect-[4/3] w-full bg-brand-50">
          <Image
            src={cover}
            alt={project.name}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-contain"
          />
        </div>

        <div className="space-y-4 p-6 sm:p-8">
          <h2 id="project-modal-title" className="text-2xl font-bold text-brand-900">
            {project.name}
          </h2>
          <p className="text-lg leading-relaxed text-muted">{project.description}</p>
          {project.category && (
            <span className="inline-flex rounded-full bg-gold-100 px-3 py-1 text-sm font-bold text-gold-700 ring-1 ring-gold-200">
              {project.category}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProjectsShowcase({ products }: { products: HomeProject[] }) {
  const [selectedProject, setSelectedProject] = useState<HomeProject | null>(null);

  if (products.length === 0) {
    return <EmptyState title="لا توجد مشاريع معروضة حاليًا." />;
  }

  return (
    <>
      <div
        className="hide-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 py-2 sm:mx-0 sm:gap-6 sm:px-0"
        dir="rtl"
        aria-label="مشاريعنا"
      >
        {products.map((product) => (
          <ProjectCard
            key={product.id}
            product={product}
            onClick={() => setSelectedProject(product)}
          />
        ))}
      </div>
      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
