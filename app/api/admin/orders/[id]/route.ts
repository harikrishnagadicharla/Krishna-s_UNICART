import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth'
import { db } from '@/lib/db'
import { updateOrderStatusSchema } from '@/lib/validations'
import { createApiResponse, createApiError } from '@/lib/utils'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const currentUser = await getCurrentUser()

    if (!currentUser || currentUser.role !== 'ADMIN') {
      return NextResponse.json(
        createApiError('Admin access required'),
        { status: 403 }
      )
    }

    const order = await db.order.findUnique({
      where: { id: params.id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
          },
        },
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
    })

    if (!order) {
      return NextResponse.json(
        createApiError('Order not found'),
        { status: 404 }
      )
    }

    return NextResponse.json(
      createApiResponse(order, 'Order retrieved successfully'),
      { status: 200 }
    )
  } catch (error) {
    console.error('Get admin order error:', error)
    return NextResponse.json(
      createApiError('Failed to retrieve order'),
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const currentUser = await getCurrentUser()

    if (!currentUser || currentUser.role !== 'ADMIN') {
      return NextResponse.json(
        createApiError('Admin access required'),
        { status: 403 }
      )
    }

    const body = await request.json()
    const validatedData = updateOrderStatusSchema.parse(body)

    // Check if order exists
    const existingOrder = await db.order.findUnique({
      where: { id: params.id },
    })

    if (!existingOrder) {
      return NextResponse.json(
        createApiError('Order not found'),
        { status: 404 }
      )
    }

    const order = await db.order.update({
      where: { id: params.id },
      data: validatedData,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
          },
        },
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
    })

    return NextResponse.json(
      createApiResponse(order, 'Order updated successfully'),
      { status: 200 }
    )
  } catch (error: any) {
    console.error('Update order error:', error)

    if (error.name === 'ZodError') {
      return NextResponse.json(
        createApiError('Validation failed', 400, error.errors),
        { status: 400 }
      )
    }

    return NextResponse.json(
      createApiError('Failed to update order'),
      { status: 500 }
    )
  }
}
