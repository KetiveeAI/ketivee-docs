import React from 'react';
import SearchBar from './SearchBar';

export default function HeaderBar() {
  return (
    <header className="w-full bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-sm">
      <div className="flex items-center justify-between px-8 py-4">
        <div className="flex items-center gap-4">
          <img src="/docslogo.svg" alt="Ketivee Logo" className="h-10 w-10" />
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-pink-500">Ketivee Docs</span>
        </div>
        <nav className="flex gap-6 items-center">
          <a href="/docs/quick-start" className="text-gray-700 dark:text-gray-200 hover:text-purple-600 font-medium">Get started</a>
          <a href="/docs" className="text-gray-700 dark:text-gray-200 hover:text-purple-600 font-medium">Guides</a>
          <a href="/docs/api-docs" className="text-gray-700 dark:text-gray-200 hover:text-purple-600 font-medium">Reference</a>
        </nav>
        <div className="flex items-center gap-4">
          <div className="hidden md:block w-64">
            <SearchBar />
          </div>
          <a href="/cosmos" className="bg-purple-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-purple-700 transition">Contact support</a>
        </div>
      </div>
    </header>
  );
}