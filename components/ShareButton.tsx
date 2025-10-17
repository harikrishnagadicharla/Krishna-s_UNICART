'use client'

import { useState } from 'react'
import { Share2, Check } from 'lucide-react'

interface ShareButtonProps {
  productId: string
  productName: string
  size?: 'sm' | 'md' | 'lg'
}

export default function ShareButton({ 
  productId, 
  productName, 
  size = 'md' 
}: ShareButtonProps) {
  const [copied, setCopied] = useState(false)

  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  }

  const handleShare = async () => {
    const url = `${window.location.origin}/product/${productId}`
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: productName,
          text: `Check out this product: ${productName}`,
          url: url,
        })
      } catch (error) {
        // Fallback to clipboard
        copyToClipboard(url)
      }
    } else {
      // Fallback to clipboard
      copyToClipboard(url)
    }
  }

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  return (
    <button
      onClick={handleShare}
      className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
      title={copied ? 'Copied!' : 'Share product'}
    >
      {copied ? (
        <Check className={`${sizeClasses[size]} text-green-600`} />
      ) : (
        <Share2 className={sizeClasses[size]} />
      )}
    </button>
  )
}
