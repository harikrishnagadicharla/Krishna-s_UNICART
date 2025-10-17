import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'user'
  address?: string
  phone?: string
  createdAt: string
}

interface AuthStore {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => boolean
  register: (name: string, email: string, password: string) => boolean
  logout: () => void
  updateProfile: (data: Partial<User>) => void
}

// Default admin credentials
const ADMIN_EMAIL = 'admin@example.com'
const ADMIN_PASSWORD = 'Admin@123'

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,

      login: (email: string, password: string) => {
        // Check admin credentials
        if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
          const adminUser: User = {
            id: 'admin-001',
            name: 'Admin User',
            email: ADMIN_EMAIL,
            role: 'admin',
            createdAt: new Date().toISOString(),
          }
          set({ user: adminUser, isAuthenticated: true })
          return true
        }

        // Check registered users from localStorage
        const users = JSON.parse(localStorage.getItem('unicart-users') || '[]')
        const foundUser = users.find(
          (u: any) => u.email === email && u.password === password
        )

        if (foundUser) {
          const { password: _, ...userWithoutPassword } = foundUser
          set({ user: userWithoutPassword, isAuthenticated: true })
          return true
        }

        return false
      },

      register: (name: string, email: string, password: string) => {
        // Prevent admin email registration
        if (email === ADMIN_EMAIL) {
          return false
        }

        // Check if user already exists
        const users = JSON.parse(localStorage.getItem('unicart-users') || '[]')
        const existingUser = users.find((u: any) => u.email === email)

        if (existingUser) {
          return false
        }

        // Create new user
        const newUser = {
          id: `user-${Date.now()}`,
          name,
          email,
          password, // In production, this should be hashed
          role: 'user' as const,
          createdAt: new Date().toISOString(),
        }

        users.push(newUser)
        localStorage.setItem('unicart-users', JSON.stringify(users))

        // Auto-login after registration
        const { password: _, ...userWithoutPassword } = newUser
        set({ user: userWithoutPassword, isAuthenticated: true })
        return true
      },

      logout: () => {
        set({ user: null, isAuthenticated: false })
      },

      updateProfile: (data: Partial<User>) => {
        const currentUser = get().user
        if (!currentUser) return

        const updatedUser = { ...currentUser, ...data }
        set({ user: updatedUser })

        // Update in localStorage if not admin
        if (currentUser.role !== 'admin') {
          const users = JSON.parse(localStorage.getItem('unicart-users') || '[]')
          const updatedUsers = users.map((u: any) =>
            u.id === currentUser.id ? { ...u, ...data } : u
          )
          localStorage.setItem('unicart-users', JSON.stringify(updatedUsers))
        }
      },
    }),
    {
      name: 'unicart-auth',
    }
  )
)

