import React from 'react';

interface TutorialSectionProps {
  title: string;
  children: React.ReactNode;
}

export const TutorialSection: React.FC<TutorialSectionProps> = ({ title, children }) => {
  return (
    <section className="mb-12 animate-fade-in">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-6 border-l-4 border-indigo-500 pl-4">
        {title}
      </h2>
      <div className="prose prose-zinc dark:prose-invert max-w-none w-full">
        {children}
      </div>
    </section>
  );
};
