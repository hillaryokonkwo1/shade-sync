'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Brand, Foundation, Shade } from '@/lib/types';

interface SearchResult {
  shade: Shade;
  foundation: Foundation;
  brand: Brand;
  matchType: 'brand' | 'foundation' | 'shade';
}

interface ShadeSearchProps {
  onSelectShade: (result: SearchResult) => void;
  placeholder?: string;
}

export default function ShadeSearch({
  onSelectShade,
  placeholder = 'Search by brand, foundation, or shade (e.g., "NARS", "Fit Me", "Macao")...',
}: ShadeSearchProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Search for shades
  useEffect(() => {
    const searchShades = async () => {
      if (query.length < 2) {
        setResults([]);
        setIsOpen(false);
        return;
      }

      setIsLoading(true);
      try {
        const response = await fetch(
          `/api/search?q=${encodeURIComponent(query)}`
        );
        const data = await response.json();
        setResults(data.results || []);
        setIsOpen(true);
        setSelectedIndex(-1);
      } catch (error) {
        console.error('Search error:', error);
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    };

    const debounceTimer = setTimeout(searchShades, 300);
    return () => clearTimeout(debounceTimer);
  }, [query]);

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen || results.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev < results.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0) {
          handleSelect(results[selectedIndex]);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        break;
    }
  };

  const handleSelect = (result: SearchResult) => {
    setQuery(`${result.brand.name} - ${result.shade.name}`);
    setIsOpen(false);
    onSelectShade(result);
  };

  // Group results by match type
  const groupedResults = results.reduce((acc, result) => {
    if (!acc[result.matchType]) {
      acc[result.matchType] = [];
    }
    acc[result.matchType].push(result);
    return acc;
  }, {} as Record<string, SearchResult[]>);

  return (
    <div ref={wrapperRef} className="relative w-full">
      <div className="relative">
        <div className="absolute left-5 top-1/2 -translate-y-1/2 text-2xl pointer-events-none">
          🔍
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => query.length >= 2 && setIsOpen(true)}
          placeholder={placeholder}
          className="w-full pl-16 pr-6 py-5 text-lg bg-white/80 border-2 border-gray-300 rounded-2xl focus:border-rose-400 focus:outline-none focus:ring-4 focus:ring-rose-100 transition-all text-gray-800 placeholder-gray-400 font-medium hover:border-rose-300"
        />
        {isLoading && (
          <div className="absolute right-5 top-1/2 -translate-y-1/2">
            <div className="w-6 h-6 border-3 border-rose-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
      </div>

      {/* Dropdown results */}
      {isOpen && results.length > 0 && (
        <div className="absolute z-50 w-full mt-3 glass rounded-2xl shadow-2xl max-h-96 overflow-y-auto border border-white/50 animate-scale-in">
          {/* Brand matches */}
          {groupedResults.brand && groupedResults.brand.length > 0 && (
            <div>
              <div className="px-5 py-3 bg-gradient-to-r from-rose-100 to-rose-50 text-xs font-bold text-rose-700 uppercase tracking-wider sticky top-0 z-10 border-b border-rose-200 flex items-center gap-2\">
                <span className="w-2 h-2 bg-rose-500 rounded-full"></span>
                Brand Matches ({groupedResults.brand.length})
              </div>
              {groupedResults.brand.slice(0, 10).map((result, index) => (
                <button
                  key={`${result.foundation.id}-${result.shade.id}-brand`}
                  onClick={() => handleSelect(result)}
                  className={`w-full px-5 py-4 flex items-center gap-4 hover:bg-rose-50 transition-all duration-200 border-b border-gray-100 hover:scale-[1.02] ${
                    results.indexOf(result) === selectedIndex ? 'bg-rose-50' : ''
                  }`}
                >
                  {/* Color swatch */}
                  <div
                    className="w-14 h-14 rounded-xl border-2 border-gray-300 shadow-md flex-shrink-0 hover:scale-110 transition-transform"
                    style={{ backgroundColor: result.shade.hex }}
                    title={result.shade.hex}
                  />

                  {/* Shade info */}
                  <div className="flex-1 text-left">
                    <div className="font-bold text-gray-800 text-base">
                      {result.brand.name} - {result.shade.name}
                    </div>
                    <div className="text-sm text-gray-600 font-medium mt-0.5 truncate">
                      {result.foundation.name}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Foundation matches */}
          {groupedResults.foundation && groupedResults.foundation.length > 0 && (
            <div>
              <div className="px-5 py-3 bg-gradient-to-r from-purple-100 to-purple-50 text-xs font-bold text-purple-700 uppercase tracking-wider sticky top-0 z-10 border-b border-purple-200 flex items-center gap-2">
                <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                Foundation Matches ({groupedResults.foundation.length})
              </div>
              {groupedResults.foundation.slice(0, 10).map((result, index) => (
                <button
                  key={`${result.foundation.id}-${result.shade.id}-foundation`}
                  onClick={() => handleSelect(result)}
                  className={`w-full px-5 py-4 flex items-center gap-4 hover:bg-rose-50 transition-all duration-200 border-b border-gray-100 hover:scale-[1.02] ${
                    results.indexOf(result) === selectedIndex ? 'bg-rose-50' : ''
                  }`}
                >
                  {/* Color swatch */}
                  <div
                    className="w-14 h-14 rounded-xl border-2 border-gray-300 shadow-md flex-shrink-0 hover:scale-110 transition-transform"
                    style={{ backgroundColor: result.shade.hex }}
                    title={result.shade.hex}
                  />

                  {/* Shade info */}
                  <div className="flex-1 text-left">
                    <div className="font-bold text-gray-800 text-base">
                      {result.brand.name} - {result.shade.name}
                    </div>
                    <div className="text-sm text-gray-600 font-medium mt-0.5 truncate">
                      {result.foundation.name}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Shade matches */}
          {groupedResults.shade && groupedResults.shade.length > 0 && (
            <div>
              <div className="px-5 py-3 bg-gradient-to-r from-pink-100 to-pink-50 text-xs font-bold text-pink-700 uppercase tracking-wider sticky top-0 z-10 border-b border-pink-200 flex items-center gap-2">
                <span className="w-2 h-2 bg-pink-500 rounded-full"></span>
                Shade Matches ({groupedResults.shade.length})
              </div>
              {groupedResults.shade.slice(0, 10).map((result, index) => (
                <button
                  key={`${result.foundation.id}-${result.shade.id}-shade`}
                  onClick={() => handleSelect(result)}
                  className={`w-full px-5 py-4 flex items-center gap-4 hover:bg-rose-50 transition-all duration-200 hover:scale-[1.02] ${
                    results.indexOf(result) === selectedIndex ? 'bg-rose-50' : ''
                  } ${
                    index === groupedResults.shade.length - 1
                      ? 'rounded-b-2xl'
                      : 'border-b border-gray-100'
                  }`}
                >
                  {/* Color swatch */}
                  <div
                    className="w-14 h-14 rounded-xl border-2 border-gray-300 shadow-md flex-shrink-0 hover:scale-110 transition-transform"
                    style={{ backgroundColor: result.shade.hex }}
                    title={result.shade.hex}
                  />

                  {/* Shade info */}
                  <div className="flex-1 text-left">
                    <div className="font-bold text-gray-800 text-base">
                      {result.brand.name} - {result.shade.name}
                    </div>
                    <div className="text-sm text-gray-600 font-medium mt-0.5 truncate">
                      {result.foundation.name}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* No results message */}
      {isOpen && !isLoading && query.length >= 2 && results.length === 0 && (
        <div className="absolute z-50 w-full mt-3 glass rounded-2xl shadow-xl p-8 text-center border border-white/50 animate-scale-in">
          <div className="text-4xl mb-3">🔍</div>
          <p className="text-gray-700 font-semibold mb-1">No matches found</p>
          <p className="text-gray-500 text-sm">
            Try searching for &quot;NARS&quot;, &quot;Fit Me&quot;, or &quot;Macao&quot;
          </p>
        </div>
      )}
    </div>
  );
}
