// Core domain types for ShadeSync

export type Undertone = 'warm' | 'cool' | 'neutral' | 'olive';
export type FinishType = 'matte' | 'natural' | 'dewy' | 'satin' | 'radiant';
export type Coverage = 'sheer' | 'light' | 'medium' | 'full' | 'buildable';
export type SkinType = 'dry' | 'oily' | 'combination' | 'normal' | 'sensitive' | 'all';

/**
 * Represents a single foundation shade
 */
export interface Shade {
  id: string;
  name: string;
  hex: string; // Hex color code
  undertone: Undertone;
  description?: string;
  rgb?: { r: number; g: number; b: number }; // Optional RGB values
  lab?: { l: number; a: number; b: number }; // Optional LAB color space values
}

/**
 * Represents a foundation product from a brand
 */
export interface Foundation {
  id: string;
  brandId: string;
  name: string; // Product line name (e.g., "Radiant Creamy Concealer")
  shades: Shade[];
  finish?: FinishType;
  coverage?: Coverage;
  suitableForSkinTypes?: SkinType[];
  price?: number;
  productUrl?: string;
}

/**
 * Represents a makeup brand
 */
export interface Brand {
  id: string;
  name: string;
  description?: string;
  logoUrl?: string;
  website?: string;
  priceRange?: 'drugstore' | 'mid-range' | 'luxury' | 'premium';
}

/**
 * Represents a shade match result
 */
export interface ShadeMatch {
  shade: Shade;
  foundation: Foundation;
  brand: Brand;
  similarityScore: number; // 0-100, higher is better match
  colorDistance: number; // LAB color space distance
  undertoneMatch: boolean;
}

/**
 * Search filters for finding foundation matches
 */
export interface SearchFilters {
  undertones?: Undertone[];
  finishTypes?: FinishType[];
  coverageLevels?: Coverage[];
  priceRange?: Brand['priceRange'][];
  skinTypes?: SkinType[];
}

/**
 * User's current foundation shade (what they're matching from)
 */
export interface UserShade {
  brandId: string;
  foundationId: string;
  shadeId: string;
}

/**
 * Community-contributed shade match
 */
export interface CommunityMatch {
  id: string;
  sourceShade: UserShade;
  matchedShade: UserShade;
  userId?: string;
  confidence: 'exact' | 'close' | 'similar';
  upvotes: number;
  downvotes: number;
  verified: boolean;
  createdAt: Date;
}

/**
 * Database structure for foundation data
 */
export interface FoundationDatabase {
  brands: Brand[];
  foundations: Foundation[];
  lastUpdated: string;
}
