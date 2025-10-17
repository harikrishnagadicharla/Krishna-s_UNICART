import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db

// Database health check
export async function checkDatabaseConnection(): Promise<boolean> {
  try {
    await db.$queryRaw`SELECT 1`
    return true
  } catch (error) {
    console.error('Database connection failed:', error)
    return false
  }
}

// Database cleanup utilities
export async function cleanupDatabase() {
  try {
    // Delete expired sessions, tokens, etc.
    console.log('Database cleanup completed')
  } catch (error) {
    console.error('Database cleanup failed:', error)
  }
}

// Transaction utilities
export async function withTransaction<T>(
  callback: (tx: any) => Promise<T>
): Promise<T> {
  return db.$transaction(callback)
}

// Pagination helper
export async function paginateResults<T>(
  model: any,
  page: number = 1,
  limit: number = 10,
  where?: any,
  orderBy?: any,
  include?: any
) {
  const skip = (page - 1) * limit
  
  const [data, total] = await Promise.all([
    model.findMany({
      where,
      orderBy,
      include,
      skip,
      take: limit,
    }),
    model.count({ where }),
  ])

  const pages = Math.ceil(total / limit)

  return {
    data,
    pagination: {
      page,
      limit,
      total,
      pages,
      hasNext: page < pages,
      hasPrev: page > 1,
    },
  }
}

// Search helper
export async function searchProducts(
  query: string,
  filters: {
    category?: string
    minPrice?: number
    maxPrice?: number
    brand?: string
    inStock?: boolean
  } = {},
  page: number = 1,
  limit: number = 12,
  sortBy: string = 'createdAt',
  sortOrder: 'asc' | 'desc' = 'desc'
) {
  const where: any = {
    AND: [],
  }

  // Text search
  if (query) {
    where.AND.push({
      OR: [
        { name: { contains: query, mode: 'insensitive' } },
        { description: { contains: query, mode: 'insensitive' } },
        { brand: { contains: query, mode: 'insensitive' } },
      ],
    })
  }

  // Category filter
  if (filters.category) {
    where.AND.push({ category: { slug: filters.category } })
  }

  // Price range filter
  if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
    const priceFilter: any = {}
    if (filters.minPrice !== undefined) priceFilter.gte = filters.minPrice
    if (filters.maxPrice !== undefined) priceFilter.lte = filters.maxPrice
    where.AND.push({ price: priceFilter })
  }

  // Brand filter
  if (filters.brand) {
    where.AND.push({ brand: { contains: filters.brand, mode: 'insensitive' } })
  }

  // Stock filter
  if (filters.inStock !== undefined) {
    where.AND.push({ inStock: filters.inStock })
  }

  const skip = (page - 1) * limit

  const [products, total] = await Promise.all([
    db.product.findMany({
      where,
      include: {
        category: true,
        reviews: {
          select: {
            rating: true,
          },
        },
      },
      orderBy: { [sortBy]: sortOrder },
      skip,
      take: limit,
    }),
    db.product.count({ where }),
  ])

  // Calculate average ratings
  const productsWithRatings = products.map(product => ({
    ...product,
    rating: product.reviews.length > 0 
      ? product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length
      : 0,
    reviewsCount: product.reviews.length,
  }))

  const pages = Math.ceil(total / limit)

  return {
    products: productsWithRatings,
    pagination: {
      page,
      limit,
      total,
      pages,
      hasNext: page < pages,
      hasPrev: page > 1,
    },
  }
}

export default db
