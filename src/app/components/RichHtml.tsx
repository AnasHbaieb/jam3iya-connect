'use client';

import dynamic from 'next/dynamic';

const SanitizedHtml = dynamic(() => import('./RichHtmlClient'), {
  ssr: false,
  loading: () => <div className="min-h-24 animate-pulse rounded-xl bg-cream" />,
});

export default function RichHtml({ content }: { content: string }) {
  return <SanitizedHtml content={content} />;
}
