'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import ProjectCard, { type ProjectCardProduct } from './ProjectCard';
import SectionHeading from './ui/SectionHeading';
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
  const reduced = useReducedMotion();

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

  const cover = project?.imageUrl || project?.secondaryImageUrl || '/kalima.jpg';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-900/60 p-4 backdrop-blur-sm"
          onClick={onClose}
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function ProjectsShowcase({ products }: { products: HomeProject[] }) {
  const [selectedProject, setSelectedProject] = useState<HomeProject | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);

  const goTo = useCallback(
    (index: number, smooth = true) => {
      const strip = stripRef.current;
      if (!strip || products.length === 0) return;
      const nextIndex = ((index % products.length) + products.length) % products.length;
      const target = strip.children[nextIndex] as HTMLElement | undefined;
      target?.scrollIntoView({
        behavior: smooth ? 'smooth' : 'auto',
        inline: 'start',
        block: 'nearest',
      });
      setActiveIndex(nextIndex);
    },
    [products.length]
  );

  const handleScroll = useCallback(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const startEdge = strip.getBoundingClientRect().right;
    let closest = 0;
    let closestDistance = Infinity;
    Array.from(strip.children).forEach((child, index) => {
      const distance = Math.abs(child.getBoundingClientRect().right - startEdge);
      if (distance < closestDistance) {
        closestDistance = distance;
        closest = index;
      }
    });
    setActiveIndex(closest);
  }, []);

  useEffect(() => {
    if (paused || products.length <= 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const interval = setInterval(() => {
      setActiveIndex((current) => {
        const next = (current + 1) % products.length;
        const target = stripRef.current?.children[next] as HTMLElement | undefined;
        target?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
        return next;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [paused, products.length]);

  if (products.length === 0) {
    return <EmptyState title="لا توجد مشاريع معروضة حاليًا." />;
  }

  return (
    <>
      <SectionHeading title="مشاريعنا" />

      <div
        className="relative"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        {products.length > 1 && (
          <div className="mb-4 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              aria-label="المشروع التالي"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-brand-800 shadow-soft transition hover:-translate-y-0.5 hover:border-gold-300 hover:bg-gold-50 hover:shadow-lift"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span
              dir="ltr"
              className="min-w-14 text-center text-sm font-bold text-muted"
              aria-live="polite"
            >
              {activeIndex + 1} / {products.length}
            </span>
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              aria-label="المشروع السابق"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-brand-800 shadow-soft transition hover:-translate-y-0.5 hover:border-gold-300 hover:bg-gold-50 hover:shadow-lift"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}

        <div
          ref={stripRef}
          onScroll={handleScroll}
          className="hide-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-4 py-2 sm:mx-0 sm:gap-4 sm:px-0"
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
      </div>

      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
