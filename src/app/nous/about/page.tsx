import DOMPurify from 'isomorphic-dompurify';
import PageIntro from '@/app/components/ui/PageIntro';
import { EmptyState } from '@/app/components/ui/PageStates';
import { getRichTextContent } from '@/lib/public-data';

export const dynamic = 'force-dynamic';

export default async function AboutPage() {
  const pageContent = await getRichTextContent('about');
  const content = pageContent?.content?.trim()
    ? DOMPurify.sanitize(pageContent.content)
    : '';

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12 lg:px-8" dir="rtl">
      <PageIntro
        eyebrow="من نحن"
        title="تعريف الجمعية"
        description="تعرّف على رسالة الجمعية الخيرية الكلمة الطيبة وأهدافها في خدمة الأطفال والأسر."
      />

      {content ? (
        <div className="animate-fade-up rounded-3xl border border-line bg-white p-6 shadow-soft sm:p-10">
          <div className="rich-content" dangerouslySetInnerHTML={{ __html: content }} />
        </div>
      ) : (
        <EmptyState title="لم يتم إضافة محتوى لهذه الصفحة بعد" />
      )}
    </div>
  );
}
