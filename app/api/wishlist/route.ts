import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth'
import { db } from '@/lib/db'
import { addToWishlistSchema } from '@/lib/validations'
import { createApiResponse, createApiError } from '@/lib/utils'

export async function GET(request: NextRequest) {
  try {
    const currentUser = await getCurrentUser()

    if (!currentUser) {
      return NextResponse.json(
        createApiError('Unauthorized'),
        { status: 401 }
      )
    }

    const wishlistItems = await db.wishlistItem.findMany({
      where: { userId: currentUser.userId },
      include: {
        product: {
          include: {
            category: true,
            reviews: {
              select: {
                rating: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    // Calculate average ratings for products
    const itemsWithRatings = wishlistItems.map(item => ({
      ...item,
      product: {
        ...item.product,
        rating: item.product.reviews.length > 0
          ? item.product.reviews.reduce((sum, review) => sum + review.rating, 0) / item.product.reviews.length
          : 0,
        reviewsCount: item.product.reviews.length,
      },
    }))

    return NextResponse.json(
      createApiResponse(itemsWithRatings, 'Wishlist retrieved successfully'),
      { status: 200 }
    )
  } catch (error) {
    console.error('Get wishlist error:', error)
    return NextResponse.json(
      createApiError('Failed to retrieve wishlist'),
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const currentUser = await getCurrentUser()

    if (!currentUser) {
      return NextResponse.json(
        createApiError('Unauthorized'),
        { status: 401 }
      )
    }

    const body = await request.json()
    const validatedData = addToWishlistSchema.parse(body)

    // Check if product exists
    const product = await db.product.findUnique({
      where: { id: validatedData.productId },
    })

    if (!product) {
      return NextResponse.json(
        createApiError('Product not found'),
        { status: 404 }
      )
    }

    // Check if item already exists in wishlist
    const existingWishlistItem = await db.wishlistItem.findUnique({
      where: {
        userId_productId: {
          userId: currentUser.userId,
          productId: validatedData.productId,
        },
      },
    })

    if (existingWishlistItem) {
      return NextResponse.json(
        createApiError('Product already in wishlist'),
        { status: 400 }
      )
    }

    // Add to wishlist
    const wishlistItem = await db.wishlistItem.create({
      data: {
        userId: currentUser.userId,
        productId: validatedData.productId,
      },
      include: {
        product: {
          include: {
            category: true,
          },
        },
      },
    })

    return NextResponse.json(
      createApiResponse(wishlistItem, 'Item added to wishlist successfully'),
      { status: 201 }
    )
  } catch (error: any) {
    console.error('Add to wishlist error:', error)

    if (error.name === 'ZodError') {
      return NextResponse.json(
        createApiError('Validation failed', 400, error.errors),
        { status: 400 }
      )
    }

    return NextResponse.json(
      createApiError('Failed to add item to wishlist'),
      { status: 500 }
    )
  }
}
