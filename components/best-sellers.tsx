import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Heart, ShoppingCart, TrendingUp } from "lucide-react"

const bestSellers = [
  {
    id: 42,
    name: "Pure Cow Ghee",
    category: "Herbal Teas & Oils",
    price: 599,
    originalPrice: 699,
    discount: 14,
    rating: 4.7,
    reviews: 1234,
    stores: 25,
    benefits: ["Digestive health", "Brain function", "Immunity boost", "Cooking medium"],
    image: "/pure-cow-ghee.jpg",
    rank: 1,
  },
  {
    id: 36,
    name: "Coconut Hair Oil",
    category: "Skincare & Beauty",
    price: 249,
    originalPrice: 299,
    discount: 17,
    rating: 4.6,
    reviews: 1456,
    stores: 28,
    benefits: ["Hair nourishment", "Dandruff control", "Hair growth", "Scalp health"],
    image: "/coconut-hair-oil.jpg",
    rank: 2,
  },
  {
    id: 19,
    name: "Giloy Tablets",
    category: "Immunity Boosters",
    price: 299,
    originalPrice: 379,
    discount: 21,
    rating: 4.5,
    reviews: 1234,
    stores: 28,
    benefits: ["Immunity boost", "Fever management", "Detoxification", "General wellness"],
    image: "/giloy-tablets.jpg",
    rank: 3,
  },
  {
    id: 35,
    name: "Turmeric Glow Face Pack",
    category: "Skincare & Beauty",
    price: 199,
    originalPrice: 249,
    discount: 20,
    rating: 4.5,
    reviews: 1123,
    stores: 24,
    benefits: ["Natural glow", "Anti-aging", "Skin brightening", "Even skin tone"],
    image: "/turmeric-glow-face-pack.jpg",
    rank: 4,
  },
]

export function BestSellers() {
  return (
    <section className="py-16 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <TrendingUp className="h-6 w-6 text-primary" />
            <h2 className="text-3xl font-bold text-balance">Best Sellers</h2>
          </div>
          <p className="text-muted-foreground text-lg">Most loved products by our customers</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((product) => (
            <Card key={product.id} className="product-card hover:shadow-lg transition-shadow relative">
              <CardContent className="p-6">
                {/* Rank Badge */}
                <div className="absolute -top-3 -left-3 bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm z-10">
                  #{product.rank}
                </div>

                {/* Product Image */}
                <div className="relative mb-4">
                  <img
                    src={
                      product.image || `/placeholder.svg?height=200&width=300&query=${encodeURIComponent(product.name)}`
                    }
                    alt={product.name}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <Badge className="absolute top-2 left-2 bg-secondary text-white">{product.discount}% OFF</Badge>
                  <Badge className="absolute top-2 right-2 bg-orange-500 text-white">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    Best Seller
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute bottom-2 right-2 h-8 w-8 p-0 bg-white/80 hover:bg-white"
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>

                {/* Product Info */}
                <div className="space-y-3">
                  <div>
                    <h3 className="font-semibold text-lg text-balance">{product.name}</h3>
                    <p className="text-sm text-muted-foreground">{product.category}</p>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium ml-1">{product.rating}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-primary">₹{product.price}</span>
                    <span className="text-sm text-muted-foreground line-through">₹{product.originalPrice}</span>
                  </div>

                  {/* Availability */}
                  <p className="text-sm text-muted-foreground">Available at {product.stores} partner stores</p>

                  {/* Benefits */}
                  <div className="flex flex-wrap gap-1">
                    {product.benefits.slice(0, 3).map((benefit) => (
                      <Badge key={benefit} variant="outline" className="text-xs">
                        {benefit}
                      </Badge>
                    ))}
                  </div>

                  {/* Add to Cart Button */}
                  <Button className="w-full bg-primary hover:bg-primary-dark">
                    <ShoppingCart className="h-4 w-4 mr-2" />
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
