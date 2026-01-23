import { getSortedDocsData } from '@/lib/docs';
import { TutorialCard } from '@/components/TutorialCard';

export default function HelpPage() {
  const allDocs = getSortedDocsData();
  // Filter out the help page itself from the list of tutorials
  const tutorials = allDocs.filter(doc => doc.id !== 'help');

  return (
    <div>
      <h1 className="text-4xl font-bold mb-4">Help & Tutorials</h1>
      <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
        Find tutorials and installation guides for various applications and tools.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tutorials.map(({ id, title, description }) => (
          <TutorialCard key={id} id={id} title={title} description={description as string | undefined} />
        ))}
      </div>
    </div>
  );
}
