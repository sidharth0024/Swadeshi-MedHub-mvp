"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Heart, ShoppingCart, MapPin, Shield } from "lucide-react"
import type { Product } from "@/lib/product-data"
import { useCartStore } from "@/lib/cart-store"
import { useWishlistStore } from "@/lib/wishlist-store"
import Link from "next/link"

interface ProductCardProps {
  product: Product
  viewMode?: "grid" | "list"
}

export function ProductCard({ product, viewMode = "grid" }: ProductCardProps) {
  const { addItem, getItemCount } = useCartStore()
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlistStore()
  const itemCount = getItemCount(product.id)
  const inWishlist = isInWishlist(product.id)

  const handleAddToCart = () => {
    addItem(product)
  }

  const handleWishlistToggle = () => {
    if (inWishlist) {
      removeFromWishlist(product.id)
    } else {
      addToWishlist(product)
    }
  }

  if (viewMode === "list") {
    return (
      <Card className="product-card">
        <CardContent className="p-6">
          <div className="flex gap-6">
            {/* Product Image */}
            <div className="relative w-32 h-32 flex-shrink-0">
              <img
                src={product.image || `/placeholder.svg?height=128&width=128&query=${encodeURIComponent(product.name)}`}
                alt={product.name}
                className="w-full h-full object-cover rounded-lg"
              />
              {product.discount > 0 && (
                <Badge className="absolute top-2 left-2 bg-secondary text-white text-xs">{product.discount}% OFF</Badge>
              )}
            </div>

            {/* Product Info */}
            <div className="flex-1 space-y-3">
              <div>
                <Link href={`/products/${product.id}`}>
                  <h3 className="font-semibold text-lg hover:text-primary cursor-pointer text-balance">
                    {product.name}
                  </h3>
                </Link>
                <p className="text-sm text-muted-foreground">{product.category}</p>
                <p className="text-sm text-muted-foreground">{product.manufacturer}</p>
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-2">
                <div className="flex items-center">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium ml-1">{product.rating}</span>
                </div>
                <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
              </div>

              {/* Benefits */}
              <div className="flex flex-wrap gap-1">
                {product.benefits.slice(0, 4).map((benefit) => (
                  <Badge key={benefit} variant="outline" className="text-xs">
                    {benefit}
                  </Badge>
                ))}
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
            </div>

            {/* Price and Actions */}
            <div className="flex flex-col justify-between items-end w-48">
              <div className="text-right">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-2xl font-bold text-primary">₹{product.price}</span>
                  {product.originalPrice > product.price && (
                    <span className="text-sm text-muted-foreground line-through">₹{product.originalPrice}</span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  <MapPin className="h-3 w-3 inline mr-1" />
                  {product.stores} stores
                </p>
              </div>

              <div className="space-y-2 w-full">
                <Button
                  className="w-full bg-primary hover:bg-primary-dark"
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  {itemCount > 0 ? `In Cart (${itemCount})` : "Add to Cart"}
                </Button>
                <Button variant="outline" size="sm" className="w-full bg-transparent" onClick={handleWishlistToggle}>
                  <Heart className={`h-4 w-4 mr-2 ${inWishlist ? "fill-red-500 text-red-500" : ""}`} />
                  {inWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="product-card">
      <CardContent className="p-6">
        {/* Product Image */}
        <div className="relative mb-4">
          <img
            src={product.image || `/placeholder.svg?height=200&width=200&query=${encodeURIComponent(product.name)}`}
            alt={product.name}
            className="w-full h-48 object-cover rounded-lg"
          />
          {product.discount > 0 && (
            <Badge className="absolute top-2 left-2 bg-secondary text-white">{product.discount}% OFF</Badge>
          )}
          <Button
            variant="ghost"
            size="sm"
            className="absolute top-2 right-2 h-8 w-8 p-0 bg-white/80 hover:bg-white"
            onClick={handleWishlistToggle}
          >
            <Heart className={`h-4 w-4 ${inWishlist ? "fill-red-500 text-red-500" : ""}`} />
          </Button>
          {!product.inStock && (
            <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center">
              <Badge variant="destructive">Out of Stock</Badge>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-3">
          <div>
            <Link href={`/products/${product.id}`}>
              <h3 className="font-semibold text-lg hover:text-primary cursor-pointer text-balance">{product.name}</h3>
            </Link>
            <p className="text-sm text-muted-foreground">{product.category}</p>
            <p className="text-xs text-muted-foreground">{product.manufacturer}</p>
          </div>

          {/* Rating */}
          <div className="flex items-center space-x-2">
            <div className="flex items-center">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium ml-1">{product.rating}</span>
            </div>
            <span className="text-sm text-muted-foreground">({product.reviews})</span>
          </div>

          {/* Price */}
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-primary">₹{product.price}</span>
            {product.originalPrice > product.price && (
              <span className="text-sm text-muted-foreground line-through">₹{product.originalPrice}</span>
            )}
          </div>

          {/* Availability */}
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>
              <MapPin className="h-3 w-3 inline mr-1" />
              {product.stores} stores
            </span>
            {product.inStock ? (
              <span className="text-green-600 flex items-center">
                <Shield className="h-3 w-3 mr-1" />
                In Stock
              </span>
            ) : (
              <span className="text-red-600">Out of Stock</span>
            )}
          </div>

          {/* Benefits */}
          <div className="flex flex-wrap gap-1">
            {product.benefits.slice(0, 3).map((benefit) => (
              <Badge key={benefit} variant="outline" className="text-xs">
                {benefit}
              </Badge>
            ))}
          </div>

          {/* Certifications */}
          <div className="flex flex-wrap gap-1">
            {product.certifications.slice(0, 2).map((cert) => (
              <Badge key={cert} variant="secondary" className="text-xs">
                {cert}
              </Badge>
            ))}
          </div>

          {/* Add to Cart Button */}
          <Button
            className="w-full bg-primary hover:bg-primary-dark"
            onClick={handleAddToCart}
            disabled={!product.inStock}
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            {!product.inStock ? "Out of Stock" : itemCount > 0 ? `In Cart (${itemCount})` : "Add to Cart"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
