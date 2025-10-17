import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth'
import { db } from '@/lib/db'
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
    const period = searchParams.get('period') || 'month'

    // Calculate date range based on period
    const now = new Date()
    let startDate: Date

    switch (period) {
      case 'day':
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate())
        break
      case 'week':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
        break
      case 'month':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1)
        break
      case 'year':
        startDate = new Date(now.getFullYear(), 0, 1)
        break
      default:
        startDate = new Date(now.getFullYear(), now.getMonth(), 1)
    }

    // Get statistics
    const [
      totalUsers,
      totalProducts,
      totalOrders,
      totalRevenue,
      recentOrders,
      lowStockProducts,
      topSellingProducts,
      ordersByStatus,
    ] = await Promise.all([
      // Total users
      db.user.count({
        where: {
          createdAt: { gte: startDate },
        },
      }),
      
      // Total products
      db.product.count(),
      
      // Total orders
      db.order.count({
        where: {
          createdAt: { gte: startDate },
        },
      }),
      
      // Total revenue
      db.order.aggregate({
        where: {
          createdAt: { gte: startDate },
          status: { not: 'CANCELLED' },
        },
        _sum: {
          totalAmount: true,
        },
      }),
      
      // Recent orders
      db.order.findMany({
        take: 5,
        include: {
          user: {
            select: {
              name: true,
              email: true,
            },
          },
          orderItems: {
            include: {
              product: {
                select: {
                  name: true,
                },
              },
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      
      // Low stock products
      db.product.findMany({
        where: {
          stock: { lte: 5 },
          inStock: true,
        },
        include: {
          category: true,
        },
        orderBy: { stock: 'asc' },
        take: 10,
      }),
      
      // Top selling products
      db.product.findMany({
        include: {
          category: true,
          _count: {
            select: {
              orderItems: true,
            },
          },
        },
        orderBy: {
          orderItems: {
            _count: 'desc',
          },
        },
        take: 10,
      }),
      
      // Orders by status
      db.order.groupBy({
        by: ['status'],
        _count: {
          status: true,
        },
        where: {
          createdAt: { gte: startDate },
        },
      }),
    ])

    // Calculate revenue percentage change (mock for now)
    const revenueChange = 12.5 // This would be calculated by comparing with previous period

    // Calculate order count change (mock for now)
    const orderChange = 8.3 // This would be calculated by comparing with previous period

    const dashboard = {
      overview: {
        totalUsers,
        totalProducts,
        totalOrders,
        totalRevenue: Number(totalRevenue._sum.totalAmount || 0),
        revenueChange,
        orderChange,
      },
      recentOrders,
      lowStockProducts,
      topSellingProducts,
      ordersByStatus,
      period,
    }

    return NextResponse.json(
      createApiResponse(dashboard, 'Dashboard data retrieved successfully'),
      { status: 200 }
    )
  } catch (error) {
    console.error('Get dashboard error:', error)
    return NextResponse.json(
      createApiError('Failed to retrieve dashboard data'),
      { status: 500 }
    )
  }
}
