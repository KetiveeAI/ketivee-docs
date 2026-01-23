import React from 'react';

interface VideoPlaceholderProps {
  width?: number;
  height?: number;
  label?: string;
}

export const VideoPlaceholder: React.FC<VideoPlaceholderProps> = ({ width = 1280, height = 720, label = 'Video Placeholder' }) => {
  return (
    <div
      className="relative w-full bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden border-2 border-dashed border-gray-400 dark:border-gray-500 animate-fade-in"
      style={{ paddingTop: `${(height / width) * 100}%` }}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <svg className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.55a1 1 0 011.45.89v2.22a1 1 0 01-1.45.89L15 12M4 6h11a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V7a1 1 0 011-1z"></path>
          </svg>
          <span className="mt-2 block text-sm font-medium text-gray-500 dark:text-gray-400">
            {label}
          </span>
        </div>
      </div>
    </div>
  );
};
