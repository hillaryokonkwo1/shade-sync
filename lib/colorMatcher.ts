/**
 * Color matching utilities using LAB color space for perceptually accurate matching
 * LAB color space represents colors the way humans perceive them
 */

import type { Shade, ShadeMatch, Foundation, Brand, SearchFilters } from './types';

/**
 * Convert hex color to RGB
 */
export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) {
    throw new Error(`Invalid hex color: ${hex}`);
  }
  return {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16),
  };
}

/**
 * Convert RGB to XYZ color space (intermediate step to LAB)
 */
export function rgbToXyz(r: number, g: number, b: number): { x: number; y: number; z: number } {
  // Normalize RGB values to 0-1
  let rNorm = r / 255;
  let gNorm = g / 255;
  let bNorm = b / 255;

  // Apply gamma correction
  rNorm = rNorm > 0.04045 ? Math.pow((rNorm + 0.055) / 1.055, 2.4) : rNorm / 12.92;
  gNorm = gNorm > 0.04045 ? Math.pow((gNorm + 0.055) / 1.055, 2.4) : gNorm / 12.92;
  bNorm = bNorm > 0.04045 ? Math.pow((bNorm + 0.055) / 1.055, 2.4) : bNorm / 12.92;

  // Convert to XYZ using D65 illuminant
  const x = rNorm * 0.4124564 + gNorm * 0.3575761 + bNorm * 0.1804375;
  const y = rNorm * 0.2126729 + gNorm * 0.7151522 + bNorm * 0.0721750;
  const z = rNorm * 0.0193339 + gNorm * 0.1191920 + bNorm * 0.9503041;

  return { x: x * 100, y: y * 100, z: z * 100 };
}

/**
 * Convert XYZ to LAB color space
 */
export function xyzToLab(x: number, y: number, z: number): { l: number; a: number; b: number } {
  // D65 reference white point
  const refX = 95.047;
  const refY = 100.0;
  const refZ = 108.883;

  let xNorm = x / refX;
  let yNorm = y / refY;
  let zNorm = z / refZ;

  // Apply LAB transformation
  const epsilon = 0.008856;
  const kappa = 903.3;

  const fx = xNorm > epsilon ? Math.pow(xNorm, 1 / 3) : (kappa * xNorm + 16) / 116;
  const fy = yNorm > epsilon ? Math.pow(yNorm, 1 / 3) : (kappa * yNorm + 16) / 116;
  const fz = zNorm > epsilon ? Math.pow(zNorm, 1 / 3) : (kappa * zNorm + 16) / 116;

  const l = 116 * fy - 16;
  const a = 500 * (fx - fy);
  const b = 200 * (fy - fz);

  return { l, a, b };
}

/**
 * Convert hex color directly to LAB color space
 */
export function hexToLab(hex: string): { l: number; a: number; b: number } {
  const rgb = hexToRgb(hex);
  const xyz = rgbToXyz(rgb.r, rgb.g, rgb.b);
  return xyzToLab(xyz.x, xyz.y, xyz.z);
}

/**
 * Calculate Delta E (CIE76) - color difference in LAB space
 * Values: 0-1 = imperceptible, 1-2 = barely noticeable, 2-10 = noticeable, >10 = very different
 */
export function calculateDeltaE(
  lab1: { l: number; a: number; b: number },
  lab2: { l: number; a: number; b: number }
): number {
  const deltaL = lab1.l - lab2.l;
  const deltaA = lab1.a - lab2.a;
  const deltaB = lab1.b - lab2.b;

  return Math.sqrt(deltaL * deltaL + deltaA * deltaA + deltaB * deltaB);
}

/**
 * Calculate similarity score from Delta E (0-100 scale)
 * Higher score = better match
 * Delta E scale: 0-2 (imperceptible), 2-5 (very close), 5-10 (close), 10-20 (similar), 20+ (different)
 */
