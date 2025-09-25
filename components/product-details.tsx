"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Star, Heart, ShoppingCart, MapPin, Shield, AlertTriangle, Info } from "lucide-react"
import type { Product } from "@/lib/product-data"

interface ProductDetailsProps {
  product: Product
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)

  return (
    <div className="space-y-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-muted-foreground">
        <span>Home</span> / <span>Products</span> / <span>{product.category}</span> /
        <span className="text-foreground"> {product.name}</span>
      </nav>

      {/* Product Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="relative">
            <img
              src={product.image || `/placeholder.svg?height=400&width=400&query=${encodeURIComponent(product.name)}`}
              alt={product.name}
              className="w-full h-96 object-cover rounded-lg"
            />
            {product.discount > 0 && (
              <Badge className="absolute top-4 left-4 bg-secondary text-white">{product.discount}% OFF</Badge>
            )}
            {!product.inStock && (
              <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center">
                <Badge variant="destructive" className="text-lg px-4 py-2">
                  Out of Stock
                </Badge>
              </div>
            )}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2 text-balance">{product.name}</h1>
            <p className="text-muted-foreground mb-2">
              {product.category} • {product.manufacturer}
            </p>

            {/* Rating */}
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center space-x-1">
                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                <span className="font-medium">{product.rating}</span>
                <span className="text-muted-foreground">({product.reviews} reviews)</span>
              </div>
              <div className="flex items-center space-x-1 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>Available at {product.stores} stores</span>
              </div>
            </div>
          </div>

          {/* Price */}
          <div className="space-y-2">
            <div className="flex items-center space-x-4">
              <span className="text-3xl font-bold text-primary">₹{product.price}</span>
              {product.originalPrice > product.price && (
                <span className="text-xl text-muted-foreground line-through">₹{product.originalPrice}</span>
              )}
            </div>
            <p className="text-green-600 font-medium">You save ₹{product.originalPrice - product.price}</p>
          </div>

          {/* Benefits */}
          <div>
            <h3 className="font-semibold mb-2">Key Benefits</h3>
            <div className="flex flex-wrap gap-2">
              {product.benefits.map((benefit) => (
                <Badge key={benefit} variant="outline" className="text-sm">
                  {benefit}
                </Badge>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="font-semibold mb-2">Certifications</h3>
            <div className="flex flex-wrap gap-2">
              {product.certifications.map((cert) => (
                <Badge key={cert} variant="secondary" className="text-sm">
                  <Shield className="h-3 w-3 mr-1" />
                  {cert}
                </Badge>
              ))}
            </div>
          </div>

          {/* Quantity and Add to Cart */}
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <label className="font-medium">Quantity:</label>
              <div className="flex items-center border rounded-lg">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  -
                </Button>
                <span className="px-4 py-2 min-w-[3rem] text-center">{quantity}</span>
                <Button variant="ghost" size="sm" onClick={() => setQuantity(quantity + 1)}>
                  +
                </Button>
              </div>
            </div>

            <div className="flex space-x-4">
              <Button className="flex-1 bg-primary hover:bg-primary-dark" disabled={!product.inStock}>
                <ShoppingCart className="h-4 w-4 mr-2" />
                {product.inStock ? "Add to Cart" : "Out of Stock"}
              </Button>
              <Button variant="outline" size="lg">
                <Heart className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Stock Status */}
          <div className="flex items-center space-x-2">
            {product.inStock ? (
              <>
                <Shield className="h-4 w-4 text-green-600" />
                <span className="text-green-600 font-medium">In Stock</span>
              </>
            ) : (
              <>
                <AlertTriangle className="h-4 w-4 text-red-600" />
                <span className="text-red-600 font-medium">Out of Stock</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Detailed Information Tabs */}
      <Tabs defaultValue="description" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="description">Description</TabsTrigger>
          <TabsTrigger value="ingredients">Ingredients</TabsTrigger>
          <TabsTrigger value="dosage">Dosage</TabsTrigger>
          <TabsTrigger value="ayurvedic">Ayurvedic Properties</TabsTrigger>
          <TabsTrigger value="safety">Safety Info</TabsTrigger>
        </TabsList>

        <TabsContent value="description" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Product Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">{product.description}</p>
              <div className="mt-4">
                <h4 className="font-semibold mb-2">Product Details</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Manufacturer:</span> {product.manufacturer}
                  </div>
                  <div>
                    <span className="font-medium">Batch Number:</span> {product.batchNumber}
                  </div>
                  <div>
                    <span className="font-medium">Expiry Date:</span> {product.expiryDate}
                  </div>
                  <div>
                    <span className="font-medium">Category:</span> {product.category}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ingredients" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Ingredients</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {product.ingredients.map((ingredient, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="text-primary">•</span>
                    <span>{ingredient}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="dosage" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Dosage & Usage</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Recommended Dosage</h4>
                  <p className="text-muted-foreground">{product.dosage}</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <Info className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <h5 className="font-medium text-blue-900">Important Note</h5>
                      <p className="text-blue-800 text-sm">
                        Consult with an Ayurvedic practitioner or healthcare provider before starting any new supplement
                        regimen.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ayurvedic" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Ayurvedic Properties</CardTitle>
            </CardHeader>
            <CardContent>
              {product.ayurvedicProperties ? (
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Rasa (Taste)</h4>
                    <div className="flex flex-wrap gap-2">
                      {product.ayurvedicProperties.rasa.map((taste) => (
                        <Badge key={taste} variant="outline">
                          {taste}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Virya (Potency)</h4>
                    <Badge variant="outline">{product.ayurvedicProperties.virya}</Badge>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Vipaka (Post-digestive Effect)</h4>
                    <Badge variant="outline">{product.ayurvedicProperties.vipaka}</Badge>
                  </div>
                  {product.ayurvedicProperties.prabhava && (
                    <div>
                      <h4 className="font-semibold mb-2">Prabhava (Special Effect)</h4>
                      <Badge variant="outline">{product.ayurvedicProperties.prabhava}</Badge>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-muted-foreground">
                  Ayurvedic properties information not available for this product.
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="safety" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Safety Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {product.sideEffects && product.sideEffects.length > 0 && (
                <div>
                  <h4 className="font-semibold mb-2 text-orange-600">Possible Side Effects</h4>
                  <ul className="space-y-1">
                    {product.sideEffects.map((effect, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm">
                        <AlertTriangle className="h-4 w-4 text-orange-500 mt-0.5" />
                        <span>{effect}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {product.contraindications && product.contraindications.length > 0 && (
                <div>
                  <h4 className="font-semibold mb-2 text-red-600">Contraindications</h4>
                  <ul className="space-y-1">
                    {product.contraindications.map((contraindication, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm">
                        <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5" />
                        <span>{contraindication}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="bg-red-50 p-4 rounded-lg">
                <div className="flex items-start space-x-2">
                  <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />
                  <div>
                    <h5 className="font-medium text-red-900">General Precautions</h5>
                    <ul className="text-red-800 text-sm mt-2 space-y-1">
                      <li>• Keep out of reach of children</li>
                      <li>• Store in a cool, dry place away from direct sunlight</li>
                      <li>• Do not exceed recommended dosage</li>
                      <li>• Discontinue use if adverse reactions occur</li>
                      <li>• Consult healthcare provider if pregnant or nursing</li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
