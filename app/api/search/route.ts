/**
 * API route for searching foundations and shades
 */

import { NextRequest, NextResponse } from 'next/server';
import {
  searchShades,
  searchByBrandAndShade,
  getAllBrands,
  getAllFoundations,
  getDatabaseInfo,
} from '@/lib/database';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get('q');
    const brand = searchParams.get('brand');
    const type = searchParams.get('type'); // 'shade', 'brand', 'all'

    // If no query, return database info
    if (!query) {
      if (type === 'brands') {
        return NextResponse.json({ brands: getAllBrands() });
      }
      if (type === 'foundations') {
        return NextResponse.json({ foundations: getAllFoundations() });
      }
      return NextResponse.json(getDatabaseInfo());
    }

    // Search by brand and shade if both provided
    if (brand && query) {
      const results = searchByBrandAndShade(brand, query);
      return NextResponse.json({ results, count: results.length });
    }

    // Search shades
    const results = searchShades(query);
    return NextResponse.json({ results, count: results.length });
  } catch (error) {
    console.error('Error in search:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
