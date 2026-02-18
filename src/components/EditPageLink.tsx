'use client';

import { usePathname } from 'next/navigation';
import { Pencil } from 'lucide-react';

// IMPORTANT: Please update this URL to your actual GitHub repository URL when it's public.
const GITHUB_REPO_URL = 'https://github.com/ketivee/ketivee-docs/blob/main';

export default function EditPageLink() {
  const pathname = usePathname();

  // Only show this link on documentation pages
  if (!pathname.startsWith('/docs/')) {
    return null;
  }

  // Construct the file path. This assumes all doc pages are .mdx files.
  const filePath = `src/app${pathname}.mdx`;
  const editUrl = `${GITHUB_REPO_URL}/${filePath}`;

  return (
    <a
      href={editUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center text-sm text-gray-500 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400 transition-colors duration-200 mt-8 pt-4 border-t border-gray-200 dark:border-gray-700 w-full"
    >
      <Pencil className="w-4 h-4 mr-2" />
      Edit this page on GitHub
    </a>
  );
}
