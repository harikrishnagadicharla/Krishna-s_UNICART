import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth'
import { db } from '@/lib/db'
import { createProductSchema } from '@/lib/validations'
import { createApiResponse, createApiError } from '@/lib/utils'

export async function GET(request: NextRequest) {
  try {
    const currentUser = await getCurrentUser()

    if (!currentUser || currentUser.role !== 'ADMIN') {
      return NextResponse.json(
        createApiError('Admin access required'),
        { status: 403 }
      )
    }

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const search = searchParams.get('search') || ''

    const skip = (page - 1) * limit

    const where = search
      ? {
          OR: [
            { name: { contains: search, mode: 'insensitive' as const } },
            { description: { contains: search, mode: 'insensitive' as const } },
            { brand: { contains: search, mode: 'insensitive' as const } },
          ],
        }
      : {}

    const [products, total] = await Promise.all([
      db.product.findMany({
        where,
        include: {
          category: true,
          _count: {
            select: {
              reviews: true,
              orderItems: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      db.product.count({ where }),
    ])

    const pages = Math.ceil(total / limit)

    return NextResponse.json(
      createApiResponse(
        {
          products,
          pagination: {
            page,
            limit,
            total,
            pages,
            hasNext: page < pages,
            hasPrev: page > 1,
          },
        },
        'Products retrieved successfully'
      ),
      { status: 200 }
    )
  } catch (error) {
    console.error('Get admin products error:', error)
    return NextResponse.json(
      createApiError('Failed to retrieve products'),
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const currentUser = await getCurrentUser()

    if (!currentUser || currentUser.role !== 'ADMIN') {
      return NextResponse.json(
        createApiError('Admin access required'),
        { status: 403 }
      )
    }

    const body = await request.json()
    const validatedData = createProductSchema.parse(body)

    // Check if category exists
    const category = await db.category.findUnique({
      where: { id: validatedData.categoryId },
    })

    if (!category) {
      return NextResponse.json(
        createApiError('Category not found'),
        { status: 400 }
      )
    }

    const product = await db.product.create({
      data: {
        ...validatedData,
        inStock: validatedData.stock > 0,
      },
      include: {
        category: true,
      },
    })

    return NextResponse.json(
      createApiResponse(product, 'Product created successfully'),
      { status: 201 }
    )
  } catch (error: any) {
    console.error('Create product error:', error)

    if (error.name === 'ZodError') {
      return NextResponse.json(
        createApiError('Validation failed', 400, error.errors),
        { status: 400 }
      )
    }

    return NextResponse.json(
      createApiError('Failed to create product'),
      { status: 500 }
    )
  }
}
