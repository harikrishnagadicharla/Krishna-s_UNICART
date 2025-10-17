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

    // Clear all cart items for user
    await db.cartItem.deleteMany({
      where: { userId: currentUser.userId },
    })

    return NextResponse.json(
      createApiResponse(null, 'Cart cleared successfully'),
      { status: 200 }
    )
  } catch (error) {
    console.error('Clear cart error:', error)
    return NextResponse.json(
      createApiError('Failed to clear cart'),
      { status: 500 }
    )
  }
}
