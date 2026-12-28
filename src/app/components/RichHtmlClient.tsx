'use client';

import { useMemo } from 'react';
import DOMPurify from 'isomorphic-dompurify';

export default function RichHtmlClient({ content }: { content: string }) {
  const sanitized = useMemo(() => DOMPurify.sanitize(content), [content]);
  return <div className="rich-content" dangerouslySetInnerHTML={{ __html: sanitized }} />;
}
