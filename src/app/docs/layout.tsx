import React from 'react';
import Feedback from '@/components/Feedback';
import EditPageLink from '@/components/EditPageLink';

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <article className="prose prose-zinc dark:prose-invert max-w-none w-full px-4 md:px-8 py-8">
      {children}
      <Feedback />
      <EditPageLink />
    </article>
  );
}
