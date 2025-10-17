'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Search, ShoppingCart, User, Heart, ChevronDown, LogOut, UserCircle, Package } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { useWishlistStore } from '@/store/wishlistStore'
import { useAuthStore } from '@/store/authStore'
import { useSearchStore } from '@/store/searchStore'

export default function Header() {
  const router = useRouter()
  const totalItems = useCartStore((state) => state.getTotalItems())
  const wishlistItems = useWishlistStore((state) => state.items.length)
  const { user, isAuthenticated, logout } = useAuthStore()
  const { searchQuery, setSearchQuery } = useSearchStore()
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleLogout = () => {
    logout()
    setShowProfileMenu(false)
    router.push('/')
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value)
  }

  const isAdmin = user?.role === 'admin'

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      {/* Top Banner */}
      <div className="bg-blue-600 text-white py-3 px-4 text-center text-sm font-medium">
        ⚡ Summer Sale - Up to 50% Off on Selected Items! Free Shipping on Orders Over $50
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-8 py-6">
        <div className="flex items-center justify-between gap-8">
          {/* Logo */}
          <Link href="/" className="flex flex-col">
            <span className="text-3xl font-bold text-blue-600">UniCart</span>
            <span className="text-xs text-gray-600 -mt-1">by Aishani</span>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search for products, brands and more..."
                className="w-full px-6 py-3 pl-12 border-2 border-gray-200 rounded-full focus:outline-none focus:border-blue-500 transition-colors"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            </form>
          </div>

          {/* User Actions */}
          <div className="flex items-center gap-6">
            {/* Profile/Login */}
            {mounted && isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors"
                >
                  <div className="flex flex-col items-center gap-1">
                    <User className="w-6 h-6" />
                    <span className="text-xs font-medium">Profile</span>
                  </div>
                  <ChevronDown className="w-4 h-4" />
                </button>

                {/* Dropdown Menu */}
                {showProfileMenu && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setShowProfileMenu(false)}
                    />
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-20">
                      <div className="px-4 py-3 border-b border-gray-100">
                        <p className="text-sm font-semibold text-gray-900">{user?.name}</p>
                        <p className="text-xs text-gray-500">{user?.email}</p>
                      </div>
                      <Link
                        href="/account"
                        onClick={() => setShowProfileMenu(false)}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                      >
                        <UserCircle className="w-5 h-5 text-gray-600" />
                        <span className="text-sm text-gray-700">My Profile</span>
                      </Link>
                      {isAdmin && (
                        <Link
                          href="/admin/dashboard"
                          onClick={() => setShowProfileMenu(false)}
                          className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                        >
                          <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center">
                            <span className="text-white text-xs font-bold">A</span>
                          </div>
                          <span className="text-sm text-gray-700">Admin Dashboard</span>
                        </Link>
                      )}
                      <Link
                        href="/account/orders"
                        onClick={() => setShowProfileMenu(false)}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                      >
                        <Package className="w-5 h-5 text-gray-600" />
                        <span className="text-sm text-gray-700">My Orders</span>
                      </Link>
                      {!isAdmin && (
                        <Link
                          href="/wishlist"
                          onClick={() => setShowProfileMenu(false)}
                          className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                        >
                          <Heart className="w-5 h-5 text-gray-600" />
                          <span className="text-sm text-gray-700">Wishlist</span>
                        </Link>
                      )}
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors border-t border-gray-100 mt-2"
                      >
                        <LogOut className="w-5 h-5 text-red-600" />
                        <span className="text-sm text-red-600 font-medium">Logout</span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <Link
                href="/auth/login"
                className="flex flex-col items-center gap-1 text-gray-700 hover:text-blue-600 transition-colors"
              >
                <User className="w-6 h-6" />
                <span className="text-xs font-medium">Login</span>
              </Link>
            )}

            {/* Wishlist - Hide for Admin */}
            {mounted && (!isAuthenticated || !isAdmin) && (
              <Link
                href="/wishlist"
                className="flex flex-col items-center gap-1 text-gray-700 hover:text-blue-600 transition-colors relative"
              >
                <Heart className="w-6 h-6" />
                <span className="text-xs font-medium">Wishlist</span>
                {wishlistItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {wishlistItems}
                  </span>
                )}
              </Link>
            )}

            {/* Cart - Hide for Admin */}
            {mounted && (!isAuthenticated || !isAdmin) && (
              <Link
                href="/cart"
                className="flex flex-col items-center gap-1 text-gray-700 hover:text-blue-600 transition-colors relative"
              >
                <ShoppingCart className="w-6 h-6" />
                <span className="text-xs font-medium">Cart</span>
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {totalItems}
                  </span>
                )}
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

