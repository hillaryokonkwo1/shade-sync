'use client';

import React from 'react';
import { ShadeMatch } from '@/lib/types';
import { getUndertoneBadgeColor } from '@/lib/undertoneDetection';

interface ShadeCardProps {
  match: ShadeMatch;
  showSimilarityScore?: boolean;
}

export default function ShadeCard({
  match,
  showSimilarityScore = true,
}: ShadeCardProps) {
  const { shade, foundation, brand, similarityScore, undertoneMatch } = match;
  const undertoneColors = getUndertoneBadgeColor(shade.undertone);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-lg hover:shadow-2xl hover:border-rose-300 hover:-translate-y-2 transition-all duration-300 overflow-hidden group animate-scale-in">
      {/* Color swatch header */}
      <div
        className="h-36 relative border-b-2 border-gray-200 group-hover:h-40 transition-all duration-300"
        style={{ backgroundColor: shade.hex }}
      >
        {showSimilarityScore && (
          <div className="absolute top-3 right-3 bg-gradient-to-br from-white to-rose-50 backdrop-blur-md px-4 py-2 rounded-full shadow-lg border-2 border-white group-hover:scale-110 transition-transform duration-300">
            <span className="text-sm font-bold bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
              {similarityScore}% Match
            </span>
          </div>
        )}
        
        {undertoneMatch && (
          <div className="absolute top-3 left-3 bg-gradient-to-r from-rose-100 to-pink-100 text-rose-700 px-4 py-2 rounded-full text-xs font-bold border-2 border-rose-200 shadow-md">
            ✓ Perfect Match
          </div>
        )}
        
        {/* Hex color badge */}
        <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-mono opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {shade.hex}
        </div>
      </div>

      {/* Shade details */}
      <div className="p-6">
        {/* Brand name */}
        <div className="text-xs font-bold text-rose-500 uppercase tracking-widest mb-2 flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-rose-500 rounded-full"></span>
          {brand.name}
        </div>

        {/* Shade name */}
        <h3 className="text-2xl font-bold text-gray-800 mb-2 group-hover:text-rose-600 transition-colors duration-300">
          {shade.name}
        </h3>

        {/* Foundation product */}
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {foundation.name}
        </p>

        {/* Undertone badges */}
        <div className="flex items-center flex-wrap gap-2 mb-4">
          <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r from-rose-100 to-pink-100 text-rose-700 border-2 border-rose-200 shadow-sm">
            {shade.undertone}
          </span>
          {foundation.finish && (
            <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r from-purple-100 to-purple-50 text-purple-700 border-2 border-purple-200 shadow-sm">
              {foundation.finish}
            </span>
          )}
        </div>

        {/* Additional details */}
        <div className="flex items-center justify-between pt-4 border-t-2 border-gray-100">
          <span className="text-xs font-semibold text-gray-600 uppercase tracking-wide">{foundation.coverage}</span>
          {foundation.price && (
            <span className="text-lg font-bold bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
              ${foundation.price}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
