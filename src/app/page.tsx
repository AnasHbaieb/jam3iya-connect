import { Suspense } from 'react';
import Link from 'next/link';
import { Baby, Briefcase, ChevronDown, HeartHandshake, Layers, Newspaper, Users } from 'lucide-react';
import HomeHeroCarousel from './components/HomeHeroCarousel';
import ProjectsShowcase from './components/ProjectsShowcase';
import { NewsCard } from './components/NewsCard';
import MarqueeRibbon from './components/MarqueeRibbon';
import GlowCard from './components/motion/GlowCard';
import AnimatedCounter from './components/motion/AnimatedCounter';
import Magnetic from './components/motion/Magnetic';
import Parallax from './components/motion/Parallax';
import Reveal from './components/motion/Reveal';
import SplitWords from './components/motion/SplitWords';
import { Stagger, StaggerItem } from './components/motion/Stagger';
import { ButtonLink } from './components/ui/Button';
import SectionHeading from './components/ui/SectionHeading';
import { PageSkeleton } from './components/ui/PageStates';
import { getCarouselImages, getContentPosts, getProducts } from '@/lib/public-data';

export const dynamic = 'force-dynamic';

const HERO_DUST = [
  { left: '8%', delay: '0s', duration: '9s', dx: '16px' },
  { left: '18%', delay: '2.1s', duration: '11s', dx: '-12px' },
  { left: '30%', delay: '4.3s', duration: '8.5s', dx: '10px' },
  { left: '44%', delay: '1.2s', duration: '10.5s', dx: '-14px' },
  { left: '58%', delay: '3.4s', duration: '9.5s', dx: '18px' },
  { left: '72%', delay: '0.7s', duration: '12s', dx: '-10px' },
  { left: '86%', delay: '5s', duration: '10s', dx: '14px' },
  { left: '94%', delay: '2.8s', duration: '8s', dx: '-16px' },
];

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

  const categoryCount = new Set(homeProjects.map((project) => project.category).filter(Boolean)).size;
  const stats = [
    { icon: Briefcase, value: homeProjects.length, label: 'مشروع معروض' },
    { icon: Newspaper, value: allPosts.length, label: 'خبر ومستجدّ' },
    { icon: Layers, value: categoryCount, label: 'مجال عمل' },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="hero-mesh-luxe relative overflow-hidden" dir="rtl">
        <div
          aria-hidden
          className="hero-aurora pointer-events-none absolute -right-28 -top-28 h-[420px] w-[420px] rounded-full bg-gold-400/15 blur-3xl"
        />
        <div
          aria-hidden
          className="hero-aurora-slow pointer-events-none absolute -bottom-32 -left-24 h-[380px] w-[380px] rounded-full bg-brand-400/25 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, #e9c46a 1px, transparent 0)',
            backgroundSize: '34px 34px',
          }}
        />
        {HERO_DUST.map((dot, index) => (
          <span
            key={index}
            aria-hidden
            className="gold-dust"
            style={
              {
                left: dot.left,
                '--dust-delay': dot.delay,
                '--dust-duration': dot.duration,
                '--dust-x': dot.dx,
              } as React.CSSProperties
            }
          />
        ))}

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 md:py-20 lg:px-8">
          <div className="space-y-6 text-center md:text-right">
            <h1 className="text-balance text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              <SplitWords text="معاً نصنع الأثر" wordClassName="gold-shimmer-text" delay={0.45} />
            </h1>
            <Reveal immediate delay={0.2}>
              <p className="text-balance text-lg font-semibold leading-relaxed text-white/90 sm:text-xl md:text-2xl">
                &quot;مساهمتك.. تتحول النية الطيبة إلى واقع ملموس&quot;
              </p>
            </Reveal>
            <Reveal immediate delay={0.32}>
              <div className="flex flex-wrap justify-center gap-3 md:justify-start">
                <Magnetic>
                  <ButtonLink href="/produits" variant="gold" size="lg">
                    مشاريعنا
                  </ButtonLink>
                </Magnetic>
                <Magnetic>
                  <ButtonLink
                    href="/tataw3"
                    variant="secondary"
                    size="lg"
                    className="bg-white/10 text-white ring-white/25 backdrop-blur-sm hover:bg-white/20 hover:ring-white/40"
                  >
                    تطوع معنا
                  </ButtonLink>
                </Magnetic>
              </div>
            </Reveal>
          </div>

          <Reveal immediate delay={0.18} y={30} direction="left">
            <Parallax speed={36}>
              <HomeHeroCarousel images={images} />
            </Parallax>
          </Reveal>
        </div>

        <a
          href="#projects"
          className="group relative mx-auto mb-6 hidden flex-col items-center gap-1 text-sm font-bold text-white/80 transition hover:text-gold-300 sm:flex"
          aria-label="مرّر لأسفل لاكتشاف المشاريع"
        >
          اكتشف المزيد
          <ChevronDown className="animate-scroll-cue h-6 w-6 text-gold-300 transition-transform duration-300 group-hover:scale-125" />
        </a>
      </section>

      <MarqueeRibbon items={homeProjects.map((project) => project.name)} />

      {stats.some((stat) => stat.value > 0) && (
        <section aria-label="أرقام الجمعية" className="py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal direction="scale">
              <div className="gradient-pan grid grid-cols-3 divide-x divide-white/10 rounded-3xl bg-gradient-to-l from-brand-900 via-brand-800 to-brand-900 px-2 py-6 shadow-lift ring-1 ring-gold-300/25 sm:px-8">
                {stats.map((stat) => (
                  <div key={stat.label} className="group flex flex-col items-center gap-1 text-center">
                    <stat.icon className="mb-1 h-6 w-6 text-gold-300 transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-1 group-hover:scale-125" />
                    <AnimatedCounter value={stat.value} className="text-3xl font-bold text-white sm:text-4xl" />
                    <span className="text-xs font-bold text-brand-100 sm:text-sm">{stat.label}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* المشاريع */}
      <section id="projects" className="scroll-mt-24 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
            <Reveal className="mt-10 text-center">
              <ButtonLink href="/new" variant="primary" size="md">
                عرض المزيد من المستجدات
              </ButtonLink>
            </Reveal>
          </div>
        </section>
      )}

      {/* الانخراط والتطوع والتكفل */}
      <section className="pb-16 pt-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <StaggerItem className="h-full">
              <GlowCard>
                <div className="p-6 text-center sm:p-8">
                  <div className="icon-bounce animate-float-slow mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                    <Users className="h-8 w-8" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-brand-900">انخرط</h3>
                  <p className="leading-relaxed text-muted">
                    كن جزءًا من عائلتنا وساهم في دعم الأطفال والأسر عبر الانخراط في الجمعية.
                  </p>
                </div>
              </GlowCard>
            </StaggerItem>

            <StaggerItem className="h-full">
              <GlowCard>
                <Link href="/tataw3" className="block p-6 text-center sm:p-8">
                  <div
                    className="icon-bounce animate-float-slow mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gold-100 text-gold-600 ring-1 ring-gold-200"
                    style={{ animationDelay: '1.2s' }}
                  >
                    <HeartHandshake className="h-8 w-8" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-brand-900">تطوع</h3>
                  <p className="leading-relaxed text-muted">
                    شارك بوقتك وخبرتك وساعد في تحسين حياة الأطفال والأسر.
                  </p>
                </Link>
              </GlowCard>
            </StaggerItem>

            <StaggerItem className="h-full">
              <GlowCard>
                <div className="p-6 text-center sm:p-8">
                  <div
                    className="icon-bounce animate-float-slow mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-600 ring-1 ring-brand-100"
                    style={{ animationDelay: '2.4s' }}
                  >
                    <Baby className="h-8 w-8" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-brand-900">اكفل يتيم</h3>
                  <p className="leading-relaxed text-muted">
                    تبنَّ كفالة يتيم وكن له سنداً وعائلة بديلة توفر له الرعاية والتعليم.
                  </p>
                </div>
              </GlowCard>
            </StaggerItem>
          </Stagger>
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
