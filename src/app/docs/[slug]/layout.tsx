import { ReactNode } from 'react'

interface DocsLayoutProps {
  children: ReactNode
}

export default function DocsLayout({ children }: DocsLayoutProps) {
  return (
    <div className="max-w-4xl mx-auto">
      <article className="prose prose-lg prose-gray dark:prose-invert">
        {children}
      </article>
    </div>
  )
}