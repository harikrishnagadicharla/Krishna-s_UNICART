import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth'
import { db } from '@/lib/db'
import { addToCartSchema } from '@/lib/validations'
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

    const cartItems = await db.cartItem.findMany({
      where: { userId: currentUser.userId },
      include: {
        product: {
          include: {
            category: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0)
    const totalPrice = cartItems.reduce(
      (sum, item) => sum + (Number(item.product.price) * item.quantity),
      0
    )

    return NextResponse.json(
      createApiResponse(
        {
          items: cartItems,
          totalItems,
          totalPrice,
        },
        'Cart retrieved successfully'
      ),
      { status: 200 }
    )
  } catch (error) {
    console.error('Get cart error:', error)
    return NextResponse.json(
      createApiError('Failed to retrieve cart'),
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
    const validatedData = addToCartSchema.parse(body)

    // Check if product exists and is in stock
    const product = await db.product.findUnique({
      where: { id: validatedData.productId },
    })

    if (!product) {
      return NextResponse.json(
        createApiError('Product not found'),
        { status: 404 }
      )
    }

    if (!product.inStock || product.stock < validatedData.quantity) {
      return NextResponse.json(
        createApiError('Product is out of stock'),
        { status: 400 }
      )
    }

    // Check if item already exists in cart
    const existingCartItem = await db.cartItem.findUnique({
      where: {
        userId_productId: {
          userId: currentUser.userId,
          productId: validatedData.productId,
        },
      },
    })

    if (existingCartItem) {
      // Update quantity
      const updatedCartItem = await db.cartItem.update({
        where: { id: existingCartItem.id },
        data: {
          quantity: existingCartItem.quantity + validatedData.quantity,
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
    } else {
      // Create new cart item
      const newCartItem = await db.cartItem.create({
        data: {
          userId: currentUser.userId,
          productId: validatedData.productId,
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
        createApiResponse(newCartItem, 'Item added to cart successfully'),
        { status: 201 }
      )
    }
  } catch (error: any) {
    console.error('Add to cart error:', error)

    if (error.name === 'ZodError') {
      return NextResponse.json(
        createApiError('Validation failed', 400, error.errors),
        { status: 400 }
      )
    }

    return NextResponse.json(
      createApiError('Failed to add item to cart'),
      { status: 500 }
    )
  }
}
