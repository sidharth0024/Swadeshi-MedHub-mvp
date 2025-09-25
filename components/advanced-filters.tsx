"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Star, ChevronDown, ChevronUp } from "lucide-react"
import type { Category } from "@/lib/product-data"

interface AdvancedFiltersProps {
  priceRange: number[]
  setPriceRange: (range: number[]) => void
  minRating: number
  setMinRating: (rating: number) => void
  categories: Category[]
  selectedCategory: string
  setSelectedCategory: (category: string) => void
  selectedCertifications: string[]
  setSelectedCertifications: (certs: string[]) => void
  selectedManufacturers: string[]
  setSelectedManufacturers: (manufacturers: string[]) => void
  selectedBenefits: string[]
  setSelectedBenefits: (benefits: string[]) => void
  inStock: boolean
  setInStock: (inStock: boolean) => void
  onSale: boolean
  setOnSale: (onSale: boolean) => void
}

export function AdvancedFilters({
  priceRange,
  setPriceRange,
  minRating,
  setMinRating,
  categories,
  selectedCategory,
  setSelectedCategory,
  selectedCertifications,
  setSelectedCertifications,
  selectedManufacturers,
  setSelectedManufacturers,
  selectedBenefits,
  setSelectedBenefits,
  inStock,
  setInStock,
  onSale,
  setOnSale,
}: AdvancedFiltersProps) {
  const [openSections, setOpenSections] = useState({
    price: true,
    categories: true,
    rating: true,
    certifications: false,
    manufacturers: false,
    benefits: false,
    availability: false,
  })

  const ratings = [4.5, 4.0, 3.5, 3.0]
  const certifications = ["Organic", "AYUSH Approved", "GMP Certified", "ISO Certified", "Lab Tested", "FDA Approved"]
  const manufacturers = [
    "Himalaya",
    "Dabur",
    "Patanjali",
    "Baidyanath",
    "Organic India",
    "Kottakkal",
    "Arya Vaidya Sala",
    "Zandu",
  ]
  const benefits = [
    "Digestive Health",
    "Immunity Boost",
    "Stress Relief",
    "Joint Care",
    "Heart Health",
    "Skin Care",
    "Hair Growth",
    "Weight Management",
    "Sleep Support",
    "Energy Boost",
    "Mental Clarity",
    "Respiratory Health",
    "Liver Support",
    "Kidney Health",
  ]

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }))
  }

  const handleCertificationChange = (cert: string, checked: boolean) => {
    if (checked) {
      setSelectedCertifications([...selectedCertifications, cert])
    } else {
      setSelectedCertifications(selectedCertifications.filter((c) => c !== cert))
    }
  }

  const handleManufacturerChange = (manufacturer: string, checked: boolean) => {
    if (checked) {
      setSelectedManufacturers([...selectedManufacturers, manufacturer])
    } else {
      setSelectedManufacturers(selectedManufacturers.filter((m) => m !== manufacturer))
    }
  }

  const handleBenefitChange = (benefit: string, checked: boolean) => {
    if (checked) {
      setSelectedBenefits([...selectedBenefits, benefit])
    } else {
      setSelectedBenefits(selectedBenefits.filter((b) => b !== benefit))
    }
  }

  const clearAllFilters = () => {
    setPriceRange([0, 1000])
    setMinRating(0)
    setSelectedCategory("all")
    setSelectedCertifications([])
    setSelectedManufacturers([])
    setSelectedBenefits([])
    setInStock(false)
    setOnSale(false)
  }

  return (
    <div className="space-y-4">
      {/* Price Range */}
      <Card>
        <Collapsible open={openSections.price} onOpenChange={() => toggleSection("price")}>
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Price Range</CardTitle>
                {openSections.price ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </div>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="space-y-4">
              <Slider
                value={priceRange}
                onValueChange={setPriceRange}
                max={1000}
                min={0}
                step={50}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>₹{priceRange[0]}</span>
                <span>₹{priceRange[1]}</span>
              </div>
            </CardContent>
          </CollapsibleContent>
        </Collapsible>
      </Card>

      {/* Categories */}
      <Card>
        <Collapsible open={openSections.categories} onOpenChange={() => toggleSection("categories")}>
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Categories</CardTitle>
                {openSections.categories ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </div>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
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
          </CollapsibleContent>
        </Collapsible>
      </Card>

      {/* Rating Filter */}
      <Card>
        <Collapsible open={openSections.rating} onOpenChange={() => toggleSection("rating")}>
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Minimum Rating</CardTitle>
                {openSections.rating ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </div>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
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
          </CollapsibleContent>
        </Collapsible>
      </Card>

      {/* Availability */}
      <Card>
        <Collapsible open={openSections.availability} onOpenChange={() => toggleSection("availability")}>
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Availability</CardTitle>
                {openSections.availability ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </div>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="space-y-2">
              <label className="flex items-center space-x-2 cursor-pointer">
                <Checkbox checked={inStock} onCheckedChange={setInStock} />
                <span className="text-sm">In Stock Only</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <Checkbox checked={onSale} onCheckedChange={setOnSale} />
                <span className="text-sm">On Sale</span>
              </label>
            </CardContent>
          </CollapsibleContent>
        </Collapsible>
      </Card>

      {/* Benefits */}
      <Card>
        <Collapsible open={openSections.benefits} onOpenChange={() => toggleSection("benefits")}>
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Health Benefits</CardTitle>
                {openSections.benefits ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </div>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="space-y-2 max-h-48 overflow-y-auto">
              {benefits.map((benefit) => (
                <label key={benefit} className="flex items-center space-x-2 cursor-pointer">
                  <Checkbox
                    checked={selectedBenefits.includes(benefit)}
                    onCheckedChange={(checked) => handleBenefitChange(benefit, checked as boolean)}
                  />
                  <span className="text-sm">{benefit}</span>
                </label>
              ))}
            </CardContent>
          </CollapsibleContent>
        </Collapsible>
      </Card>

      {/* Certifications */}
      <Card>
        <Collapsible open={openSections.certifications} onOpenChange={() => toggleSection("certifications")}>
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Certifications</CardTitle>
                {openSections.certifications ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </div>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="space-y-2">
              {certifications.map((cert) => (
                <label key={cert} className="flex items-center space-x-2 cursor-pointer">
                  <Checkbox
                    checked={selectedCertifications.includes(cert)}
                    onCheckedChange={(checked) => handleCertificationChange(cert, checked as boolean)}
                  />
                  <span className="text-sm">{cert}</span>
                </label>
              ))}
            </CardContent>
          </CollapsibleContent>
        </Collapsible>
      </Card>

      {/* Manufacturers */}
      <Card>
        <Collapsible open={openSections.manufacturers} onOpenChange={() => toggleSection("manufacturers")}>
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Manufacturers</CardTitle>
                {openSections.manufacturers ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </div>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="space-y-2">
              {manufacturers.map((manufacturer) => (
                <label key={manufacturer} className="flex items-center space-x-2 cursor-pointer">
                  <Checkbox
                    checked={selectedManufacturers.includes(manufacturer)}
                    onCheckedChange={(checked) => handleManufacturerChange(manufacturer, checked as boolean)}
                  />
                  <span className="text-sm">{manufacturer}</span>
                </label>
              ))}
            </CardContent>
          </CollapsibleContent>
        </Collapsible>
      </Card>

      {/* Clear Filters */}
      <Button variant="outline" className="w-full bg-transparent" onClick={clearAllFilters}>
        Clear All Filters
      </Button>
    </div>
  )
}
