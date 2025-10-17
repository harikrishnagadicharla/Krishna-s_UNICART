import { NextRequest, NextResponse } from 'next/server'
import { db, searchProducts } from '@/lib/db'
import { productQuerySchema } from '@/lib/validations'
import { createApiResponse, createApiError } from '@/lib/utils'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const queryParams = Object.fromEntries(searchParams.entries())
    
    const validatedParams = productQuerySchema.parse(queryParams)
    
    const {
      page = 1,
      limit = 12,
      category,
      search,
      minPrice,
      maxPrice,
      brand,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = validatedParams

    const filters = {
      category,
      minPrice,
      maxPrice,
      brand,
    }

    const result = await searchProducts(
      search || '',
      filters,
      page,
      limit,
      sortBy,
      sortOrder
    )

    return NextResponse.json(
      createApiResponse(result, 'Products retrieved successfully'),
      { status: 200 }
    )
  } catch (error: any) {
    console.error('Get products error:', error)

    if (error.name === 'ZodError') {
      return NextResponse.json(
        createApiError('Invalid query parameters', 400, error.errors),
        { status: 400 }
      )
    }

    return NextResponse.json(
      createApiError('Failed to retrieve products'),
      { status: 500 }
    )
  }
}