export function calculateSimilarityScore(deltaE: number): number {
  // More intuitive linear scale for foundation matching
  let score: number;
  
  if (deltaE <= 2) {
    // Imperceptible difference - 95-100%
    score = 100 - (deltaE * 2.5);
  } else if (deltaE <= 5) {
    // Very close match - 85-95%
    score = 95 - ((deltaE - 2) * 3.33);
  } else if (deltaE <= 10) {
    // Close match - 70-85%
    score = 85 - ((deltaE - 5) * 3);
  } else if (deltaE <= 15) {
    // Similar - 55-70%
    score = 70 - ((deltaE - 10) * 3);
  } else if (deltaE <= 25) {
    // Somewhat similar - 30-55%
    score = 55 - ((deltaE - 15) * 2.5);
  } else {
    // Different - 0-30%
    score = Math.max(0, 30 - ((deltaE - 25) * 1.5));
  }
  
  return Math.round(score * 100) / 100;
}

/**
 * Check if two undertones are compatible
 */
export function areUndertonesCompatible(
  undertone1: string,
  undertone2: string
): boolean {
  if (undertone1 === undertone2) return true;
  if (undertone1 === 'neutral' || undertone2 === 'neutral') return true;
  return false;
}

/**
 * Enrich shade with LAB and RGB values
 */
export function enrichShade(shade: Shade): Shade {
  if (!shade.rgb) {
    shade.rgb = hexToRgb(shade.hex);
  }
  if (!shade.lab) {
    shade.lab = hexToLab(shade.hex);
  }
  return shade;
}

/**
 * Find matching shades across all foundations
 */
export function findShadeMatches(
  targetShade: Shade,
  foundations: Foundation[],
  brands: Brand[],
  filters?: SearchFilters,
  excludeFoundationId?: string
): ShadeMatch[] {
  const enrichedTarget = enrichShade(targetShade);
  const matches: ShadeMatch[] = [];

  for (const foundation of foundations) {
    // Skip the source foundation
    if (foundation.id === excludeFoundationId) continue;

    // Apply filters
    if (filters?.finishTypes && filters.finishTypes.length > 0) {
      if (!foundation.finish || !filters.finishTypes.includes(foundation.finish)) {
        continue;
      }
    }

    if (filters?.coverageLevels && filters.coverageLevels.length > 0) {
      if (!foundation.coverage || !filters.coverageLevels.includes(foundation.coverage)) {
        continue;
      }
    }

    const brand = brands.find((b) => b.id === foundation.brandId);
    if (!brand) continue;

    if (filters?.priceRange && filters.priceRange.length > 0) {
      if (!brand.priceRange || !filters.priceRange.includes(brand.priceRange)) {
        continue;
      }
    }

    // Check each shade in the foundation
    for (const shade of foundation.shades) {
      // Apply undertone filter
      if (filters?.undertones && filters.undertones.length > 0) {
        if (!filters.undertones.includes(shade.undertone)) {
          continue;
        }
      }

      const enrichedShade = enrichShade(shade);
      const deltaE = calculateDeltaE(enrichedTarget.lab!, enrichedShade.lab!);
      const similarityScore = calculateSimilarityScore(deltaE);

      // Only include matches with similarity score above threshold (showing more potential matches)
      if (similarityScore < 25) continue;

      const undertoneMatch = areUndertonesCompatible(
        targetShade.undertone,
        shade.undertone
      );

      matches.push({
        shade: enrichedShade,
        foundation,
        brand,
        similarityScore,
        colorDistance: Math.round(deltaE * 100) / 100,
        undertoneMatch,
      });
    }
  }

  // Sort by similarity score (highest first), then by undertone match
  matches.sort((a, b) => {
    if (b.similarityScore !== a.similarityScore) {
      return b.similarityScore - a.similarityScore;
    }
    return b.undertoneMatch === a.undertoneMatch ? 0 : b.undertoneMatch ? 1 : -1;
  });

  return matches;
}

/**
 * Get top N best matches
 */
export function getTopMatches(
  matches: ShadeMatch[],
  limit: number = 10
): ShadeMatch[] {
  return matches.slice(0, limit);
}

/**
 * Group matches by brand
 */
export function groupMatchesByBrand(matches: ShadeMatch[]): Map<string, ShadeMatch[]> {
  const grouped = new Map<string, ShadeMatch[]>();

  for (const match of matches) {
    const brandId = match.brand.id;
    if (!grouped.has(brandId)) {
      grouped.set(brandId, []);
    }
    grouped.get(brandId)!.push(match);
  }

  return grouped;
}
