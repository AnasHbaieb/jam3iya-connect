import { Suspense } from 'react';
import { NewsCard } from '../components/NewsCard';
import PageIntro from '../components/ui/PageIntro';
import { EmptyState, PageSkeleton } from '../components/ui/PageStates';
import { getContentPosts } from '@/lib/public-data';

export const dynamic = 'force-dynamic';

async function NewsContent() {
  const posts = await getContentPosts();

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <PageIntro
        eyebrow="أخبار الجمعية"
        title="مستجداتنا"
        description="تابع آخر الأخبار والفعاليات والمبادرات التي تنفذها الجمعية الخيرية الكلمة الطيبة."
      />
      {posts.length === 0 ? (
        <EmptyState title="لا توجد مستجدات لعرضها حالياً" />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {posts.map((post, index) => (
            <NewsCard key={post.id} post={post} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function NewPage() {
  return (
    <Suspense fallback={<PageSkeleton cards={4} />}>
      <NewsContent />
    </Suspense>
  );
}
