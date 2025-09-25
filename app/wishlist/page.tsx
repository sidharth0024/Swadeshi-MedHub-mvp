"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, ShoppingCart, Trash2, Star, MapPin } from "lucide-react"
import { useWishlistStore } from "@/lib/wishlist-store"
import { useCartStore } from "@/lib/cart-store"
import Link from "next/link"

export default function WishlistPage() {
  const { items, removeItem, clearWishlist } = useWishlistStore()
  const { addItem: addToCart } = useCartStore()

  const handleAddToCart = (product: any) => {
    addToCart(product)
  }

  const handleRemoveFromWishlist = (productId: string) => {
    removeItem(productId)
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-16">
          <Heart className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h2 className="text-2xl font-semibold mb-2">Your wishlist is empty</h2>
          <p className="text-muted-foreground mb-6">
            Start adding products to your wishlist to keep track of items you love
          </p>
          <Link href="/products">
            <Button className="bg-primary hover:bg-primary-dark">Browse Products</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-balance">My Wishlist</h1>
          <p className="text-muted-foreground mt-2">
            {items.length} {items.length === 1 ? "item" : "items"} saved for later
          </p>
        </div>
        {items.length > 0 && (
          <Button
            variant="outline"
            onClick={clearWishlist}
            className="text-destructive hover:text-destructive bg-transparent"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Clear All
          </Button>
        )}
      </div>

      <div className="grid gap-6">
        {items.map((product) => (
          <Card key={product.id} className="overflow-hidden">
            <CardContent className="p-6">
              <div className="flex gap-6">
                {/* Product Image */}
                <div className="relative w-32 h-32 flex-shrink-0">
                  <img
                    src={
                      product.image || `/placeholder.svg?height=128&width=128&query=${encodeURIComponent(product.name)}`
                    }
                    alt={product.name}
                    className="w-full h-full object-cover rounded-lg"
                  />
                  {product.discount > 0 && (
                    <Badge className="absolute top-2 left-2 bg-secondary text-white text-xs">
                      {product.discount}% OFF
                    </Badge>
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
                      onClick={() => handleAddToCart(product)}
                      disabled={!product.inStock}
                    >
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      {product.inStock ? "Add to Cart" : "Out of Stock"}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full text-destructive hover:text-destructive bg-transparent"
                      onClick={() => handleRemoveFromWishlist(product.id)}
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Remove
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
