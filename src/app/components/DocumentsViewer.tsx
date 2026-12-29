import { ExternalLink, FileText } from 'lucide-react';
import { EmptyState } from './ui/PageStates';
import Reveal from './motion/Reveal';

export interface PageDocumentItem {
  id: number;
  title: string;
  url: string;
}

export default function DocumentsViewer({
  documents,
  emptyTitle = 'لا توجد مستندات متاحة حاليًا.',
}: {
  documents: PageDocumentItem[];
  emptyTitle?: string;
}) {
  if (documents.length === 0) {
    return <EmptyState title={emptyTitle} description="سيتم نشر المستندات هنا فور توفرها." />;
  }

  return (
    <div className="space-y-8">
      {documents.map((doc, index) => (
        <Reveal key={doc.id} delay={Math.min(index * 0.1, 0.3)}>
        <section
          className="overflow-hidden rounded-3xl border border-line bg-white shadow-soft ring-1 ring-gold-100"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-brand-50/60 px-5 py-4 sm:px-6">
            <h2 className="flex items-center gap-2 text-lg font-bold text-brand-900 sm:text-xl">
              <FileText className="h-5 w-5 shrink-0 text-brand-600" />
              {doc.title}
            </h2>
            <a
              href={doc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-brand-700 ring-1 ring-brand-200 transition hover:bg-brand-50"
            >
              فتح في نافذة جديدة
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
          <embed
            src={doc.url}
            type="application/pdf"
            className="block h-[70vh] min-h-[420px] w-full bg-white"
          />
        </section>
        </Reveal>
      ))}
    </div>
  );
}
