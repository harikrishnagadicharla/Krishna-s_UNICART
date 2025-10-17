import { NextResponse } from 'next/server'
import { clearAuthCookie } from '@/lib/auth'
import { createApiResponse } from '@/lib/utils'

export async function POST() {
  try {
    // Clear auth cookie
    clearAuthCookie()

    return NextResponse.json(
      createApiResponse(null, 'Logout successful'),
      { status: 200 }
    )
  } catch (error) {
    console.error('Logout error:', error)
    return NextResponse.json(
      { error: 'Logout failed' },
      { status: 500 }
    )
  }
}
