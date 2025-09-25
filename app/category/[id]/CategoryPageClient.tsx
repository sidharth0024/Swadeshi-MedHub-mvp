"use client"
import { getProductsByCategory } from "@/lib/product-data"
import { ProductCard } from "@/components/product-card"
import { ProductFilters } from "@/components/product-filters"

interface CategoryPageProps {
  params: {
    id: string
  }
  searchParams: {
    sort?: string
    priceRange?: string
    rating?: string
    inStock?: string
    manufacturer?: string
    certification?: string
  }
  category: {
    id: string
    name: string
    description: string
    subcategories: string[]
    icon: string
  }
}

export default function CategoryPageClient({ params, searchParams, category }: CategoryPageProps) {
  let products = getProductsByCategory(category.id)

  // Apply filters
  if (searchParams.priceRange) {
    const [min, max] = searchParams.priceRange.split("-").map(Number)
    products = products.filter((product) => product.price >= min && product.price <= max)
  }

  if (searchParams.rating) {
    const minRating = Number(searchParams.rating)
    products = products.filter((product) => product.rating >= minRating)
  }

  if (searchParams.inStock === "true") {
    products = products.filter((product) => product.inStock)
  }

  if (searchParams.manufacturer) {
    products = products.filter((product) =>
      product.manufacturer.toLowerCase().includes(searchParams.manufacturer!.toLowerCase()),
    )
  }

  if (searchParams.certification) {
    products = products.filter((product) =>
      product.certifications.some((cert) => cert.toLowerCase().includes(searchParams.certification!.toLowerCase())),
    )
  }

  // Apply sorting
  if (searchParams.sort) {
    switch (searchParams.sort) {
      case "price-low":
        products.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        products.sort((a, b) => b.price - a.price)
        break
      case "rating":
        products.sort((a, b) => b.rating - a.rating)
        break
      case "reviews":
        products.sort((a, b) => b.reviews - a.reviews)
        break
      case "discount":
        products.sort((a, b) => b.discount - a.discount)
        break
      default:
        // Default: featured (high rating + reviews)
        products.sort((a, b) => b.rating * b.reviews - a.rating * a.reviews)
    }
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
                defaultValue={searchParams.sort || "featured"}
                onChange={(e) => {
                  const url = new URL(window.location.href)
                  if (e.target.value === "featured") {
                    url.searchParams.delete("sort")
                  } else {
                    url.searchParams.set("sort", e.target.value)
                  }
                  window.location.href = url.toString()
                }}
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
