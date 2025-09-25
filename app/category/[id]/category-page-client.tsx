"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { ProductCard } from "@/components/product-card"
import { ProductFilters } from "@/components/product-filters"
import type { Category } from "@/lib/product-data"

interface CategoryPageClientProps {
  category: Category
  initialProducts: any[]
}

export default function CategoryPageClient({ category, initialProducts }: CategoryPageClientProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [products, setProducts] = useState(initialProducts)

  const handleSortChange = (sortValue: string) => {
    const url = new URL(window.location.href)
    if (sortValue === "featured") {
      url.searchParams.delete("sort")
    } else {
      url.searchParams.set("sort", sortValue)
    }
    router.push(url.pathname + url.search)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Category Header */}
      <div className="bg-surface border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center space-x-4 mb-4">
            <div className="text-4xl">{category.icon}</div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">{category.name}</h1>
              <p className="text-muted-foreground mt-1">{category.description}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {category.subcategories.map((subcategory) => (
              <span key={subcategory} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                {subcategory}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <ProductFilters />
          </div>

          {/* Products Grid */}
          <div className="lg:w-3/4">
            <div className="flex justify-between items-center mb-6">
              <p className="text-muted-foreground">
                Showing {products.length} products in {category.name}
              </p>

              <select
                className="border border-border rounded-md px-3 py-2 bg-background"
                defaultValue={searchParams.get("sort") || "featured"}
                onChange={(e) => handleSortChange(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="reviews">Most Reviews</option>
                <option value="discount">Best Discount</option>
              </select>
            </div>

            {products.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold mb-2">No products found</h3>
                <p className="text-muted-foreground">Try adjusting your filters or search criteria</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
