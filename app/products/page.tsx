"use client"

import { useState, useMemo, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { AdvancedFilters } from "@/components/advanced-filters"
import { SearchDropdown } from "@/components/search-dropdown"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Grid, List, SlidersHorizontal } from "lucide-react"
import { products, categories } from "@/lib/product-data"

export default function ProductsPage() {
  const searchParams = useSearchParams()
  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [priceRange, setPriceRange] = useState([0, 1000])
  const [minRating, setMinRating] = useState(0)
  const [selectedCertifications, setSelectedCertifications] = useState<string[]>([])
  const [selectedManufacturers, setSelectedManufacturers] = useState<string[]>([])
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [inStock, setInStock] = useState(false)
  const [onSale, setOnSale] = useState(false)
  const [sortBy, setSortBy] = useState("popularity")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    const searchParam = searchParams.get("search")
    if (searchParam) {
      setSearchQuery(searchParam)
    }
  }, [searchParams])

  const filteredProducts = useMemo(() => {
    let filtered = products

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query) ||
          product.benefits.some((benefit) => benefit.toLowerCase().includes(query)) ||
          product.tags.some((tag) => tag.toLowerCase().includes(query)) ||
          product.manufacturer.toLowerCase().includes(query),
      )
    }

    // Category filter
    if (selectedCategory !== "all") {
      filtered = filtered.filter(
        (product) => product.category.toLowerCase().replace(/[^a-z0-9]/g, "-") === selectedCategory,
      )
    }

    // Price range filter
    filtered = filtered.filter((product) => product.price >= priceRange[0] && product.price <= priceRange[1])

    // Rating filter
    if (minRating > 0) {
      filtered = filtered.filter((product) => product.rating >= minRating)
    }

    // Certifications filter
    if (selectedCertifications.length > 0) {
      filtered = filtered.filter((product) =>
        selectedCertifications.some((cert) => product.certifications?.includes(cert)),
      )
    }

    // Manufacturers filter
    if (selectedManufacturers.length > 0) {
      filtered = filtered.filter((product) => selectedManufacturers.includes(product.manufacturer))
    }

    // Benefits filter
    if (selectedBenefits.length > 0) {
      filtered = filtered.filter((product) => selectedBenefits.some((benefit) => product.benefits.includes(benefit)))
    }

    // Stock filter
    if (inStock) {
      filtered = filtered.filter((product) => product.inStock)
    }

    // Sale filter
    if (onSale) {
      filtered = filtered.filter((product) => product.originalPrice && product.originalPrice > product.price)
    }

    // Sorting
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating)
        break
      case "name":
        filtered.sort((a, b) => a.name.localeCompare(b.name))
        break
      case "newest":
        filtered.sort((a, b) => new Date(b.createdAt || "").getTime() - new Date(a.createdAt || "").getTime())
        break
      case "popularity":
      default:
        filtered.sort((a, b) => b.reviews - a.reviews)
        break
    }

    return filtered
  }, [
    searchQuery,
    selectedCategory,
    priceRange,
    minRating,
    selectedCertifications,
    selectedManufacturers,
    selectedBenefits,
    inStock,
    onSale,
    sortBy,
  ])

  const activeFiltersCount = useMemo(() => {
    let count = 0
    if (searchQuery) count++
    if (selectedCategory !== "all") count++
    if (minRating > 0) count++
    if (priceRange[0] > 0 || priceRange[1] < 1000) count++
    if (selectedCertifications.length > 0) count++
    if (selectedManufacturers.length > 0) count++
    if (selectedBenefits.length > 0) count++
    if (inStock) count++
    if (onSale) count++
    return count
  }, [
    searchQuery,
    selectedCategory,
    minRating,
    priceRange,
    selectedCertifications,
    selectedManufacturers,
    selectedBenefits,
    inStock,
    onSale,
  ])

  const clearAllFilters = () => {
    setSearchQuery("")
    setSelectedCategory("all")
    setMinRating(0)
    setPriceRange([0, 1000])
    setSelectedCertifications([])
    setSelectedManufacturers([])
    setSelectedBenefits([])
    setInStock(false)
    setOnSale(false)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Ayurvedic Medicines</h1>
          <p className="text-muted-foreground">
            Discover our comprehensive collection of authentic Ayurvedic medicines
          </p>
        </div>

        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <SearchDropdown
                placeholder="Search medicines, benefits, or categories..."
                onSearch={setSearchQuery}
                className="w-full"
              />
            </div>

            {/* Category Filter */}
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Sort */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popularity">Most Popular</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="name">Name: A to Z</SelectItem>
                <SelectItem value="newest">Newest First</SelectItem>
              </SelectContent>
            </Select>

            {/* View Mode Toggle */}
            <div className="flex border rounded-lg">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="rounded-r-none"
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="rounded-l-none"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>

            {/* Filter Toggle */}
            <Button variant="outline" onClick={() => setShowFilters(!showFilters)} className="md:hidden relative">
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              Filters
              {activeFiltersCount > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 text-xs">{activeFiltersCount}</Badge>
              )}
            </Button>
          </div>

          {/* Active Filters */}
          {activeFiltersCount > 0 && (
            <div className="flex flex-wrap gap-2">
              {searchQuery && (
                <Badge variant="secondary" className="cursor-pointer" onClick={() => setSearchQuery("")}>
                  Search: {searchQuery} ×
                </Badge>
              )}
              {selectedCategory !== "all" && (
                <Badge variant="secondary" className="cursor-pointer" onClick={() => setSelectedCategory("all")}>
                  Category: {categories.find((c) => c.id === selectedCategory)?.name} ×
                </Badge>
              )}
              {minRating > 0 && (
                <Badge variant="secondary" className="cursor-pointer" onClick={() => setMinRating(0)}>
                  Rating: {minRating}+ stars ×
                </Badge>
              )}
              {selectedCertifications.map((cert) => (
                <Badge
                  key={cert}
                  variant="secondary"
                  className="cursor-pointer"
                  onClick={() => setSelectedCertifications(selectedCertifications.filter((c) => c !== cert))}
                >
                  {cert} ×
                </Badge>
              ))}
              {selectedManufacturers.map((manufacturer) => (
                <Badge
                  key={manufacturer}
                  variant="secondary"
                  className="cursor-pointer"
                  onClick={() => setSelectedManufacturers(selectedManufacturers.filter((m) => m !== manufacturer))}
                >
                  {manufacturer} ×
                </Badge>
              ))}
              {selectedBenefits.map((benefit) => (
                <Badge
                  key={benefit}
                  variant="secondary"
                  className="cursor-pointer"
                  onClick={() => setSelectedBenefits(selectedBenefits.filter((b) => b !== benefit))}
                >
                  {benefit} ×
                </Badge>
              ))}
              {inStock && (
                <Badge variant="secondary" className="cursor-pointer" onClick={() => setInStock(false)}>
                  In Stock ×
                </Badge>
              )}
              {onSale && (
                <Badge variant="secondary" className="cursor-pointer" onClick={() => setOnSale(false)}>
                  On Sale ×
                </Badge>
              )}
              <Button variant="ghost" size="sm" onClick={clearAllFilters} className="h-6 px-2 text-xs">
                Clear All
              </Button>
            </div>
          )}
        </div>

        <div className="flex gap-8">
          <div className={`${showFilters ? "block" : "hidden"} md:block w-full md:w-80 flex-shrink-0`}>
            <AdvancedFilters
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              minRating={minRating}
              setMinRating={setMinRating}
              categories={categories}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              selectedCertifications={selectedCertifications}
              setSelectedCertifications={setSelectedCertifications}
              selectedManufacturers={selectedManufacturers}
              setSelectedManufacturers={setSelectedManufacturers}
              selectedBenefits={selectedBenefits}
              setSelectedBenefits={setSelectedBenefits}
              inStock={inStock}
              setInStock={setInStock}
              onSale={onSale}
              setOnSale={setOnSale}
            />
          </div>

          {/* Products Grid/List */}
          <div className="flex-1">
            <div className="mb-4 flex justify-between items-center">
              <p className="text-muted-foreground">
                Showing {filteredProducts.length} of {products.length} products
              </p>
              {activeFiltersCount > 0 && (
                <Badge variant="outline" className="hidden md:inline-flex">
                  {activeFiltersCount} filter{activeFiltersCount !== 1 ? "s" : ""} applied
                </Badge>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">No products found matching your criteria</p>
                <Button onClick={clearAllFilters}>Clear all filters</Button>
              </div>
            ) : (
              <div
                className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}
              >
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} viewMode={viewMode} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
