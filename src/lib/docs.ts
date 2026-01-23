import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const docsDirectory = path.join(process.cwd(), 'src', 'app', 'docs');

export function getSortedDocsData(): { id: string; title: string; description?: string }[] {
  // Get file names under /docs
  const fileNames = fs.readdirSync(docsDirectory).filter(fileName => fileName.endsWith('.mdx'));
  const allDocsData = fileNames.map(fileName => {
    // Remove ".mdx" from file name to get id
    const id = fileName.replace(/\.mdx$/, '');

    // Read markdown file as string
    const fullPath = path.join(docsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');

    // Use gray-matter to parse the post metadata section
    const matterResult = matter(fileContents);

    // Combine the data with the id
    return {
      id,
      title: matterResult.data.title as string,
      ...matterResult.data,
    };
  });

  // For now, just return as is, but you could sort them here
  return allDocsData;
}
