'use client'

import { Star } from 'lucide-react'

interface StarRatingProps {
  rating: number
  reviews?: number
  size?: 'sm' | 'md' | 'lg'
  showReviews?: boolean
}

export default function StarRating({ 
  rating, 
  reviews, 
  size = 'md', 
  showReviews = true 
}: StarRatingProps) {
  const sizeClasses = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  }

  const stars = Array.from({ length: 5 }, (_, index) => {
    const starValue = index + 1
    const isFilled = starValue <= rating
    const isHalfFilled = starValue === Math.ceil(rating) && rating % 1 !== 0

    return (
      <Star
        key={index}
        className={`${sizeClasses[size]} ${
          isFilled || isHalfFilled
            ? 'fill-yellow-400 text-yellow-400'
            : 'text-gray-300'
        }`}
      />
    )
  })

  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center">
        {stars}
      </div>
      {showReviews && reviews && (
        <span className="text-sm text-gray-500 ml-1">
          ({reviews})
        </span>
      )}
    </div>
  )
}
