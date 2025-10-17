'use client'

import { Grid, List } from 'lucide-react'
import ProductCard from './ProductCard'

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

interface ProductsGridProps {
  products: Product[]
  viewMode: 'grid' | 'list'
  onViewModeChange: (mode: 'grid' | 'list') => void
}

export default function ProductsGrid({
  products,
  viewMode,
  onViewModeChange,
}: ProductsGridProps) {
  return (
    <div>
      {/* View Toggle */}
      <div className="flex items-center gap-2 mb-8">
        <button
          onClick={() => onViewModeChange('grid')}
          className={`p-3 rounded-lg transition-colors ${
            viewMode === 'grid'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          <Grid className="w-5 h-5" />
        </button>
        <button
          onClick={() => onViewModeChange('list')}
          className={`p-3 rounded-lg transition-colors ${
            viewMode === 'list'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          <List className="w-5 h-5" />
        </button>
      </div>

      {/* Products Grid */}
      {products.length > 0 ? (
        <div
          className={`
            ${
              viewMode === 'grid'
                ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'
                : 'flex flex-col gap-6'
            }
          `}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-xl text-gray-500">No products found</p>
          <p className="text-gray-400 mt-2">Try adjusting your filters</p>
        </div>
      )}
    </div>
  )
}

