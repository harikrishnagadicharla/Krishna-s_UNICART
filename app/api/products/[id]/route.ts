import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { createApiResponse, createApiError } from '@/lib/utils'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const product = await db.product.findUnique({
      where: { id: params.id },
      include: {
        category: true,
        reviews: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
              },
            },
          },
          orderBy: {
            createdAt: 'desc',
          },
        },
      },
    })

    if (!product) {
      return NextResponse.json(
        createApiError('Product not found'),
        { status: 404 }
      )
    }

    // Calculate average rating
    const averageRating = product.reviews.length > 0
      ? product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length
      : 0

    const productWithRating = {
      ...product,
      rating: Math.round(averageRating * 10) / 10, // Round to 1 decimal place
      reviewsCount: product.reviews.length,
    }

    return NextResponse.json(
      createApiResponse(productWithRating, 'Product retrieved successfully'),
      { status: 200 }
    )
  } catch (error) {
    console.error('Get product error:', error)
    return NextResponse.json(
      createApiError('Failed to retrieve product'),
      { status: 500 }
    )
  }
}
