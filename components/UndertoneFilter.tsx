'use client';

import React from 'react';
import { Undertone, Coverage, FinishType } from '@/lib/types';
import { getUndertoneBadgeColor } from '@/lib/undertoneDetection';

interface UndertoneFilterProps {
  selectedUndertones: Undertone[];
  onUndertoneChange: (undertones: Undertone[]) => void;
  selectedFinishes?: FinishType[];
  onFinishChange?: (finishes: FinishType[]) => void;
  selectedCoverage?: Coverage[];
  onCoverageChange?: (coverage: Coverage[]) => void;
}

export default function UndertoneFilter({
  selectedUndertones,
  onUndertoneChange,
  selectedFinishes = [],
  onFinishChange,
  selectedCoverage = [],
  onCoverageChange,
}: UndertoneFilterProps) {
  const undertones: Undertone[] = ['warm', 'cool', 'neutral', 'olive'];
  const finishes: FinishType[] = ['matte', 'natural', 'dewy', 'satin', 'radiant'];
  const coverageLevels: Coverage[] = ['sheer', 'light', 'medium', 'full', 'buildable'];

  const toggleUndertone = (undertone: Undertone) => {
    if (selectedUndertones.includes(undertone)) {
      onUndertoneChange(selectedUndertones.filter((u) => u !== undertone));
    } else {
      onUndertoneChange([...selectedUndertones, undertone]);
    }
  };

  const toggleFinish = (finish: FinishType) => {
    if (!onFinishChange) return;
    if (selectedFinishes.includes(finish)) {
      onFinishChange(selectedFinishes.filter((f) => f !== finish));
    } else {
      onFinishChange([...selectedFinishes, finish]);
    }
  };

  const toggleCoverage = (coverage: Coverage) => {
    if (!onCoverageChange) return;
    if (selectedCoverage.includes(coverage)) {
      onCoverageChange(selectedCoverage.filter((c) => c !== coverage));
    } else {
      onCoverageChange([...selectedCoverage, coverage]);
    }
  };

  const clearAll = () => {
    onUndertoneChange([]);
    if (onFinishChange) onFinishChange([]);
    if (onCoverageChange) onCoverageChange([]);
  };

  const hasActiveFilters =
    selectedUndertones.length > 0 ||
    selectedFinishes.length > 0 ||
    selectedCoverage.length > 0;

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-md p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-800">
          Filters
        </h3>
        {hasActiveFilters && (
          <button
            onClick={clearAll}
            className="text-sm text-rose-500 hover:text-rose-600 font-medium transition-colors"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Undertone filters */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-600 mb-3">
            Undertone
          </label>
          <div className="flex flex-wrap gap-2">
            {undertones.map((undertone) => {
              const isSelected = selectedUndertones.includes(undertone);

              return (
                <button
                  key={undertone}
                  onClick={() => toggleUndertone(undertone)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                    isSelected
                      ? 'bg-rose-100 text-rose-700 border-rose-300'
                      : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-rose-200'
                  }`}
                >
                  {isSelected && '✓ '}
                  {undertone.charAt(0).toUpperCase() + undertone.slice(1)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Finish filters */}
        {onFinishChange && (
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-3">
              Finish
            </label>
            <div className="flex flex-wrap gap-2">
              {finishes.map((finish) => {
                const isSelected = selectedFinishes.includes(finish);

                return (
                  <button
                    key={finish}
                    onClick={() => toggleFinish(finish)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                      isSelected
                        ? 'bg-purple-100 text-purple-700 border-purple-300'
                        : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-purple-200'
                    }`}
                  >
                    {isSelected && '✓ '}
                    {finish.charAt(0).toUpperCase() + finish.slice(1)}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Coverage filters */}
        {onCoverageChange && (
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-3">
              Coverage
            </label>
            <div className="flex flex-wrap gap-2">
              {coverageLevels.map((coverage) => {
                const isSelected = selectedCoverage.includes(coverage);

                return (
                  <button
                    key={coverage}
                    onClick={() => toggleCoverage(coverage)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                      isSelected
                        ? 'bg-pink-100 text-pink-700 border-pink-300'
                        : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-pink-200'
                    }`}
                  >
                    {isSelected && '✓ '}
                    {coverage.charAt(0).toUpperCase() + coverage.slice(1)}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Active filters count */}
      {hasActiveFilters && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-sm text-gray-600">
            {selectedUndertones.length + selectedFinishes.length + selectedCoverage.length}{' '}
            {selectedUndertones.length + selectedFinishes.length + selectedCoverage.length === 1 ? 'filter' : 'filters'}{' '}
            active
          </p>
        </div>
      )}
    </div>
  );
}
