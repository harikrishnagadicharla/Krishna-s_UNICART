'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart, Heart } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { useWishlistStore } from '@/store/wishlistStore'
import { useAuthStore } from '@/store/authStore'
import { formatPrice } from '@/lib/utils'
import StarRating from './StarRating'
import ShareButton from './ShareButton'

interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  discount?: number
  category: string
  brand: string
  image: string
  rating: number
  reviews: number
  inStock: boolean
  featured?: boolean
}

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const addToCart = useCartStore((state) => state.addItem)
  const { addItem, removeItem, isInWishlist } = useWishlistStore()
  const { isAuthenticated, user } = useAuthStore()
  const inWishlist = isInWishlist(product.id)
  const isAdmin = user?.role === 'admin'

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    })
  }

  const handleWishlistToggle = () => {
    if (!isAuthenticated || isAdmin) return

    if (inWishlist) {
      removeItem(product.id)
    } else {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        brand: product.brand,
        rating: product.rating,
        reviews: product.reviews,
        originalPrice: product.originalPrice,
        discount: product.discount,
      })
    }
  }

  return (
    <div className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
        <Link href={`/product/${product.id}`}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </Link>
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.featured && (
            <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">
              Featured
            </span>
          )}
          {product.discount && (
            <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
              -{product.discount}%
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          {/* Wishlist Button - Only for non-admin users */}
          {!isAdmin && (
            <button
              onClick={handleWishlistToggle}
              className={`p-2 rounded-full ${
                inWishlist ? 'bg-red-500 text-white' : 'bg-white text-gray-700'
              } shadow-md hover:scale-110 transition-transform`}
              title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <Heart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
            </button>
          )}
          
          {/* Share Button - Only for non-admin users */}
          {!isAdmin && (
            <ShareButton 
              productId={product.id} 
              productName={product.name}
              size="md"
            />
          )}
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
            {product.category}
          </span>
          <span className="text-sm text-gray-500 font-medium">{product.brand}</span>
        </div>

        <Link href={`/product/${product.id}`}>
          <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-blue-600 transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>

        <p className="text-gray-600 mb-4 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        {/* Star Rating */}
        <div className="mb-4">
          <StarRating 
            rating={product.rating} 
            reviews={product.reviews}
            size="md"
            showReviews={true}
          />
        </div>

        <div className="flex items-center justify-between gap-4">
          <div>
            {product.originalPrice && (
              <div className="text-sm text-gray-400 line-through">
                {formatPrice(product.originalPrice)}
              </div>
            )}
            <div className="text-2xl font-bold text-gray-900">
              {formatPrice(product.price)}
            </div>
          </div>
          {/* Add to Cart Button - Only for non-admin users */}
          {!isAdmin && (
            <button
              onClick={handleAddToCart}
              className="bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-md hover:shadow-lg whitespace-nowrap"
            >
              <ShoppingCart className="w-5 h-5" />
              Add
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

