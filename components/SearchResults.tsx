'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Search, X } from 'lucide-react'
import { useSearchStore } from '@/store/searchStore'
import products from '@/data/products.json'
import categories from '@/data/categories.json'

export default function SearchResults() {
  const searchParams = useSearchParams()
  const { searchQuery, setSearchQuery, clearSearch } = useSearchStore()
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [categoryResults, setCategoryResults] = useState<any[]>([])

  useEffect(() => {
    const query = searchParams.get('search') || searchQuery
    if (query) {
      setSearchQuery(query)
      performSearch(query)
    }
  }, [searchParams, searchQuery, setSearchQuery])

  const performSearch = (query: string) => {
    const lowerQuery = query.toLowerCase()
    
    // Search products
    const productResults = products.filter(product => 
      product.name.toLowerCase().includes(lowerQuery) ||
      product.description.toLowerCase().includes(lowerQuery) ||
      product.brand.toLowerCase().includes(lowerQuery) ||
      product.category.toLowerCase().includes(lowerQuery)
    )
    
    // Search categories
    const categoryResults = categories.filter(category =>
      category.name.toLowerCase().includes(lowerQuery) ||
      category.description.toLowerCase().includes(lowerQuery)
    )
    
    setSearchResults(productResults)
    setCategoryResults(categoryResults)
  }

  const handleClearSearch = () => {
    clearSearch()
    setSearchResults([])
    setCategoryResults([])
  }

  if (!searchQuery) {
    return null
  }

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 max-w-4xl mx-auto">
      {/* Search Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Search className="w-6 h-6 text-blue-600" />
          <h2 className="text-xl font-bold text-gray-900">
            Search Results for &quot;{searchQuery}&quot;
          </h2>
        </div>
        <button
          onClick={handleClearSearch}
          className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors"
        >
          <X className="w-4 h-4" />
          Clear Search
        </button>
      </div>

      {/* Results Summary */}
      <div className="mb-6">
        <p className="text-gray-600">
          Found {searchResults.length} products and {categoryResults.length} categories
        </p>
      </div>

      {/* Category Results */}
      {categoryResults.length > 0 && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categoryResults.map((category) => (
              <Link
                key={category.id}
                href={`/products?category=${category.name}`}
                className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-blue-600 font-bold text-lg">
                      {category.icon}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{category.name}</h4>
                    <p className="text-sm text-gray-500">{category.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Product Results */}
      {searchResults.length > 0 ? (
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Products</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {searchResults.map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.id}`}
                className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-3">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900 line-clamp-2">
                    {product.name}
                  </h4>
                  <p className="text-sm text-gray-500">{product.brand}</p>
                  <p className="text-lg font-bold text-blue-600">
                    ${product.price.toFixed(2)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-12">
          <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No products found</h3>
          <p className="text-gray-500 mb-4">
            Try searching with different keywords or browse our categories
          </p>
          <Link
            href="/products"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Browse All Products
          </Link>
        </div>
      )}
    </div>
  )
}
