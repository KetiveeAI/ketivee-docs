import React from 'react';

interface TutorialHeaderProps {
  title: string;
  subtitle: string;
}

export const TutorialHeader: React.FC<TutorialHeaderProps> = ({ title, subtitle }) => {
  return (
    <div className="mb-12 text-center border-b border-gray-200 dark:border-gray-700 pb-8">
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-4 animate-fade-in-down">
        {title}
      </h1>
      <p className="max-w-3xl mx-auto text-lg text-gray-500 dark:text-gray-400 animate-fade-in-up">
        {subtitle}
      </p>
    </div>
  );
};
