import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth'
import { db } from '@/lib/db'
import { createOrderSchema } from '@/lib/validations'
import { generateOrderNumber } from '@/lib/auth'
import { sendEmail, getOrderConfirmationTemplate } from '@/lib/email'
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

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')

    const skip = (page - 1) * limit

    const [orders, total] = await Promise.all([
      db.order.findMany({
        where: { userId: currentUser.userId },
        include: {
          orderItems: {
            include: {
              product: {
                include: {
                  category: true,
                },
              },
            },
          },
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      db.order.count({
        where: { userId: currentUser.userId },
      }),
    ])

    const pages = Math.ceil(total / limit)

    return NextResponse.json(
      createApiResponse(
        {
          orders,
          pagination: {
            page,
            limit,
            total,
            pages,
            hasNext: page < pages,
            hasPrev: page > 1,
          },
        },
        'Orders retrieved successfully'
      ),
      { status: 200 }
    )
  } catch (error) {
    console.error('Get orders error:', error)
    return NextResponse.json(
      createApiError('Failed to retrieve orders'),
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
    const validatedData = createOrderSchema.parse(body)

    // Get user's cart items
    const cartItems = await db.cartItem.findMany({
      where: { userId: currentUser.userId },
      include: {
        product: true,
      },
    })

    if (cartItems.length === 0) {
      return NextResponse.json(
        createApiError('Cart is empty'),
        { status: 400 }
      )
    }

    // Calculate total amount
    const totalAmount = cartItems.reduce(
      (sum, item) => sum + (Number(item.product.price) * item.quantity),
      0
    )

    // Create order using transaction
    const order = await db.$transaction(async (tx) => {
      // Create order
      const newOrder = await tx.order.create({
        data: {
          userId: currentUser.userId,
          orderNumber: generateOrderNumber(),
          totalAmount,
          shippingAddress: validatedData.shippingAddress,
          billingAddress: validatedData.billingAddress,
          paymentMethod: validatedData.paymentMethod,
          notes: validatedData.notes,
        },
      })

      // Create order items
      const orderItems = await Promise.all(
        cartItems.map((cartItem) =>
          tx.orderItem.create({
            data: {
              orderId: newOrder.id,
              productId: cartItem.productId,
              quantity: cartItem.quantity,
              price: cartItem.product.price,
            },
          })
        )
      )

      // Update product stock
      await Promise.all(
        cartItems.map((cartItem) =>
          tx.product.update({
            where: { id: cartItem.productId },
            data: {
              stock: {
                decrement: cartItem.quantity,
              },
              inStock: {
                set: cartItem.product.stock - cartItem.quantity > 0,
              },
            },
          })
        )
      )

      // Clear user's cart
      await tx.cartItem.deleteMany({
        where: { userId: currentUser.userId },
      })

      return { ...newOrder, orderItems }
    })

    // Get user data for email
    const user = await db.user.findUnique({
      where: { id: currentUser.userId },
      select: { name: true, email: true },
    })

    if (user) {
      // Send order confirmation email (don't wait for it)
      sendEmail({
        to: user.email,
        subject: `Order Confirmation - ${order.orderNumber}`,
        html: getOrderConfirmationTemplate({
          orderNumber: order.orderNumber,
          customerName: user.name,
          totalAmount: Number(order.totalAmount),
          items: cartItems.map(item => ({
            name: item.product.name,
            quantity: item.quantity,
            price: Number(item.product.price),
          })),
          shippingAddress: validatedData.shippingAddress,
        }),
      }).catch(console.error)
    }

    return NextResponse.json(
      createApiResponse(order, 'Order created successfully'),
      { status: 201 }
    )
  } catch (error: any) {
    console.error('Create order error:', error)

    if (error.name === 'ZodError') {
      return NextResponse.json(
        createApiError('Validation failed', 400, error.errors),
        { status: 400 }
      )
    }

    return NextResponse.json(
      createApiError('Failed to create order'),
      { status: 500 }
    )
  }
}
