import React from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar({ searchQuery, setSearchQuery, onSearch, activeCategory }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      onSearch(searchQuery);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto mb-6">
      {/* Search Input Box */}
      <div className="relative shadow-lg shadow-purple-900/5 rounded-2xl bg-white border-2 border-purple-100 focus-within:border-purple-600 focus-within:ring-4 focus-within:ring-purple-500/10 transition-all">
        <div className="flex items-center px-4 py-3 sm:py-3.5">
          <Search className="w-5 h-5 text-purple-600 flex-shrink-0 mr-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search groceries & essentials (e.g. Milk, Eggs, Coke, Maggi)..."
            className="w-full bg-transparent text-slate-800 placeholder-slate-400 text-sm sm:text-base font-medium focus:outline-none"
          />
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery('');
                onSearch('');
              }}
              className="p-1 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 mr-2 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => onSearch(searchQuery)}
            className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold text-xs sm:text-sm rounded-xl shadow-sm transition-all"
          >
            Compare
          </button>
        </div>
      </div>
    </div>
  );
}
