'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { BarChart3, TrendingUp, Users, ShoppingCart, DollarSign } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import AdminSidebar from '@/components/AdminSidebar'
import AdminHeader from '@/components/AdminHeader'

export default function AnalyticsPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth/login')
      return
    }
    
    if (user?.email !== 'admin@example.com') {
      router.push('/')
      return
    }
  }, [isAuthenticated, user, router])

  if (!isAuthenticated || user?.email !== 'admin@example.com') {
    return null
  }

  const analytics = [
    {
      title: 'Total Revenue',
      value: '$0.00',
      change: '+0%',
      icon: DollarSign,
      color: 'green'
    },
    {
      title: 'Total Orders',
      value: '0',
      change: '+0%',
      icon: ShoppingCart,
      color: 'blue'
    },
    {
      title: 'Total Customers',
      value: '0',
      change: '+0%',
      icon: Users,
      color: 'purple'
    },
    {
      title: 'Conversion Rate',
      value: '0%',
      change: '+0%',
      icon: TrendingUp,
      color: 'orange'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminSidebar />
      
      <div className="ml-64">
        <AdminHeader />
        
        <main className="p-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics</h1>
            <p className="text-gray-600">Track your store performance and insights</p>
          </div>

          {/* Analytics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {analytics.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">{item.title}</p>
                      <p className="text-3xl font-bold text-gray-900">{item.value}</p>
                      <p className="text-sm text-green-600 mt-2">{item.change}</p>
                    </div>
                    <div className={`p-3 rounded-lg ${
                      item.color === 'green' ? 'bg-green-100' :
                      item.color === 'blue' ? 'bg-blue-100' :
                      item.color === 'purple' ? 'bg-purple-100' :
                      'bg-orange-100'
                    }`}>
                      <Icon className={`w-6 h-6 ${
                        item.color === 'green' ? 'text-green-600' :
                        item.color === 'blue' ? 'text-blue-600' :
                        item.color === 'purple' ? 'text-purple-600' :
                        'text-orange-600'
                      }`} />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Charts Placeholder */}
          <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Performance Overview</h2>
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-500">Analytics charts will be displayed here</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

