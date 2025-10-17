import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface WishlistItem {
  id: string
  name: string
  price: number
  image: string
  brand?: string
  rating?: number
  reviews?: number
  originalPrice?: number
  discount?: number
}

interface WishlistStore {
  items: WishlistItem[]
  addItem: (item: WishlistItem) => void
  removeItem: (id: string) => void
  clearWishlist: () => void
  isInWishlist: (id: string) => boolean
  getTotalItems: () => number
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (item) => {
        const items = get().items
        const exists = items.some((i) => i.id === item.id)
        
        if (!exists) {
          set({ items: [...items, item] })
        }
      },
      
      removeItem: (id) => {
        set({ items: get().items.filter((i) => i.id !== id) })
      },

      clearWishlist: () => {
        set({ items: [] })
      },
      
      isInWishlist: (id) => {
        return get().items.some((i) => i.id === id)
      },

      getTotalItems: () => {
        return get().items.length
      },
    }),
    {
      name: 'unicart-wishlist',
    }
  )
)

