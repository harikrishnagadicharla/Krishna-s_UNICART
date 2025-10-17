'use client'

import { useState } from 'react'
import { X } from 'lucide-react'

interface FilterSidebarProps {
  selectedCategories: string[]
  selectedBrands: string[]
  priceRange: [number, number]
  onCategoryChange: (category: string) => void
  onBrandChange: (brand: string) => void
  onPriceChange: (range: [number, number]) => void
  onClearAll: () => void
  categories: string[]
  brands: string[]
  isMobileOpen?: boolean
  onMobileClose?: () => void
}

export default function FilterSidebar({
  selectedCategories,
  selectedBrands,
  priceRange,
  onCategoryChange,
  onBrandChange,
  onPriceChange,
  onClearAll,
  categories,
  brands,
  isMobileOpen = false,
  onMobileClose,
}: FilterSidebarProps) {
  const [minPrice, setMinPrice] = useState(priceRange[0])
  const [maxPrice, setMaxPrice] = useState(priceRange[1])

  const handlePriceApply = () => {
    onPriceChange([minPrice, maxPrice])
  }

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed lg:sticky top-0 left-0 h-screen lg:h-auto z-50 lg:z-0
          w-80 lg:w-full bg-white shadow-lg rounded-2xl p-8
          transition-transform duration-300 ease-in-out overflow-y-auto
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Filters</h2>
          <div className="flex items-center gap-3">
            <button
              onClick={onClearAll}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
            >
              Clear All
            </button>
            {isMobileOpen && (
              <button
                onClick={onMobileClose}
                className="lg:hidden text-gray-500 hover:text-gray-700 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            )}
          </div>
        </div>

        {/* Free Shipping Banner */}
        <div className="bg-blue-600 text-white p-6 rounded-xl mb-8">
          <p className="text-sm font-semibold leading-relaxed">
            🎉 Free shipping on orders over $100!
          </p>
        </div>

        {/* Categories */}
        <div className="mb-8">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Categories</h3>
          <div className="space-y-3">
            {categories.map((category) => (
              <label
                key={category}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category)}
                  onChange={() => onCategoryChange(category)}
                  className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-2 focus:ring-blue-500 cursor-pointer"
                />
                <span className="text-gray-700 group-hover:text-blue-600 transition-colors">
                  {category}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div className="mb-8">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Price Range</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-600 mb-2 block">Min</label>
                <input
                  type="number"
                  value={minPrice}
                  onChange={(e) => setMinPrice(Number(e.target.value))}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="$0"
                />
              </div>
              <div>
                <label className="text-sm text-gray-600 mb-2 block">Max</label>
                <input
                  type="number"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="$999"
                />
              </div>
            </div>
            <button
              onClick={handlePriceApply}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Apply
            </button>
          </div>
        </div>

        {/* Brands */}
        <div className="mb-8">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Brands</h3>
          <div className="space-y-3">
            {brands.map((brand) => (
              <label
                key={brand}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(brand)}
                  onChange={() => onBrandChange(brand)}
                  className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-2 focus:ring-blue-500 cursor-pointer"
                />
                <span className="text-gray-700 group-hover:text-blue-600 transition-colors">
                  {brand}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

