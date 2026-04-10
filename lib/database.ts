/**
 * Database utilities for loading and querying foundation data
 */

import type { Brand, Foundation, Shade, FoundationDatabase } from './types';
import foundationsData from './data/foundations.json';

// Cast the imported JSON to the proper type
const db = foundationsData as FoundationDatabase;

/**
 * Get all brands
 */
export function getAllBrands(): Brand[] {
  return db.brands;
}

/**
 * Get brand by ID
 */
export function getBrandById(brandId: string): Brand | undefined {
  return db.brands.find((b) => b.id === brandId);
}

/**
 * Get all foundations
 */
export function getAllFoundations(): Foundation[] {
  return db.foundations;
}

/**
 * Get foundation by ID
 */
export function getFoundationById(foundationId: string): Foundation | undefined {
  return db.foundations.find((f) => f.id === foundationId);
}

/**
 * Get foundations by brand ID
 */
export function getFoundationsByBrand(brandId: string): Foundation[] {
  return db.foundations.filter((f) => f.brandId === brandId);
}

/**
 * Get shade by ID within a foundation
 */
export function getShadeById(
  foundationId: string,
  shadeId: string
): Shade | undefined {
  const foundation = getFoundationById(foundationId);
  if (!foundation) return undefined;
  return foundation.shades.find((s) => s.id === shadeId);
}

/**
 * Search foundations by name
 */
export function searchFoundations(query: string): Foundation[] {
  const lowerQuery = query.toLowerCase();
  return db.foundations.filter((f) =>
    f.name.toLowerCase().includes(lowerQuery)
  );
}

/**
 * Search shades, brands, and foundations by query
 * Searches across brand names, foundation names, and shade names
 */
export function searchShades(query: string): Array<{
  shade: Shade;
  foundation: Foundation;
  brand: Brand;
  matchType: 'brand' | 'foundation' | 'shade';
}> {
  const lowerQuery = query.toLowerCase();
  const results: Array<{
    shade: Shade;
    foundation: Foundation;
    brand: Brand;
    matchType: 'brand' | 'foundation' | 'shade';
  }> = [];

  for (const foundation of db.foundations) {
    const brand = getBrandById(foundation.brandId);
    if (!brand) continue;

    const brandMatch = brand.name.toLowerCase().includes(lowerQuery);
    const foundationMatch = foundation.name.toLowerCase().includes(lowerQuery);

    // If brand or foundation matches, include all shades from that foundation
    if (brandMatch || foundationMatch) {
      for (const shade of foundation.shades) {
        results.push({
          shade,
          foundation,
          brand,
          matchType: brandMatch ? 'brand' : 'foundation',
        });
      }
    } else {
      // Otherwise, only include matching shades
      for (const shade of foundation.shades) {
        if (shade.name.toLowerCase().includes(lowerQuery)) {
          results.push({ shade, foundation, brand, matchType: 'shade' });
        }
      }
    }
  }

  // Sort results: brand matches first, then foundation matches, then shade matches
  return results.sort((a, b) => {
    const order = { brand: 0, foundation: 1, shade: 2 };
    return order[a.matchType] - order[b.matchType];
  });
}

/**
 * Search by brand name and shade name combined
 */
export function searchByBrandAndShade(
  brandName: string,
  shadeName: string
): Array<{
  shade: Shade;
  foundation: Foundation;
  brand: Brand;
}> {
  const lowerBrand = brandName.toLowerCase();
  const lowerShade = shadeName.toLowerCase();
  const results: Array<{
    shade: Shade;
    foundation: Foundation;
    brand: Brand;
  }> = [];

  // Find matching brands
  const matchingBrands = db.brands.filter((b) =>
    b.name.toLowerCase().includes(lowerBrand)
  );

  for (const brand of matchingBrands) {
    const foundations = getFoundationsByBrand(brand.id);

    for (const foundation of foundations) {
      for (const shade of foundation.shades) {
        if (shade.name.toLowerCase().includes(lowerShade)) {
          results.push({ shade, foundation, brand });
        }
      }
    }
  }

  return results;
}

/**
 * Get all unique shade names (for autocomplete)
 */
export function getAllShadeNames(): string[] {
  const names = new Set<string>();

  for (const foundation of db.foundations) {
    for (const shade of foundation.shades) {
      names.add(shade.name);
    }
  }

  return Array.from(names).sort();
}

/**
 * Get all brand names (for autocomplete)
 */
export function getAllBrandNames(): string[] {
  return db.brands.map((b) => b.name).sort();
}

/**
 * Get database info
 */
export function getDatabaseInfo(): {
  brandCount: number;
  foundationCount: number;
  shadeCount: number;
  lastUpdated: string;
} {
  let shadeCount = 0;
  for (const foundation of db.foundations) {
    shadeCount += foundation.shades.length;
  }

  return {
    brandCount: db.brands.length,
    foundationCount: db.foundations.length,
    shadeCount,
    lastUpdated: db.lastUpdated,
  };
}
