'use client';

import React, { useState } from 'react';
import { ShadeMatch } from '@/lib/types';
import ShadeCard from './ShadeCard';

interface MatchResultsProps {
  matches: ShadeMatch[];
  isLoading?: boolean;
  sourceInfo?: {
    shade: any;
    foundation: any;
    brand: any;
  };
}

export default function MatchResults({
  matches,
  isLoading = false,
  sourceInfo,
}: MatchResultsProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'compare'>('grid');
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
        <div className="relative">
          <div className="w-20 h-20 border-4 border-rose-300 border-t-transparent rounded-full animate-spin"></div>
          <div className="absolute inset-0 w-20 h-20 border-4 border-purple-300 border-b-transparent rounded-full animate-spin" style={{animationDirection: 'reverse', animationDuration: '1.5s'}}></div>
        </div>
        <p className="text-gray-700 text-lg font-semibold mt-6">Finding your perfect matches...</p>
        <p className="text-gray-500 text-sm mt-2">Analyzing color science 🔬</p>
      </div>
    );
  }

  if (matches.length === 0 && !isLoading) {
    return (
      <div className="text-center py-20 animate-fade-in">
        <div className="text-6xl mb-4">✨</div>
        <h3 className="text-3xl font-bold text-gray-800 mb-3">
          Ready to Find Your Match
        </h3>
        <p className="text-gray-600 text-lg">
          Search for your foundation shade above to discover matches
        </p>
      </div>
    );
  }

  // Group matches by brand
  const matchesByBrand = matches.reduce((acc, match) => {
    const brandName = match.brand.name;
    if (!acc[brandName]) {
      acc[brandName] = [];
    }
    acc[brandName].push(match);
    return acc;
  }, {} as Record<string, ShadeMatch[]>);

  return (
    <div className="space-y-8">
      {/* Source shade info */}
      {sourceInfo && (
        <div className="glass rounded-3xl p-8 border-2 border-white/50 mb-10 shadow-xl animate-scale-in">
          <div className="flex items-center gap-6">
            <div
              className="w-24 h-24 rounded-2xl border-4 border-white shadow-2xl flex-shrink-0"
              style={{ backgroundColor: sourceInfo.shade.hex }}
            />
            <div>
              <h3 className="text-xs font-bold text-rose-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                <span className="w-2 h-2 bg-rose-500 rounded-full animate-pulse"></span>
                Your Selected Shade
              </h3>
              <div className="text-3xl font-bold bg-gradient-to-r from-rose-500 to-purple-500 bg-clip-text text-transparent">
                {sourceInfo.brand.name} - {sourceInfo.shade.name}
              </div>
              <div className="text-gray-600 mt-2 text-base font-medium">
                {sourceInfo.foundation.name}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Results header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-gray-800">
          {matches.length} {matches.length === 1 ? 'Match' : 'Matches'}
        </h2>
        
        {/* View mode toggle */}
        <div className="flex items-center gap-2 bg-white/60 rounded-full p-1 border border-gray-200 shadow-sm">
          <button
            onClick={() => setViewMode('grid')}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
              viewMode === 'grid'
                ? 'bg-gradient-to-r from-rose-400 to-pink-400 text-white shadow-md'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Grid View
          </button>
          <button
            onClick={() => setViewMode('compare')}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
              viewMode === 'compare'
                ? 'bg-gradient-to-r from-rose-400 to-pink-400 text-white shadow-md'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Compare View
          </button>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' && (
        <>
          {/* Matches by brand */}
          {Object.entries(matchesByBrand).map(([brandName, brandMatches]) => (
            <div key={brandName} className="space-y-4 mb-8">
              <h3 className="text-lg font-bold text-gray-700 flex items-center gap-2 border-b border-gray-200 pb-2">
                {brandName}
                <span className="text-sm font-normal text-gray-500">
                  ({brandMatches.length})
                </span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {brandMatches.map((match) => (
                  <ShadeCard
                    key={`${match.foundation.id}-${match.shade.id}`}
                    match={match}
                  />
                ))}
              </div>
            </div>
          ))}
        </>
      )}

      {/* Compare View */}
      {viewMode === 'compare' && (
        <div className="space-y-6">
          <div className="glass rounded-3xl p-6 border-2 border-white/50 shadow-xl">
            <p className="text-sm text-gray-600 mb-4 font-medium">
              Scroll horizontally to compare shades side-by-side 👉
            </p>
            <div className="overflow-x-auto pb-4">
              <div className="flex gap-4 min-w-max">
                {matches.slice(0, 20).map((match) => (
                  <div
                    key={`${match.foundation.id}-${match.shade.id}`}
                    className="flex-shrink-0 w-64"
                  >
                    <div className="bg-white rounded-2xl border-2 border-gray-200 shadow-lg hover:shadow-2xl hover:border-rose-300 transition-all duration-300 overflow-hidden">
                      {/* Color swatch */}
                      <div
                        className="h-40 relative border-b-2 border-gray-200"
                        style={{ backgroundColor: match.shade.hex }}
                      >
                        <div className="absolute top-3 right-3 bg-gradient-to-br from-white to-rose-50 backdrop-blur-md px-3 py-1.5 rounded-full shadow-lg border-2 border-white">
                          <span className="text-xs font-bold bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
                            {match.similarityScore}%
                          </span>
                        </div>
                      </div>

                      {/* Shade info */}
                      <div className="p-4">
                        <div className="text-xs font-bold text-rose-500 uppercase tracking-widest mb-1">
                          {match.brand.name}
                        </div>
                        <h3 className="text-lg font-bold text-gray-800 mb-1 truncate">
                          {match.shade.name}
                        </h3>
                        <p className="text-xs text-gray-600 mb-3 line-clamp-2">
                          {match.foundation.name}
                        </p>
                        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                          <span className="text-xs font-semibold text-gray-600 uppercase">
                            {match.shade.undertone}
                          </span>
                          {match.foundation.price && (
                            <span className="text-sm font-bold text-rose-600">
                              ${match.foundation.price}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
