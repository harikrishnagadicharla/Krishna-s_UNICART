import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth'
import { db } from '@/lib/db'
import { updateProductSchema } from '@/lib/validations'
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
        },
        orderItems: true,
      },
    })

    if (!product) {
      return NextResponse.json(
        createApiError('Product not found'),
        { status: 404 }
      )
    }

    return NextResponse.json(
      createApiResponse(product, 'Product retrieved successfully'),
      { status: 200 }
    )
  } catch (error) {
    console.error('Get admin product error:', error)
    return NextResponse.json(
      createApiError('Failed to retrieve product'),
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
    const validatedData = updateProductSchema.parse(body)

    // Check if product exists
    const existingProduct = await db.product.findUnique({
      where: { id: params.id },
    })

    if (!existingProduct) {
      return NextResponse.json(
        createApiError('Product not found'),
        { status: 404 }
      )
    }

    // Check if category exists (if categoryId is being updated)
    if (validatedData.categoryId) {
      const category = await db.category.findUnique({
        where: { id: validatedData.categoryId },
      })

      if (!category) {
        return NextResponse.json(
          createApiError('Category not found'),
          { status: 400 }
        )
      }
    }

    const product = await db.product.update({
      where: { id: params.id },
      data: {
        ...validatedData,
        ...(validatedData.stock !== undefined && {
          inStock: validatedData.stock > 0,
        }),
      },
      include: {
        category: true,
      },
    })

    return NextResponse.json(
      createApiResponse(product, 'Product updated successfully'),
      { status: 200 }
    )
  } catch (error: any) {
    console.error('Update product error:', error)

    if (error.name === 'ZodError') {
      return NextResponse.json(
        createApiError('Validation failed', 400, error.errors),
        { status: 400 }
      )
    }

    return NextResponse.json(
      createApiError('Failed to update product'),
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

    if (!currentUser || currentUser.role !== 'ADMIN') {
      return NextResponse.json(
        createApiError('Admin access required'),
        { status: 403 }
      )
    }

    // Check if product exists
    const product = await db.product.findUnique({
      where: { id: params.id },
    })

    if (!product) {
      return NextResponse.json(
        createApiError('Product not found'),
        { status: 404 }
      )
    }

    // Delete product (this will cascade delete related records)
    await db.product.delete({
      where: { id: params.id },
    })

    return NextResponse.json(
      createApiResponse(null, 'Product deleted successfully'),
      { status: 200 }
    )
  } catch (error) {
    console.error('Delete product error:', error)
    return NextResponse.json(
      createApiError('Failed to delete product'),
      { status: 500 }
    )
  }
}
