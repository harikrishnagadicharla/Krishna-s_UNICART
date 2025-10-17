'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'

export default function AdminPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()

  useEffect(() => {
    if (!isAuthenticated || user?.email !== 'admin@example.com') {
      router.push('/auth/login')
    } else {
      router.push('/admin/dashboard')
    }
  }, [isAuthenticated, user, router])

  return null
}
