import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { createApiResponse, createApiError } from '@/lib/utils'

export async function GET(request: NextRequest) {
  try {
    const categories = await db.category.findMany({
      orderBy: { name: 'asc' },
      include: {
        _count: {
          select: {
            products: true,
          },
        },
      },
    })

    return NextResponse.json(
      createApiResponse(categories, 'Categories retrieved successfully'),
      { status: 200 }
    )
  } catch (error) {
    console.error('Get categories error:', error)
    return NextResponse.json(
      createApiError('Failed to retrieve categories'),
      { status: 500 }
    )
  }
}
