import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth'
import { db } from '@/lib/db'
import { createApiResponse, createApiError } from '@/lib/utils'

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const currentUser = await getCurrentUser()

    if (!currentUser) {
      return NextResponse.json(
        createApiError('Unauthorized'),
        { status: 401 }
      )
    }

    // Check if wishlist item exists and belongs to user
    const wishlistItem = await db.wishlistItem.findFirst({
      where: {
        id: params.id,
        userId: currentUser.userId,
      },
    })

    if (!wishlistItem) {
      return NextResponse.json(
        createApiError('Wishlist item not found'),
        { status: 404 }
      )
    }

    // Remove from wishlist
    await db.wishlistItem.delete({
      where: { id: params.id },
    })

    return NextResponse.json(
      createApiResponse(null, 'Item removed from wishlist successfully'),
      { status: 200 }
    )
  } catch (error) {
    console.error('Remove from wishlist error:', error)
    return NextResponse.json(
      createApiError('Failed to remove item from wishlist'),
      { status: 500 }
    )
  }
}
