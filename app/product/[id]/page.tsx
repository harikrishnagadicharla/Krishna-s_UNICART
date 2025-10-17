'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { 
  Heart, 
  ShoppingCart, 
  ChevronRight, 
  ArrowLeft,
  Minus,
  Plus
} from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { useWishlistStore } from '@/store/wishlistStore'
import { useAuthStore } from '@/store/authStore'
import { formatPrice } from '@/lib/utils'
import StarRating from '@/components/StarRating'
import ShareButton from '@/components/ShareButton'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import products from '@/data/products.json'

export default function ProductDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const { isAuthenticated, user } = useAuthStore()
  const addToCart = useCartStore((state) => state.addItem)
  const { addItem, removeItem, isInWishlist } = useWishlistStore()
  const [quantity, setQuantity] = useState(1)
  const [isAddingToCart, setIsAddingToCart] = useState(false)
  const [isAddingToWishlist, setIsAddingToWishlist] = useState(false)

  const product = products.find(p => p.id === params.id)

  const isAdmin = user?.role === 'admin'
  const inWishlist = isInWishlist(product?.id || '')

  useEffect(() => {
    if (!product) {
      router.push('/products')
    }
  }, [product, router])

  if (!product) {
    return null
  }

  const handleAddToCart = async () => {
    if (isAdmin) return

    setIsAddingToCart(true)
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    })
    
    // Simulate loading
    setTimeout(() => {
      setIsAddingToCart(false)
    }, 500)
  }

  const handleWishlistToggle = async () => {
    if (!isAuthenticated || isAdmin) return

    setIsAddingToWishlist(true)
    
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
    
    // Simulate loading
    setTimeout(() => {
      setIsAddingToWishlist(false)
    }, 300)
  }

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1) {
      setQuantity(newQuantity)
    }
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
            <Link href="/products" className="hover:text-blue-600 transition-colors">
              Products
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium">{product.name}</span>
          </div>

          {/* Back Button */}
          <div className="mb-8">
            <button
              onClick={() => router.back()}
              className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Products</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Product Image */}
            <div className="space-y-4">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-gray-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.featured && (
                    <span className="bg-blue-600 text-white text-sm font-bold px-4 py-2 rounded-full">
                      Featured
                    </span>
                  )}
                  {product.discount && (
                    <span className="bg-red-500 text-white text-sm font-bold px-4 py-2 rounded-full">
                      -{product.discount}%
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="absolute top-4 right-4 flex flex-col gap-3">
                  {/* Wishlist Button - Only for non-admin users */}
                  {!isAdmin && (
                    <button
                      onClick={handleWishlistToggle}
                      disabled={isAddingToWishlist}
                      className={`p-3 rounded-full shadow-lg hover:scale-110 transition-transform ${
                        inWishlist ? 'bg-red-500 text-white' : 'bg-white text-gray-700'
                      } disabled:opacity-50 disabled:cursor-not-allowed`}
                      title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                    >
                      <Heart className={`w-6 h-6 ${inWishlist ? 'fill-current' : ''}`} />
                    </button>
                  )}
                  
                  {/* Share Button - Only for non-admin users */}
                  {!isAdmin && (
                    <ShareButton 
                      productId={product.id} 
                      productName={product.name}
                      size="lg"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-8">
              {/* Basic Info */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-sm font-medium text-blue-600 bg-blue-50 px-4 py-2 rounded-full">
                    {product.category}
                  </span>
                  <span className="text-sm text-gray-500 font-medium">{product.brand}</span>
                </div>

                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                  {product.name}
                </h1>

                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  {product.description}
                </p>

                {/* Rating */}
                <div className="mb-6">
                  <StarRating 
                    rating={product.rating} 
                    reviews={product.reviews}
                    size="lg"
                    showReviews={true}
                  />
                </div>
              </div>

              {/* Price */}
              <div className="space-y-4">
                <div>
                  {product.originalPrice && (
                    <div className="text-lg text-gray-400 line-through mb-2">
                      {formatPrice(product.originalPrice)}
                    </div>
                  )}
                  <div className="text-4xl font-bold text-gray-900">
                    {formatPrice(product.price)}
                  </div>
                  {product.discount && (
                    <div className="text-sm text-green-600 font-semibold mt-2">
                      You save {formatPrice(product.originalPrice! - product.price)}!
                    </div>
                  )}
                </div>
              </div>

              {/* Quantity and Add to Cart - Only for non-admin users */}
              {!isAdmin && (
                <div className="space-y-6">
                  {/* Quantity Selector */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Quantity
                    </label>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-3 bg-gray-100 rounded-full px-6 py-4">
                        <button
                          onClick={() => handleQuantityChange(quantity - 1)}
                          disabled={quantity <= 1}
                          className={`p-2 rounded-full transition-colors ${
                            quantity <= 1
                              ? 'text-gray-300 cursor-not-allowed'
                              : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
                          }`}
                        >
                          <Minus className="w-5 h-5" />
                        </button>
                        <span className="font-bold text-gray-900 text-xl w-12 text-center">
                          {quantity}
                        </span>
                        <button
                          onClick={() => handleQuantityChange(quantity + 1)}
                          className="p-2 rounded-full text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                        >
                          <Plus className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Add to Cart Button */}
                  <button
                    onClick={handleAddToCart}
                    disabled={isAddingToCart}
                    className="w-full bg-blue-600 text-white py-4 rounded-full font-semibold text-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                  >
                    <ShoppingCart className="w-6 h-6" />
                    {isAddingToCart ? 'Adding to Cart...' : 'Add to Cart'}
                  </button>
                </div>
              )}

              {/* Product Info */}
              <div className="space-y-4 pt-8 border-t border-gray-200">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Category</h3>
                    <p className="text-gray-600">{product.category}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Brand</h3>
                    <p className="text-gray-600">{product.brand}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
