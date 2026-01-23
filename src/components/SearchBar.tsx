import React from 'react';
import { Search } from 'lucide-react';

const SearchBar = () => {
  return (
    <div className="relative w-full max-w-xl mx-auto">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
      <input
        type="text"
        placeholder="Search documentation..."
        className="w-full pl-12 pr-4 py-3 bg-white/10 dark:bg-gray-800/60 border-2 border-purple-500/30 rounded-full text-text-light dark:text-text-dark placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300"
      />
    </div>
  );
};

export default SearchBar;
