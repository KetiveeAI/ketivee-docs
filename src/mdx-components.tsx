// 1. Create/Update: src/mdx-components.tsx
import type { MDXComponents } from 'mdx/types'
import * as TutorialComponents from './components/TutorialComponents'
import { ImagePlaceholder } from './components/ImagePlaceholder'
import { CodeBlock } from './components/CodeBlock'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    // Default HTML elements with custom styling
    h1: ({ children }) => <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-6">{children}</h1>,
    h2: ({ children }) => <h2 className="text-3xl font-semibold text-gray-800 dark:text-gray-200 mb-4 mt-8">{children}</h2>,
    h3: ({ children }) => <h3 className="text-2xl font-medium text-gray-700 dark:text-gray-300 mb-3 mt-6">{children}</h3>,
    p: ({ children }) => <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">{children}</p>,
    
    // Tables
    table: ({ children }) => (
      <div className="overflow-x-auto mb-6">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700 border border-gray-200 dark:border-gray-700 rounded-lg">
          {children}
        </table>
      </div>
    ),
    thead: ({ children }) => <thead className="bg-gray-50 dark:bg-gray-800">{children}</thead>,
    tbody: ({ children }) => <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">{children}</tbody>,
    tr: ({ children }) => <tr>{children}</tr>,
    th: ({ children }) => <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">{children}</th>,
    td: ({ children }) => <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">{children}</td>,
    
    // Code blocks
    pre: ({ children }) => <pre className="bg-gray-900 dark:bg-gray-950 text-gray-100 p-4 rounded-lg overflow-x-auto mb-6">{children}</pre>,
    code: ({ children, className }) => {
      const isInline = !className;
      if (isInline) {
        return <code className="bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 px-2 py-1 rounded text-sm">{children}</code>;
      }
      return <code className={className}>{children}</code>;
    },
    
    // Lists
    ul: ({ children }) => <ul className="list-disc pl-6 mb-4 text-gray-700 dark:text-gray-300">{children}</ul>,
    ol: ({ children }) => <ol className="list-decimal pl-6 mb-4 text-gray-700 dark:text-gray-300">{children}</ol>,
    li: ({ children }) => <li className="mb-1">{children}</li>,
    
    // Blockquotes
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-blue-500 bg-blue-50 dark:bg-blue-900/20 p-4 my-6 rounded-r-lg">
        <div className="text-blue-800 dark:text-blue-200">{children}</div>
      </blockquote>
    ),
    
    // Images
    img: ({ src, alt, title }) => (
      <figure className="mb-8">
        <img 
          src={src} 
          alt={alt} 
          title={title}
          className="w-full rounded-lg border border-gray-300 dark:border-gray-700 shadow-sm"
        />
        {title && <figcaption className="text-center text-sm text-gray-600 dark:text-gray-400 mt-2 italic">{title}</figcaption>}
      </figure>
    ),
    
    // Custom components
    ...TutorialComponents,
    ImagePlaceholder,
    CodeBlock,
    ...components,
  }
}

