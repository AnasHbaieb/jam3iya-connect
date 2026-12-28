import { Suspense } from 'react';
import Link from 'next/link';
import { Baby, HeartHandshake, Users } from 'lucide-react';
import HomeHeroCarousel from './components/HomeHeroCarousel';
import ProjectsShowcase from './components/ProjectsShowcase';
import { NewsCard } from './components/NewsCard';
import { ButtonLink } from './components/ui/Button';
import SectionHeading from './components/ui/SectionHeading';
import { PageSkeleton } from './components/ui/PageStates';
import { getCarouselImages, getContentPosts, getProducts } from '@/lib/public-data';

export const dynamic = 'force-dynamic';

async function HomeContent() {
  const [images, products, allPosts] = await Promise.all([
    getCarouselImages(),
    getProducts(),
    getContentPosts(),
  ]);

  const contentPosts = allPosts.slice(0, 2);
  const homeProjects = products.map((product) => ({
    id: product.id,
    name: product.name,
    description: product.description ?? product.shortDescription ?? '',
    shortDescription: product.shortDescription,
    secondaryImageUrl: product.secondaryImageUrl,
    imageUrl: product.imageUrl,
    category: product.category,
  }));

  return (
    <div className="flex flex-col">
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

          <HomeHeroCarousel images={images} />
        </div>
      </section>

      {/* المشاريع */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="مشاريعنا" />
          <ProjectsShowcase products={homeProjects} />
        </div>
      </section>

      {/* المستجدات */}
      {contentPosts.length > 0 && (
        <section className="py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading title="اخر المستجدات" />
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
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
              <span className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gold-100 text-gold-600 ring-1 ring-gold-200 transition-transform duration-200 group-hover:scale-105">
                <HeartHandshake className="h-8 w-8" />
              </span>
              <span className="mb-2 block text-xl font-bold text-brand-900">تطوع</span>
              <span className="leading-relaxed text-muted">
                شارك بوقتك وخبرتك وساعد في تحسين حياة الأطفال والأسر.
              </span>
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
  );
}

export default function Home() {
  return (
    <Suspense fallback={<PageSkeleton cards={3} />}>
      <HomeContent />
    </Suspense>
  );
}
