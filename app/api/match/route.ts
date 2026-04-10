/**
 * API route for finding matching foundation shades
 */

import { NextRequest, NextResponse } from 'next/server';
import {
  getAllFoundations,
  getAllBrands,
  getShadeById,
  getFoundationById,
} from '@/lib/database';
import { findShadeMatches, getTopMatches } from '@/lib/colorMatcher';
import type { SearchFilters } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { foundationId, shadeId, filters, limit = 20 } = body;

    // Validate input
    if (!foundationId || !shadeId) {
      return NextResponse.json(
        { error: 'foundationId and shadeId are required' },
        { status: 400 }
      );
    }

    // Get the source shade
    const sourceShade = getShadeById(foundationId, shadeId);
    if (!sourceShade) {
      return NextResponse.json(
        { error: 'Shade not found' },
        { status: 404 }
      );
    }

    // Get all foundations and brands
    const foundations = getAllFoundations();
    const brands = getAllBrands();

    // Find matches
    const searchFilters: SearchFilters | undefined = filters;
    const matches = findShadeMatches(
      sourceShade,
      foundations,
      brands,
      searchFilters,
      foundationId
    );

    // Get top matches
    const topMatches = getTopMatches(matches, limit);

    // Get source foundation info
    const sourceFoundation = getFoundationById(foundationId);
    const sourceBrand = brands.find(
      (b) => b.id === sourceFoundation?.brandId
    );

    return NextResponse.json({
      source: {
        shade: sourceShade,
        foundation: sourceFoundation,
        brand: sourceBrand,
      },
      matches: topMatches,
      totalMatches: matches.length,
    });
  } catch (error) {
    console.error('Error in shade matching:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// GET endpoint for quick shade lookup
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const foundationId = searchParams.get('foundationId');
    const shadeId = searchParams.get('shadeId');

    if (!foundationId || !shadeId) {
      return NextResponse.json(
        { error: 'foundationId and shadeId are required' },
        { status: 400 }
      );
    }

    const shade = getShadeById(foundationId, shadeId);
    if (!shade) {
      return NextResponse.json(
        { error: 'Shade not found' },
        { status: 404 }
      );
    }

    const foundation = getFoundationById(foundationId);
    const brands = getAllBrands();
    const brand = brands.find((b) => b.id === foundation?.brandId);

    return NextResponse.json({
      shade,
      foundation,
      brand,
    });
  } catch (error) {
    console.error('Error in shade lookup:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
