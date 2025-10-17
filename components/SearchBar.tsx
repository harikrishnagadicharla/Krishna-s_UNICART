'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search } from 'lucide-react'
import { useSearchStore } from '@/store/searchStore'

export default function SearchBar() {
  const router = useRouter()
  const { searchQuery, setSearchQuery } = useSearchStore()
  const [localQuery, setLocalQuery] = useState(searchQuery)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (localQuery.trim()) {
      setSearchQuery(localQuery.trim())
      router.push(`/products?search=${encodeURIComponent(localQuery.trim())}`)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalQuery(e.target.value)
  }

  return (
    <form onSubmit={handleSearch} className="relative w-full max-w-md mx-auto">
      <input
        type="text"
        value={localQuery}
        onChange={handleInputChange}
        placeholder="Search for products, brands and more..."
        className="w-full px-6 py-3 pl-12 border-2 border-gray-200 rounded-full focus:outline-none focus:border-blue-500 transition-colors"
      />
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
    </form>
  )
}
