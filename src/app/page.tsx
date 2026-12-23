//page.tsx
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Baby, HeartHandshake, Users, X } from "lucide-react";
import { NewsCard, ContentPost } from "./components/NewsCard";
import ProjectCard from "./components/ProjectCard";
import { ButtonLink } from "./components/ui/Button";
import SectionHeading from "./components/ui/SectionHeading";

interface Product {
  id: number;
  name: string;
  description: string;
  shortDescription: string | null;
  imageUrl: string | null;
  secondaryImageUrl: string | null;
  category: string;
  isNew: boolean;
  createdAt: string;
  updatedAt: string;
  rang: number;
}

// مكون عرض تفاصيل المشروع
function ProjectDetailModal({
  project,
  isOpen,
  onClose,
}: {
  project: Product | null;
  isOpen: boolean;
  onClose: () => void;
}) {
  if (!isOpen || !project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-brand-900/60 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="animate-fade-up relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white shadow-lift"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <button
          onClick={onClose}
          aria-label="إغلاق"
          className="absolute left-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-brand-800 shadow-soft ring-1 ring-line transition hover:bg-white"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative aspect-[4/3] w-full bg-brand-50">
          <Image
            src={project.imageUrl || project.secondaryImageUrl || '/kalima.jpg'}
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

export default function Home() {
  const [images, setImages] = useState<string[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [products, setProducts] = useState<Product[]>([]);
  const [contentPosts, setContentPosts] = useState<ContentPost[]>([]);
  const [selectedProject, setSelectedProject] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await fetch('/api/carousel-images');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setImages(data.map((img: { imageUrl: string }) => img.imageUrl));
      } catch (error) {
        console.error("Error fetching carousel images:", error);
      }
    };

    fetchImages();
  }, []);

  useEffect(() => {
    if (images.length <= 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [images]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('/api/products');
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'فشل في جلب البيانات');
        }
        const data: Product[] = await response.json();
        setProducts(data.sort((a, b) => a.rang - b.rang));
      } catch (err: unknown) {
        console.error('Error:', err);
      }
    };

    const fetchContentPosts = async () => {
      try {
        const response = await fetch('/api/content-posts?limit=2');
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'فشل في جلب المستجدات');
        }
        const data: ContentPost[] = await response.json();
        setContentPosts(data);
      } catch (err: unknown) {
        console.error('Error fetching content posts:', err);
      }
    };

    fetchProducts();
    fetchContentPosts();
  }, []);

  const handleProjectClick = (project: Product) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex-grow">
        {/* Hero Section */}
        <section className="hero-mesh relative overflow-hidden" dir="rtl">
          <div
            aria-hidden
            className="animate-float-slow pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-400/10 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-brand-400/20 blur-3xl"
          />

          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 md:grid-cols-2 md:py-16 lg:px-8">
            <div className="space-y-6 text-center md:text-right">
              <h1 className="text-balance text-4xl font-bold leading-tight text-gold-300 sm:text-5xl lg:text-6xl">
                معاً نصنع الأثر
              </h1>
              <p className="text-balance text-lg font-semibold leading-relaxed text-white/90 sm:text-xl md:text-2xl">
                &quot;مساهمتك.. تتحول النية الطيبة إلى واقع ملموس&quot;
              </p>
              <div className="flex flex-wrap justify-center gap-3 md:justify-start">
                <ButtonLink href="/produits" variant="gold" size="lg">
                  مشاريعنا
                </ButtonLink>
                <ButtonLink
                  href="/tataw3"
                  variant="secondary"
                  size="lg"
                  className="bg-white/10 text-white ring-white/25 hover:bg-white/20 hover:ring-white/40"
                >
                  تطوع معنا
                </ButtonLink>
              </div>
            </div>

            {/* Carousel */}
            <div className="mx-auto w-full max-w-xl">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-white/10 shadow-lift ring-1 ring-white/20">
                {images.length > 0 ? (
                  <div key={currentImageIndex} className="animate-fade-up absolute inset-0">
                    <Image
                      src={images[currentImageIndex]}
                      alt="صورة من أنشطة الجمعية"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-contain"
                      priority
                    />
                  </div>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Image
                      src="/kalima.jpg"
                      alt="شعار الجمعية الخيرية الكلمة الطيبة"
                      width={160}
                      height={160}
                      className="rounded-full opacity-90"
                    />
                  </div>
                )}
              </div>

              {images.length > 1 && (
                <div className="mt-4 flex justify-center gap-2">
                  {images.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setCurrentImageIndex(index)}
                      aria-label={`عرض الصورة ${index + 1}`}
                      aria-current={index === currentImageIndex}
                      className={`h-2.5 rounded-full transition-all duration-200 ${
                        index === currentImageIndex
                          ? 'w-7 bg-gold-300'
                          : 'w-2.5 bg-white/40 hover:bg-white/70'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* المشاريع */}
        <section className="py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading title="مشاريعنا" />

            {products.length === 0 ? (
              <p className="rounded-2xl border border-line bg-white p-6 text-center text-muted shadow-soft">
                لا توجد مشاريع معروضة حاليًا.
              </p>
            ) : (
              <div
                className="hide-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 py-2 sm:mx-0 sm:gap-6 sm:px-0"
                dir="rtl"
                aria-label="مشاريعنا"
              >
                {products.map((product) => (
                  <ProjectCard
                    key={product.id}
                    product={product}
                    onClick={() => handleProjectClick(product)}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* مكون عرض تفاصيل المشروع */}
        <ProjectDetailModal
          project={selectedProject}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />

        {/* المستجدات */}
        {contentPosts.length > 0 && (
          <section className="py-14">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <SectionHeading title="اخر المستجدات" />
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                {contentPosts.map((post, index) => (
                  <NewsCard key={post.id} post={post} index={index} />
                ))}
              </div>
              <div className="mt-10 text-center">
                <ButtonLink href="/new" variant="primary" size="md">
                  عرض المزيد من المستجدات
                </ButtonLink>
              </div>
            </div>
          </section>
        )}

        {/* الانخراط والتطوع والتكفل */}
        <section className="pb-16 pt-4">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              <article className="group rounded-2xl border border-line bg-white p-8 text-center shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-lift">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition-transform duration-200 group-hover:scale-105">
                  <Users className="h-8 w-8" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-brand-900">انخرط</h3>
                <p className="leading-relaxed text-muted">
                  كن جزءًا من عائلتنا وساهم في دعم الأطفال والأسر عبر الانخراط في الجمعية.
                </p>
              </article>

              <Link
                href="/tataw3"
                className="group rounded-2xl border border-line bg-white p-8 text-center shadow-soft transition-all duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift"
              >
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gold-100 text-gold-600 ring-1 ring-gold-200 transition-transform duration-200 group-hover:scale-105">
                  <HeartHandshake className="h-8 w-8" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-brand-900">تطوع</h3>
                <p className="leading-relaxed text-muted">
                  شارك بوقتك وخبرتك وساعد في تحسين حياة الأطفال والأسر.
                </p>
              </Link>

              <article className="group rounded-2xl border border-line bg-white p-8 text-center shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-lift">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition-transform duration-200 group-hover:scale-105">
                  <Baby className="h-8 w-8" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-brand-900">اكفل يتيم</h3>
                <p className="leading-relaxed text-muted">
                  تبنَّ كفالة يتيم وكن له سنداً وعائلة بديلة توفر له الرعاية والتعليم.
                </p>
              </article>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
