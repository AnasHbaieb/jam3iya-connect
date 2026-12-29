'use client';

import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import ProductCard from './ProductCard';
import { EmptyState } from './ui/PageStates';
import Reveal from './motion/Reveal';

export interface PublicProduct {
  id: number;
  name: string;
  description: string | null;
  shortDescription: string | null;
  imageUrl: string | null;
  secondaryImageUrl: string | null;
  category: string;
}

const CATEGORIES = ['جميع', 'مشاريع شهرية', 'مشاريع موسمية', 'مشاريع ظرفية'] as const;
type Category = (typeof CATEGORIES)[number];

export default function ProductsBrowser({ products }: { products: PublicProduct[] }) {
  const [selectedCategory, setSelectedCategory] = useState<Category>('جميع');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      const matchSearch =
        query === '' ||
        product.name.toLowerCase().includes(query) ||
        (product.description ?? '').toLowerCase().includes(query);
      const matchesCategory =
        selectedCategory === 'جميع' || product.category === selectedCategory;
      return matchSearch && matchesCategory;
    });
  }, [products, selectedCategory, searchQuery]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-4 shadow-soft lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="تصفية حسب الصنف">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                setSelectedCategory(category);
                setSearchQuery('');
              }}
              aria-pressed={selectedCategory === category}
              className={
                selectedCategory === category
                  ? 'inline-flex min-h-11 items-center rounded-full bg-brand-700 px-4 py-2 text-sm font-bold text-white shadow-soft transition'
                  : 'inline-flex min-h-11 items-center rounded-full bg-cream px-4 py-2 text-sm font-bold text-brand-800 ring-1 ring-line transition hover:bg-brand-50 hover:ring-brand-200'
              }
            >
              {category}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            aria-label="ابحث عن المشروع"
            placeholder="ابحث عن المشروع..."
            value={searchQuery}
            onChange={(event) => {
              setSearchQuery(event.target.value);
              if (event.target.value) setSelectedCategory('جميع');
            }}
            className="form-input pr-10"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="مسح البحث"
              className="absolute left-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:text-brand-700"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <EmptyState
          title="لم يتم العثور على مشاريع مطابقة"
          description="جرّب تغيير الصنف أو كلمات البحث للعثور على المشاريع التي تهمّك."
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product, index) => (
            <Reveal key={product.id} delay={Math.min(index * 0.05, 0.3)} className="h-full">
              <ProductCard {...product} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
