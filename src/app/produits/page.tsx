import { Suspense } from 'react';
import ProductsBrowser from '../components/ProductsBrowser';
import PageIntro from '../components/ui/PageIntro';
import { PageSkeleton } from '../components/ui/PageStates';
import { getProducts } from '@/lib/public-data';

export const dynamic = 'force-dynamic';

async function ProductsContent() {
  const products = await getProducts();

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <PageIntro
        eyebrow="مشاريع الخير"
        title="مشاريعنا"
        description="اطلع على مختلف المشاريع الخيرية للجمعية"
      />
      <ProductsBrowser products={products} />
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<PageSkeleton cards={6} />}>
      <ProductsContent />
    </Suspense>
  );
}
