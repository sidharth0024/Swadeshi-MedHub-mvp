"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Plus, Minus, Trash2, ShoppingCart, ArrowLeft, Truck, Shield, Clock } from "lucide-react"
import { useCartStore } from "@/lib/cart-store"
import Link from "next/link"

export default function CartPage() {
  const { items, updateQuantity, removeItem, getTotalItems, getTotalPrice, clearCart } = useCartStore()

  const totalItems = getTotalItems()
  const totalPrice = getTotalPrice()
  const savings = items.reduce(
    (total, item) => total + (item.product.originalPrice - item.product.price) * item.quantity,
    0,
  )

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />

        <main className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <ShoppingCart className="h-24 w-24 text-muted-foreground mx-auto" />
            <div>
              <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
              <p className="text-muted-foreground mb-6">
                Looks like you haven't added any Ayurvedic medicines to your cart yet.
              </p>
              <Link href="/products">
                <Button className="bg-primary hover:bg-primary-dark">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Link href="/products" className="inline-flex items-center text-primary hover:underline mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Continue Shopping
          </Link>
          <h1 className="text-3xl font-bold">Shopping Cart ({totalItems} items)</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <Card key={item.product.id}>
                <CardContent className="p-6">
                  <div className="flex gap-6">
                    {/* Product Image */}
                    <div className="relative w-24 h-24 flex-shrink-0">
                      <img
                        src={
                          item.product.image ||
                          `/placeholder.svg?height=96&width=96&query=${encodeURIComponent(item.product.name)}`
                        }
                        alt={item.product.name}
                        className="w-full h-full object-cover rounded-lg"
                      />
                      {item.product.discount > 0 && (
                        <Badge className="absolute -top-2 -right-2 bg-secondary text-white text-xs">
                          {item.product.discount}% OFF
                        </Badge>
                      )}
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 space-y-3">
                      <div>
                        <Link href={`/products/${item.product.id}`}>
                          <h3 className="font-semibold text-lg hover:text-primary cursor-pointer">
                            {item.product.name}
                          </h3>
                        </Link>
                        <p className="text-sm text-muted-foreground">{item.product.manufacturer}</p>
                        <p className="text-sm text-muted-foreground">{item.product.category}</p>
                      </div>

                      {/* Benefits */}
                      <div className="flex flex-wrap gap-1">
                        {item.product.benefits.slice(0, 3).map((benefit) => (
                          <Badge key={benefit} variant="outline" className="text-xs">
                            {benefit}
                          </Badge>
                        ))}
                      </div>

                      {/* Stock Status */}
                      <div className="flex items-center space-x-2">
                        {item.product.inStock ? (
                          <Badge variant="secondary" className="text-green-700 bg-green-100">
                            <Shield className="h-3 w-3 mr-1" />
                            In Stock
                          </Badge>
                        ) : (
                          <Badge variant="destructive">Out of Stock</Badge>
                        )}
                      </div>
                    </div>

                    {/* Price and Quantity */}
                    <div className="flex flex-col justify-between items-end space-y-4">
                      <div className="text-right">
                        <div className="text-xl font-bold text-primary">₹{item.product.price * item.quantity}</div>
                        {item.product.originalPrice > item.product.price && (
                          <div className="text-sm text-muted-foreground line-through">
                            ₹{item.product.originalPrice * item.quantity}
                          </div>
                        )}
                        <div className="text-xs text-green-600">
                          Save ₹{(item.product.originalPrice - item.product.price) * item.quantity}
                        </div>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-8 w-8 p-0 bg-transparent"
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="text-sm font-medium w-12 text-center">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-8 w-8 p-0 bg-transparent"
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>

                      {/* Remove Button */}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-500 hover:text-red-700"
                        onClick={() => removeItem(item.product.id)}
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Remove
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Clear Cart */}
            <div className="flex justify-end">
              <Button variant="outline" onClick={clearCart} className="text-red-500 hover:text-red-700 bg-transparent">
                <Trash2 className="h-4 w-4 mr-2" />
                Clear Cart
              </Button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            {/* Delivery Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <Truck className="h-5 w-5 mr-2" />
                  Delivery Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2 text-sm">
                  <Shield className="h-4 w-4 text-green-600" />
                  <span>Free delivery on orders above ₹500</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Clock className="h-4 w-4 text-blue-600" />
                  <span>Delivery in 2-3 business days</span>
                </div>
              </CardContent>
            </Card>

            {/* Order Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal ({totalItems} items)</span>
                    <span>₹{totalPrice + savings}</span>
                  </div>
                  {savings > 0 && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Discount</span>
                      <span>-₹{savings}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm">
                    <span>Delivery Charges</span>
                    <span className="text-green-600">Free</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total Amount</span>
                    <span className="text-primary">₹{totalPrice}</span>
                  </div>
                  {savings > 0 && (
                    <div className="text-sm text-green-600 font-medium">You save ₹{savings} on this order!</div>
                  )}
                </div>

                <Link href="/checkout">
                  <Button className="w-full bg-primary hover:bg-primary-dark">Proceed to Checkout</Button>
                </Link>

                <div className="text-xs text-muted-foreground text-center">
                  Secure checkout powered by industry-standard encryption
                </div>
              </CardContent>
            </Card>

            {/* Trust Badges */}
            <Card>
              <CardContent className="p-4">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="space-y-1">
                    <Shield className="h-6 w-6 text-green-600 mx-auto" />
                    <div className="text-xs font-medium">Secure Payment</div>
                  </div>
                  <div className="space-y-1">
                    <Truck className="h-6 w-6 text-blue-600 mx-auto" />
                    <div className="text-xs font-medium">Fast Delivery</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
