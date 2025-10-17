'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import CategoryGrid from '@/components/CategoryGrid'
import FeaturedProducts from '@/components/FeaturedProducts'
import Benefits from '@/components/Benefits'
import Newsletter from '@/components/Newsletter'
import Footer from '@/components/Footer'
import SearchResults from '@/components/SearchResults'

export default function Home() {
  const searchParams = useSearchParams()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  const hasSearch = searchParams.get('search')

  return (
    <main className="min-h-screen bg-white">
      <Header />
      {hasSearch ? (
        <div className="py-8">
          <SearchResults />
        </div>
      ) : (
        <>
          <Hero />
          <CategoryGrid />
          <FeaturedProducts />
          <Benefits />
          <Newsletter />
        </>
      )}
      <Footer />
    </main>
  )
}

