import { getSortedDocsData } from '@/lib/docs';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import rehypePrettyCode from 'rehype-pretty-code';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

// Import all custom components
import { CodeBlock } from '@/components/CodeBlock';
import { TutorialHeader } from '@/components/TutorialHeader';
import { TutorialSection } from '@/components/TutorialSection';
import { ImagePlaceholder } from '@/components/ImagePlaceholder';
import { VideoPlaceholder } from '@/components/VideoPlaceholder';

const docsDirectory = path.join(process.cwd(), 'src', 'app', 'docs');

// Make all components available to MDX
const components = {
  CodeBlock,
  TutorialHeader,
  TutorialSection,
  ImagePlaceholder,
  VideoPlaceholder,
  pre: CodeBlock, // Use CodeBlock to render pre tags
};

export function generateStaticParams() {
  const docs = getSortedDocsData();
  return docs.map(doc => ({ slug: doc.id }));
}

async function getDoc(slug: string) {
  const fullPath = path.join(docsDirectory, `${slug}.mdx`);
  
  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { content, data } = matter(fileContents);

  return {
    content,
    data,
  };
}

export default async function DocPage({ params }: { params: { slug: string } }) {
  const awaitedParams = await params;
  const { slug } = awaitedParams;
  const doc = await getDoc(slug);

  if (!doc) {
    notFound();
  }

  const toc = doc.data?.toc || [];

  return (
    <div className="flex gap-8 justify-center">
      {/* Main content */}
      <div className="flex-1 min-w-0 max-w-5xl mx-auto px-8 py-12 bg-transparent rounded-xl shadow-none">
        <h1 className="text-5xl font-extrabold mb-6 text-gray-900 dark:text-white tracking-tight leading-tight text-center">
          {doc.data?.title || slug}
        </h1>
        {doc.data?.description && (
          <div className="mb-10 p-6 rounded-lg bg-purple-50 dark:bg-purple-900/20 text-lg text-gray-700 dark:text-gray-200 border border-purple-200 dark:border-purple-800 text-center font-medium">
            {doc.data.description}
          </div>
        )}
        {doc.data?.important && (
          <div className="mb-10 p-6 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-base text-blue-700 dark:text-blue-200 border border-blue-200 dark:border-blue-800">
            <strong className="block mb-2">Important</strong>
            {doc.data.important}
          </div>
        )}
        <div className="prose dark:prose-invert max-w-none prose-lg prose-headings:font-bold prose-headings:text-gray-900 dark:prose-headings:text-white prose-h2:mt-10 prose-h2:mb-6 prose-h3:mt-8 prose-h3:mb-4 prose-p:mb-6 prose-li:mb-4 prose-ul:pl-8 prose-ol:pl-8">
          <MDXRemote
            source={doc.content}
            components={components}
            options={{
              mdxOptions: {
                rehypePlugins: [
                  [rehypePrettyCode, { theme: 'one-dark-pro' }]
                ],
              },
            }}
          />
        </div>
      </div>
      {/* Right sidebar */}
      <aside className="hidden lg:block w-80 flex-shrink-0 pt-12">
        <div className="sticky top-24 space-y-10 bg-transparent">
          <div>
            <h2 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">Table of contents</h2>
            <ul className="text-base space-y-4">
              {toc.length > 0 ? toc.map((item: any) => (
                <li key={item.id}><a href={`#${item.id}`} className="text-gray-700 dark:text-gray-300 hover:text-purple-600 font-medium">{item.title}</a></li>
              )) : <li className="text-gray-400">No sections</li>}
            </ul>
          </div>
          <div className="space-y-4">
            <a href={`https://github.com/ketivee/ketivee-docs/blob/main/src/app/docs/${slug}.mdx`} target="_blank" rel="noopener" className="block text-sm text-gray-500 hover:text-purple-600 font-medium">Edit this page</a>
            <a href="/cosmos" className="block text-sm text-gray-500 hover:text-purple-600 font-medium">Request changes</a>
          </div>
        </div>
      </aside>
    </div>
  );
}
