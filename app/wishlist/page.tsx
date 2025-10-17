'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { Trash2, ShoppingCart, Heart, ChevronRight } from 'lucide-react'
import { useWishlistStore } from '@/store/wishlistStore'
import { useCartStore } from '@/store/cartStore'
import { useAuthStore } from '@/store/authStore'
import { formatPrice } from '@/lib/utils'
import StarRating from '@/components/StarRating'
import ShareButton from '@/components/ShareButton'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function WishlistPage() {
  const router = useRouter()
  const { isAuthenticated } = useAuthStore()
  const { items, removeItem, clearWishlist, getTotalItems } = useWishlistStore()
  const addToCart = useCartStore((state) => state.addItem)
  const [isAddingToCart, setIsAddingToCart] = useState<string | null>(null)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth/login')
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated) {
    return null
  }

  const handleAddToCart = async (item: any) => {
    setIsAddingToCart(item.id)
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
    })
    
    // Simulate loading
    setTimeout(() => {
      setIsAddingToCart(null)
    }, 500)
  }

  const handleRemoveItem = (id: string) => {
    removeItem(id)
  }

  const handleClearAll = () => {
    if (confirm('Are you sure you want to clear your wishlist?')) {
      clearWishlist()
    }
  }

  if (items.length === 0) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-gray-50 py-20">
          <div className="container mx-auto px-8">
            {/* Breadcrumbs */}
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-8">
              <Link href="/" className="hover:text-blue-600 transition-colors">
                Home
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-gray-900 font-medium">Wishlist</span>
            </div>

            <div className="max-w-2xl mx-auto text-center">
              <Heart className="w-24 h-24 text-gray-300 mx-auto mb-8" />
              <h1 className="text-4xl font-bold text-gray-900 mb-4">Your Wishlist is Empty</h1>
              <p className="text-lg text-gray-600 mb-8">
                Save items you love and come back to them later
              </p>
              <Link
                href="/products"
                className="inline-block bg-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
              >
                Start Shopping
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-8">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-8">
            <Link href="/" className="hover:text-blue-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium">Wishlist</span>
          </div>

          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Your Wishlist</h1>
              <p className="text-gray-600">
                {getTotalItems()} {getTotalItems() === 1 ? 'item' : 'items'} saved
              </p>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={handleClearAll}
                className="px-6 py-3 bg-red-50 text-red-600 rounded-full font-semibold hover:bg-red-100 transition-colors"
              >
                Clear All
              </button>
              <Link
                href="/products"
                className="px-6 py-3 bg-blue-50 text-blue-600 rounded-full font-semibold hover:bg-blue-100 transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>

          {/* Wishlist Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                {/* Product Image */}
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-gray-100 mb-4">
                  <Link href={`/product/${item.id}`}>
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </Link>
                  
                  {/* Action Buttons */}
                  <div className="absolute top-3 right-3 flex flex-col gap-2">
                    <button
                      onClick={() => handleRemoveItem(item.id)}
                      className="p-2 bg-white text-red-600 rounded-full shadow-md hover:bg-red-50 transition-colors"
                      title="Remove from wishlist"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <ShareButton 
                      productId={item.id} 
                      productName={item.name}
                      size="sm"
                    />
                  </div>
                </div>

                {/* Product Details */}
                <div className="space-y-3">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-2">
                      {item.name}
                    </h3>
                    {item.brand && (
                      <p className="text-sm text-gray-500">{item.brand}</p>
                    )}
                  </div>

                  {/* Rating */}
                  {item.rating && (
                    <StarRating 
                      rating={item.rating} 
                      reviews={item.reviews}
                      size="sm"
                      showReviews={false}
                    />
                  )}

                  {/* Price */}
                  <div>
                    {item.originalPrice && (
                      <div className="text-sm text-gray-400 line-through">
                        {formatPrice(item.originalPrice)}
                      </div>
                    )}
                    <div className="text-xl font-bold text-gray-900">
                      {formatPrice(item.price)}
                    </div>
                  </div>

                  {/* Add to Cart Button */}
                  <button
                    onClick={() => handleAddToCart(item)}
                    disabled={isAddingToCart === item.id}
                    className="w-full bg-blue-600 text-white py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    {isAddingToCart === item.id ? 'Adding...' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

