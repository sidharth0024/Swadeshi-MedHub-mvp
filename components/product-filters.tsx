"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Star } from "lucide-react"
import type { Category } from "@/lib/product-data"

interface ProductFiltersProps {
  priceRange: number[]
  setPriceRange: (range: number[]) => void
  minRating: number
  setMinRating: (rating: number) => void
  categories: Category[]
  selectedCategory: string
  setSelectedCategory: (category: string) => void
}

export function ProductFilters({
  priceRange,
  setPriceRange,
  minRating,
  setMinRating,
  categories,
  selectedCategory,
  setSelectedCategory,
}: ProductFiltersProps) {
  const ratings = [4.5, 4.0, 3.5, 3.0]
  const certifications = ["Organic", "AYUSH Approved", "GMP Certified", "ISO Certified", "Lab Tested"]
  const manufacturers = ["Himalaya", "Dabur", "Patanjali", "Baidyanath", "Organic India", "Kottakkal"]

  return (
    <div className="space-y-6">
      {/* Price Range */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Price Range</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Slider value={priceRange} onValueChange={setPriceRange} max={1000} min={0} step={50} className="w-full" />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>₹{priceRange[0]}</span>
            <span>₹{priceRange[1]}</span>
          </div>
        </CardContent>
      </Card>

      {/* Categories */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Categories</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2">
            <label className="flex items-center space-x-2 cursor-pointer">
              <Checkbox checked={selectedCategory === "all"} onCheckedChange={() => setSelectedCategory("all")} />
              <span className="text-sm">All Categories</span>
            </label>
            {categories.map((category) => (
              <label key={category.id} className="flex items-center space-x-2 cursor-pointer">
                <Checkbox
                  checked={selectedCategory === category.id}
                  onCheckedChange={() => setSelectedCategory(category.id)}
                />
                <span className="text-sm flex-1">{category.name}</span>
                <Badge variant="outline" className="text-xs">
                  {category.count}
                </Badge>
              </label>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Rating Filter */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Minimum Rating</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {ratings.map((rating) => (
            <label key={rating} className="flex items-center space-x-2 cursor-pointer">
              <Checkbox
                checked={minRating === rating}
                onCheckedChange={() => setMinRating(minRating === rating ? 0 : rating)}
              />
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm">{rating} & above</span>
              </div>
            </label>
          ))}
        </CardContent>
      </Card>

      {/* Certifications */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Certifications</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {certifications.map((cert) => (
            <label key={cert} className="flex items-center space-x-2 cursor-pointer">
              <Checkbox />
              <span className="text-sm">{cert}</span>
            </label>
          ))}
        </CardContent>
      </Card>

      {/* Manufacturers */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Manufacturers</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {manufacturers.map((manufacturer) => (
            <label key={manufacturer} className="flex items-center space-x-2 cursor-pointer">
              <Checkbox />
              <span className="text-sm">{manufacturer}</span>
            </label>
          ))}
        </CardContent>
      </Card>

      {/* Clear Filters */}
      <Button
        variant="outline"
        className="w-full bg-transparent"
        onClick={() => {
          setPriceRange([0, 1000])
          setMinRating(0)
          setSelectedCategory("all")
        }}
      >
        Clear All Filters
      </Button>
    </div>
  )
}
