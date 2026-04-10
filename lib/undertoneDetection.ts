/**
 * Undertone detection and analysis utilities
 */

import type { Undertone } from './types';

/**
 * Detect undertone from RGB values
 * This is a simplified heuristic-based approach
 */
export function detectUndertoneFromRgb(
  r: number,
  g: number,
  b: number
): Undertone {
  // Calculate color characteristics
  const redDominance = r - (g + b) / 2;
  const greenDominance = g - (r + b) / 2;
  const warmth = (r - b) / 255; // Positive = warm, negative = cool

  // Yellow undertones (warm)
  if (warmth > 0.15 && redDominance > 10 && greenDominance > 5) {
    return 'warm';
  }

  // Pink/blue undertones (cool)
  if (warmth < -0.05 || (b > r && b > g)) {
    return 'cool';
  }

  // Green/olive undertones
  if (greenDominance > redDominance && greenDominance > 8) {
    return 'olive';
  }

  // Neutral undertones
  return 'neutral';
}

/**
 * Get undertone description
 */
export function getUndertoneDescription(undertone: Undertone): string {
  const descriptions = {
    warm: 'Yellow, peachy, or golden undertones',
    cool: 'Pink, red, or blue undertones',
    neutral: 'Balanced mix of warm and cool undertones',
    olive: 'Green or olive undertones',
  };

  return descriptions[undertone];
}

/**
 * Get recommended undertones for a given undertone
 */
export function getRecommendedUndertones(undertone: Undertone): Undertone[] {
  switch (undertone) {
    case 'warm':
      return ['warm', 'neutral'];
    case 'cool':
      return ['cool', 'neutral'];
    case 'olive':
      return ['olive', 'neutral', 'warm'];
    case 'neutral':
      return ['neutral', 'warm', 'cool', 'olive'];
    default:
      return ['neutral'];
  }
}

/**
 * Calculate undertone compatibility score (0-100)
 */
export function calculateUndertoneCompatibility(
  undertone1: Undertone,
  undertone2: Undertone
): number {
  if (undertone1 === undertone2) return 100;
  if (undertone1 === 'neutral' || undertone2 === 'neutral') return 85;
  if (
    (undertone1 === 'olive' && undertone2 === 'warm') ||
    (undertone1 === 'warm' && undertone2 === 'olive')
  ) {
    return 70;
  }
  return 50; // Different undertones
}

/**
 * Get undertone badge color for UI styling
 */
export function getUndertoneBadgeColor(undertone: Undertone): {
  bg: string;
  text: string;
  border: string;
} {
  const colors = {
    warm: {
      bg: 'bg-amber-50',
      text: 'text-amber-700',
      border: 'border-amber-200',
    },
    cool: {
      bg: 'bg-blue-50',
      text: 'text-blue-700',
      border: 'border-blue-200',
    },
    neutral: {
      bg: 'bg-gray-50',
      text: 'text-gray-700',
      border: 'border-gray-200',
    },
    olive: {
      bg: 'bg-green-50',
      text: 'text-green-700',
      border: 'border-green-200',
    },
  };

  return colors[undertone];
}
