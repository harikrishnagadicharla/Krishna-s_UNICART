import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth'
import { db } from '@/lib/db'
import { updateCartItemSchema } from '@/lib/validations'
import { createApiResponse, createApiError } from '@/lib/utils'

export async function PUT(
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

    const body = await request.json()
    const validatedData = updateCartItemSchema.parse(body)

    // Check if cart item exists and belongs to user
    const cartItem = await db.cartItem.findFirst({
      where: {
        id: params.id,
        userId: currentUser.userId,
      },
      include: {
        product: true,
      },
    })

    if (!cartItem) {
      return NextResponse.json(
        createApiError('Cart item not found'),
        { status: 404 }
      )
    }

    // Check stock availability
    if (cartItem.product.stock < validatedData.quantity) {
      return NextResponse.json(
        createApiError('Insufficient stock'),
        { status: 400 }
      )
    }

    // Update cart item
    const updatedCartItem = await db.cartItem.update({
      where: { id: params.id },
      data: {
        quantity: validatedData.quantity,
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
      createApiResponse(updatedCartItem, 'Cart item updated successfully'),
      { status: 200 }
    )
  } catch (error: any) {
    console.error('Update cart item error:', error)

    if (error.name === 'ZodError') {
      return NextResponse.json(
        createApiError('Validation failed', 400, error.errors),
        { status: 400 }
      )
    }

    return NextResponse.json(
      createApiError('Failed to update cart item'),
      { status: 500 }
    )
  }
}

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

    // Check if cart item exists and belongs to user
    const cartItem = await db.cartItem.findFirst({
      where: {
        id: params.id,
        userId: currentUser.userId,
      },
    })

    if (!cartItem) {
      return NextResponse.json(
        createApiError('Cart item not found'),
        { status: 404 }
      )
    }

    // Delete cart item
    await db.cartItem.delete({
      where: { id: params.id },
    })

    return NextResponse.json(
      createApiResponse(null, 'Cart item removed successfully'),
      { status: 200 }
    )
  } catch (error) {
    console.error('Delete cart item error:', error)
    return NextResponse.json(
      createApiError('Failed to remove cart item'),
      { status: 500 }
    )
  }
}
