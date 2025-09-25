import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Heart, ShoppingCart, Sparkles } from "lucide-react"

const newProducts = [
  {
    id: 22,
    name: "Kadha Mix Immunity Tonic",
    category: "Immunity Boosters",
    price: 189,
    originalPrice: 229,
    discount: 17,
    rating: 4.5,
    reviews: 634,
    stores: 26,
    benefits: ["Traditional kadha", "Immunity support", "Seasonal protection", "Natural ingredients"],
    image: "/kadha-mix-immunity-tonic.jpg",
    isNew: true,
  },
  {
    id: 31,
    name: "Pregnancy Care Oil",
    category: "Women's Health",
    price: 449,
    originalPrice: 549,
    discount: 18,
    rating: 4.7,
    reviews: 445,
    stores: 15,
    benefits: ["Stretch mark prevention", "Skin nourishment", "Pregnancy care", "Natural moisturizer"],
    image: "/pregnancy-care-oil.jpg",
    isNew: true,
  },
  {
    id: 40,
    name: "Eucalyptus Essential Oil",
    category: "Herbal Teas & Oils",
    price: 399,
    originalPrice: 499,
    discount: 20,
    rating: 4.4,
    reviews: 567,
    stores: 18,
    benefits: ["Aromatherapy", "Respiratory support", "Mental clarity", "Natural decongestant"],
    image: "/eucalyptus-essential-oil.jpg",
    isNew: true,
  },
  {
    id: 28,
    name: "Pain Relief Balm",
    category: "Joint Care",
    price: 149,
    originalPrice: 179,
    discount: 17,
    rating: 4.4,
    reviews: 567,
    stores: 22,
    benefits: ["Quick pain relief", "Muscle soreness", "Joint stiffness", "Topical application"],
    image: "/pain-relief-balm.jpg",
    isNew: true,
  },
  {
    id: 38,
    name: "Herbal Soap Combo",
    category: "Skincare & Beauty",
    price: 199,
    originalPrice: 249,
    discount: 20,
    rating: 4.3,
    reviews: 634,
    stores: 22,
    benefits: ["Natural cleansing", "Skin nourishment", "Chemical free", "All skin types"],
    image: "/herbal-soap-combo.jpg",
    isNew: true,
  },
]

export function NewArrivals() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="h-6 w-6 text-primary" />
            <h2 className="text-3xl font-bold text-balance">New Arrivals</h2>
            <Sparkles className="h-6 w-6 text-primary" />
          </div>
          <p className="text-muted-foreground text-lg">Latest additions to our Ayurvedic medicine collection</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {newProducts.map((product) => (
            <Card key={product.id} className="product-card hover:shadow-lg transition-shadow">
              <CardContent className="p-4">
                {/* Product Image */}
                <div className="relative mb-4">
                  <img
                    src={
                      product.image || `/placeholder.svg?height=200&width=250&query=${encodeURIComponent(product.name)}`
                    }
                    alt={product.name}
                    className="w-full h-40 object-cover rounded-lg"
                  />
                  <Badge className="absolute top-2 left-2 bg-green-500 text-white">
                    <Sparkles className="h-3 w-3 mr-1" />
                    NEW
                  </Badge>
                  <Badge className="absolute top-2 right-2 bg-secondary text-white">{product.discount}% OFF</Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute bottom-2 right-2 h-8 w-8 p-0 bg-white/80 hover:bg-white"
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>

                {/* Product Info */}
                <div className="space-y-2">
                  <div>
                    <h3 className="font-semibold text-sm text-balance line-clamp-2">{product.name}</h3>
                    <p className="text-xs text-muted-foreground">{product.category}</p>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center space-x-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs font-medium">{product.rating}</span>
                    <span className="text-xs text-muted-foreground">({product.reviews})</span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-primary">₹{product.price}</span>
                    <span className="text-xs text-muted-foreground line-through">₹{product.originalPrice}</span>
                  </div>

                  {/* Benefits */}
                  <div className="flex flex-wrap gap-1">
                    {product.benefits.slice(0, 2).map((benefit) => (
                      <Badge key={benefit} variant="outline" className="text-xs">
                        {benefit}
                      </Badge>
                    ))}
                  </div>

                  {/* Add to Cart Button */}
                  <Button size="sm" className="w-full bg-primary hover:bg-primary-dark">
                    <ShoppingCart className="h-3 w-3 mr-1" />
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
