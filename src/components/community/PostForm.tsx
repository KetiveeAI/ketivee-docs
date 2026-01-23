'use client';

import { useState, useEffect } from 'react';

interface PostFormProps {
  onSubmit: (title: string, content: string) => void;
  initialData?: {
    title: string;
    content: string;
  };
  buttonText?: string;
  onCancel?: () => void;
}

export function PostForm({ onSubmit, initialData, buttonText = 'Submit', onCancel }: PostFormProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setContent(initialData.content);
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    onSubmit(title, content);
    setTitle('');
    setContent('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-card-light dark:bg-card-dark p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
      <div>
        <label htmlFor="postTitle" className="block text-sm font-medium text-text-light dark:text-text-dark">Title</label>
        <input
          id="postTitle"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent"
          required
        />
      </div>
      <div>
        <label htmlFor="postContent" className="block text-sm font-medium text-text-light dark:text-text-dark">Content</label>
        <textarea
          id="postContent"
          rows={5}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent"
          required
        ></textarea>
      </div>
      <div className="flex justify-end space-x-2">
        {onCancel && (
          <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">
            Cancel
          </button>
        )}
        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-accent rounded-md hover:bg-opacity-90">
          {buttonText}
        </button>
      </div>
    </form>
  );
}