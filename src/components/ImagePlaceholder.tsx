import React from 'react';

interface ImagePlaceholderProps {
  width?: number;
  height?: number;
  label?: string;
}

export const ImagePlaceholder: React.FC<ImagePlaceholderProps> = ({ width = 1280, height = 720, label = 'Image Placeholder' }) => {
  return (
    <div
      className="relative w-full bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden border-2 border-dashed border-gray-400 dark:border-gray-500 animate-fade-in"
      style={{ paddingTop: `${(height / width) * 100}%` }}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <svg className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
            <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="mt-2 block text-sm font-medium text-gray-500 dark:text-gray-400">
            {label}
          </span>
        </div>
      </div>
    </div>
  );
};
