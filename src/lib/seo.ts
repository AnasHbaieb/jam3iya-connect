import type { Metadata } from 'next';

export const SITE_NAME = 'الجمعية الخيرية الكلمة الطيبة';
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
export const SITE_DESCRIPTION =
  'الموقع الرسمي للجمعية الخيرية الكلمة الطيبة: المشاريع الخيرية، المستجدات، التطوع، والتبرعات.';

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
}

/** يبني metadata موحّدة لصفحة داخل الموقع (canonical + OpenGraph + Twitter). */
export function pageMetadata({ title, description, path }: PageMetadataOptions): Metadata {
  const url = `${SITE_URL}${path}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: 'ar_TN',
      type: 'website',
      images: [{ url: '/kalima.jpg', alt: SITE_NAME }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/kalima.jpg'],
    },
  };
}

export const NO_INDEX: Metadata = {
  robots: { index: false, follow: false },
};
