import DocumentsViewer from '@/app/components/DocumentsViewer';
import PageIntro from '@/app/components/ui/PageIntro';
import { getPageDocuments } from '@/lib/public-data';

export const dynamic = 'force-dynamic';

export default async function HaykalPage() {
  const documents = await getPageDocuments('haykal');

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12 lg:px-8" dir="rtl">
      <PageIntro
        eyebrow="من نحن"
        title="الهيكل الإداري"
        description="المستندات الرسمية المعرّفة بالهيكل الإداري للجمعية الخيرية الكلمة الطيبة."
      />
      <DocumentsViewer documents={documents} />
    </div>
  );
}
