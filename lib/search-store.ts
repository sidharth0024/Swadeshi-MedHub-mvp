import { create } from "zustand"
import { persist } from "zustand/middleware"
import { products } from "./product-data"

interface SearchState {
  recentSearches: string[]
  popularSearches: string[]
  searchSuggestions: string[]
  addRecentSearch: (query: string) => void
  clearRecentSearches: () => void
  getSearchSuggestions: (query: string) => string[]
}

export const useSearchStore = create<SearchState>()(
  persist(
    (set, get) => ({
      recentSearches: [],
      popularSearches: [
        "Ashwagandha",
        "Triphala",
        "Digestive health",
        "Immunity booster",
        "Joint pain relief",
        "Stress relief",
        "Skin care",
        "Hair growth",
      ],
      searchSuggestions: [],

      addRecentSearch: (query: string) => {
        if (!query.trim()) return

        set((state) => ({
          recentSearches: [query, ...state.recentSearches.filter((search) => search !== query)].slice(0, 10), // Keep only last 10 searches
        }))
      },

      clearRecentSearches: () => {
        set({ recentSearches: [] })
      },

      getSearchSuggestions: (query: string) => {
        if (!query.trim()) return []

        const lowerQuery = query.toLowerCase()
        const suggestions = new Set<string>()

        // Product names
        products.forEach((product) => {
          if (product.name.toLowerCase().includes(lowerQuery)) {
            suggestions.add(product.name)
          }

          // Benefits
          product.benefits.forEach((benefit) => {
            if (benefit.toLowerCase().includes(lowerQuery)) {
              suggestions.add(benefit)
            }
          })

          // Tags
          product.tags.forEach((tag) => {
            if (tag.toLowerCase().includes(lowerQuery)) {
              suggestions.add(tag)
            }
          })
        })

        return Array.from(suggestions).slice(0, 8)
      },
    }),
    {
      name: "search-storage",
      partialize: (state) => ({ recentSearches: state.recentSearches }),
    },
  ),
)
