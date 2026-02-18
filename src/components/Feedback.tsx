'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { ThumbsUp, ThumbsDown } from 'lucide-react';

export default function Feedback() {
  const [selection, setSelection] = useState<'like' | 'dislike' | null>(null);
  const pathname = usePathname();

  const handleFeedback = async (feedbackType: 'like' | 'dislike') => {
    if (selection) return; // Prevent multiple submissions

    setSelection(feedbackType);

    try {
      await fetch('/api/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ pathname, feedbackType }),
      });
    } catch (error) {
      console.error('Failed to submit feedback:', error);
      // Optionally, revert the selection or show an error message
      setSelection(null);
    }
  };

  return (
    <div className="mt-12 py-6 border-t border-gray-200 dark:border-gray-800">
      <p className="text-sm font-medium text-gray-800 dark:text-gray-200 mb-2">Was this page helpful?</p>
      <div className="flex items-center gap-2">
        <button
          onClick={() => handleFeedback('like')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-md border transition-colors ${selection === 'like' ? 'bg-emerald-50 border-emerald-300 text-emerald-700 dark:bg-emerald-900/50 dark:border-emerald-700 dark:text-emerald-300' : 'border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
          aria-pressed={selection === 'like'}
        >
          <ThumbsUp className="w-3.5 h-3.5" />
          <span>Yes</span>
        </button>
        <button
          onClick={() => handleFeedback('dislike')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-md border transition-colors ${selection === 'dislike' ? 'bg-red-50 border-red-300 text-red-700 dark:bg-red-900/50 dark:border-red-700 dark:text-red-300' : 'border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
          aria-pressed={selection === 'dislike'}
        >
          <ThumbsDown className="w-3.5 h-3.5" />
          <span>No</span>
        </button>
      </div>
      {selection && (
        <p className="mt-3 text-xs text-gray-600 dark:text-gray-400">Thank you for your feedback!</p>
      )}
    </div>
  );
}
