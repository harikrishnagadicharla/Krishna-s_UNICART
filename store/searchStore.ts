import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface SearchStore {
  searchQuery: string
  setSearchQuery: (query: string) => void
  clearSearch: () => void
}

export const useSearchStore = create<SearchStore>()(
  persist(
    (set) => ({
      searchQuery: '',
      setSearchQuery: (query: string) => set({ searchQuery: query }),
      clearSearch: () => set({ searchQuery: '' }),
    }),
    {
      name: 'unicart-search',
    }
  )
)
