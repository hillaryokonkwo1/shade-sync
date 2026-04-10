"use client";

import { useState } from "react";
import ShadeSearch from "@/components/ShadeSearch";
import MatchResults from "@/components/MatchResults";
import UndertoneFilter from "@/components/UndertoneFilter";
import { ShadeMatch, Undertone, FinishType, Coverage } from "@/lib/types";

export default function Home() {
  const [matches, setMatches] = useState<ShadeMatch[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sourceInfo, setSourceInfo] = useState<any>(null);
  const [selectedUndertones, setSelectedUndertones] = useState<Undertone[]>([]);
  const [selectedFinishes, setSelectedFinishes] = useState<FinishType[]>([]);
  const [selectedCoverage, setSelectedCoverage] = useState<Coverage[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const resetToHome = () => {
    setMatches([]);
    setSourceInfo(null);
    setShowFilters(false);
    setSelectedUndertones([]);
    setSelectedFinishes([]);
    setSelectedCoverage([]);
  };

  const handleSelectShade = async (result: any) => {
    setIsLoading(true);
    setShowFilters(false);

    try {
      const response = await fetch("/api/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          foundationId: result.foundation.id,
          shadeId: result.shade.id,
          filters: {
            undertones:
              selectedUndertones.length > 0 ? selectedUndertones : undefined,
            finishTypes:
              selectedFinishes.length > 0 ? selectedFinishes : undefined,
            coverageLevels:
              selectedCoverage.length > 0 ? selectedCoverage : undefined,
          },
          limit: 30,
        }),
      });

      const data = await response.json();
      setMatches(data.matches || []);
      setSourceInfo(data.source);
      setShowFilters(true);
    } catch (error) {
      console.error("Error fetching matches:", error);
      setMatches([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Re-apply filters when they change
  const applyFilters = async () => {
    if (!sourceInfo) return;

    setIsLoading(true);
    try {
      const response = await fetch("/api/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          foundationId: sourceInfo.foundation.id,
          shadeId: sourceInfo.shade.id,
          filters: {
            undertones:
              selectedUndertones.length > 0 ? selectedUndertones : undefined,
            finishTypes:
              selectedFinishes.length > 0 ? selectedFinishes : undefined,
            coverageLevels:
              selectedCoverage.length > 0 ? selectedCoverage : undefined,
          },
          limit: 30,
        }),
      });

      const data = await response.json();
      setMatches(data.matches || []);
    } catch (error) {
      console.error("Error applying filters:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="glass sticky top-0 z-50 border-b border-white/30 shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <button 
              onClick={resetToHome}
              className="animate-slide-in hover:scale-105 transition-transform duration-300 cursor-pointer"
            >
              <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-rose-400 via-purple-400 to-pink-400 bg-clip-text text-transparent tracking-tight">
                ✨ ShadeSync
              </h1>
              <p className="text-gray-600 text-sm mt-1 font-medium">
                Find your perfect foundation match
              </p>
            </button>
            <div className="hidden md:flex items-center gap-4 bg-white/60 px-5 py-2.5 rounded-full shadow-sm border border-gray-200">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-rose-400 rounded-full animate-pulse"></span>
                <span className="text-sm font-semibold text-gray-700">5 Brands</span>
              </div>
              <span className="text-gray-300">•</span>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></span>
                <span className="text-sm font-semibold text-gray-700">120+ Shades</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="container mx-auto px-4 py-16">
        {/* Hero section */}
        <div className="max-w-3xl mx-auto mb-16 animate-fade-in">
          <div className="text-center mb-12">
            <div className="inline-block mb-4">
              <span className="text-5xl md:text-6xl">💄</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6 tracking-tight leading-tight">
              Find Your Perfect
              <span className="block bg-gradient-to-r from-rose-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Foundation Match
              </span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Know your shade in one brand? Search by brand, foundation, or shade name to discover equivalent matches across all brands.
            </p>
          </div>

          {/* Search input */}
          <div className="glass rounded-3xl shadow-2xl p-8 border border-white/50 animate-scale-in hover:shadow-3xl transition-shadow duration-300">
            <ShadeSearch onSelectShade={handleSelectShade} />

            <div className="mt-8 text-center">
              <p className="text-sm text-gray-500 mb-3 font-medium">✨ Try these examples:</p>
              <div className="flex flex-wrap justify-center gap-2">
                <button
                  onClick={() =>
                    handleSelectShade({
                      brand: { id: "nars", name: "NARS" },
                      foundation: {
                        id: "nars-sheer-glow",
                        name: "Sheer Glow Foundation",
                        brandId: "nars",
                      },
                      shade: {
                        id: "nars-sg-macao",
                        name: "Macao",
                        hex: "#D9A382",
                        undertone: "warm",
                      },
                    })
                  }
                  className="px-4 py-2 bg-gradient-to-r from-rose-100 to-rose-50 hover:from-rose-200 hover:to-rose-100 text-rose-700 font-semibold rounded-full transition-all duration-300 hover:scale-105 shadow-sm hover:shadow-md border border-rose-200"
                >
                  NARS Macao
                </button>
                <button
                  onClick={() =>
                    handleSelectShade({
                      brand: { id: "fenty", name: "Fenty Beauty" },
                      foundation: {
                        id: "fenty-pro-filtr",
                        name: "Pro Filt'r Soft Matte Foundation",
                        brandId: "fenty",
                      },
                      shade: {
                        id: "fenty-pf-290",
                        name: "290",
                        hex: "#DBA586",
                        undertone: "warm",
                      },
                    })
                  }
                  className="px-4 py-2 bg-gradient-to-r from-purple-100 to-purple-50 hover:from-purple-200 hover:to-purple-100 text-purple-700 font-semibold rounded-full transition-all duration-300 hover:scale-105 shadow-sm hover:shadow-md border border-purple-200"
                >
                  Fenty 290
                </button>
                <button
                  onClick={() =>
                    handleSelectShade({
                      brand: { id: "mac", name: "MAC Cosmetics" },
                      foundation: {
                        id: "mac-studio-fix-fluid",
                        name: "Studio Fix Fluid SPF 15",
                        brandId: "mac",
                      },
                      shade: {
                        id: "mac-sf-nc35",
                        name: "NC35",
                        hex: "#D6A484",
                        undertone: "warm",
                      },
                    })
                  }
                  className="px-4 py-2 bg-gradient-to-r from-pink-100 to-pink-50 hover:from-pink-200 hover:to-pink-100 text-pink-700 font-semibold rounded-full transition-all duration-300 hover:scale-105 shadow-sm hover:shadow-md border border-pink-200"
                >
                  MAC NC35
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Results */}
        <div className="max-w-7xl mx-auto">
          {showFilters && (
            <div className="mb-8">
              <UndertoneFilter
                selectedUndertones={selectedUndertones}
                onUndertoneChange={(undertones) => {
                  setSelectedUndertones(undertones);
                  setTimeout(() => applyFilters(), 100);
                }}
                selectedFinishes={selectedFinishes}
                onFinishChange={(finishes) => {
                  setSelectedFinishes(finishes);
                  setTimeout(() => applyFilters(), 100);
                }}
                selectedCoverage={selectedCoverage}
                onCoverageChange={(coverage) => {
                  setSelectedCoverage(coverage);
                  setTimeout(() => applyFilters(), 100);
                }}
              />
            </div>
          )}

          <MatchResults
            matches={matches}
            isLoading={isLoading}
            sourceInfo={sourceInfo}
          />
        </div>

        {/* Features section (shown before search) */}
        {!sourceInfo && !isLoading && (
          <div className="max-w-5xl mx-auto mt-32">
            <h3 className="text-center text-2xl font-bold text-gray-800 mb-12">
              Why ShadeSync? ✨
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="glass rounded-2xl p-8 text-center hover:scale-105 transition-all duration-300 hover:shadow-xl border border-white/50">
                <div className="text-5xl mb-4">🔬</div>
                <h3 className="text-lg font-bold text-rose-500 mb-3">
                  LAB Color Science
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Perceptually accurate color matching using CIE L*a*b* color space for the most precise results
                </p>
              </div>
              <div className="glass rounded-2xl p-8 text-center hover:scale-105 transition-all duration-300 hover:shadow-xl border border-white/50">
                <div className="text-5xl mb-4">🎨</div>
                <h3 className="text-lg font-bold text-purple-500 mb-3">
                  Undertone Analysis
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Filter by warm, cool, neutral, or olive undertones to find your perfect match
                </p>
              </div>
              <div className="glass rounded-2xl p-8 text-center hover:scale-105 transition-all duration-300 hover:shadow-xl border border-white/50">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="text-lg font-bold text-pink-500 mb-3">
                  Cross-Brand Search
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Search by brand, foundation, or shade name across drugstore and luxury brands
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white/50 backdrop-blur-sm py-8 mt-24">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-gray-500">
            ShadeSync © 2026 ✨
          </p>
        </div>
      </footer>
    </div>
  );
}
