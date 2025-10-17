import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth'
import { db } from '@/lib/db'
import { createApiResponse, createApiError } from '@/lib/utils'

export async function GET(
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

    const order = await db.order.findFirst({
      where: {
        id: params.id,
        userId: currentUser.userId,
      },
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
        user: {
          select: {
            id: true,
            name: true,
            email: true,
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
    console.error('Get order error:', error)
    return NextResponse.json(
      createApiError('Failed to retrieve order'),
      { status: 500 }
    )
  }
}
