import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth'
import { db } from '@/lib/db'
import { createApiResponse, createApiError } from '@/lib/utils'

export async function DELETE(request: NextRequest) {
  try {
    const currentUser = await getCurrentUser()

    if (!currentUser) {
      return NextResponse.json(
        createApiError('Unauthorized'),
        { status: 401 }
      )
    }

    // Clear all wishlist items for user
    await db.wishlistItem.deleteMany({
      where: { userId: currentUser.userId },
    })

    return NextResponse.json(
      createApiResponse(null, 'Wishlist cleared successfully'),
      { status: 200 }
    )
  } catch (error) {
    console.error('Clear wishlist error:', error)
    return NextResponse.json(
      createApiError('Failed to clear wishlist'),
      { status: 500 }
    )
  }
}
