import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Heart, ShoppingCart } from "lucide-react"
import Link from "next/link"

const popularProducts = [
  {
    id: 4,
    name: "Chyawanprash Special",
    category: "Immunity Boosters",
    price: 450,
    originalPrice: 550,
    discount: 18,
    rating: 4.7,
    reviews: 2341,
    stores: 25,
    benefits: ["Immunity boost", "Energy enhancement", "Respiratory health", "Anti-aging"],
    image: "/chyawanprash-jar.jpg",
  },
  {
    id: 1,
    name: "Triphala Churna Premium",
    category: "Digestive Health",
    price: 299,
    originalPrice: 399,
    discount: 25,
    rating: 4.6,
    reviews: 1247,
    stores: 15,
    benefits: ["Improves digestion", "Natural detox", "Bowel regularity", "Weight management"],
    image: "/triphala-churna-jar.jpg",
  },
  {
    id: 5,
    name: "Ashwagandha Capsules",
    category: "Stress & Mental Health",
    price: 399,
    originalPrice: 499,
    discount: 20,
    rating: 4.6,
    reviews: 1876,
    stores: 22,
    benefits: ["Stress relief", "Better sleep", "Energy boost", "Mental clarity"],
    image: "/ashwagandha-capsules.jpg",
  },
  {
    id: 8,
    name: "Shilajit Capsules",
    category: "Men's Health",
    price: 599,
    originalPrice: 799,
    discount: 25,
    rating: 4.7,
    reviews: 1567,
    stores: 16,
    benefits: ["Energy boost", "Stamina enhancement", "Vitality", "Anti-aging"],
    image: "/shilajit-capsules.jpg",
  },
  {
    id: 10,
    name: "Tulsi Green Tea",
    category: "Herbal Teas & Oils",
    price: 299,
    originalPrice: 349,
    discount: 14,
    rating: 4.6,
    reviews: 1456,
    stores: 28,
    benefits: ["Immunity boost", "Stress relief", "Antioxidants", "Respiratory health"],
    image: "/tulsi-green-tea.jpg",
  },
  {
    id: 7,
    name: "Shatavari Tablets",
    category: "Women's Health",
    price: 349,
    originalPrice: 429,
    discount: 19,
    rating: 4.5,
    reviews: 1234,
    stores: 19,
    benefits: ["Hormonal balance", "Reproductive health", "Lactation support", "General wellness"],
    image: "/shatavari-tablets.jpg",
  },
]

export function PopularProducts() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-balance">Most Popular Products</h2>
          <p className="text-muted-foreground text-lg">Top-rated medicines trusted by thousands of customers</p>
        </div>

        <div className="overflow-x-auto">
          <div className="flex space-x-6 pb-4 min-w-max">
            {popularProducts.map((product) => (
              <Card key={product.id} className="product-card w-80 flex-shrink-0 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  {/* Product Image */}
                  <div className="relative mb-4">
                    <img
                      src={
                        product.image ||
                        `/placeholder.svg?height=200&width=300&query=${encodeURIComponent(product.name)}`
                      }
                      alt={product.name}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <Badge className="absolute top-2 left-2 bg-secondary text-white">{product.discount}% OFF</Badge>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute top-2 right-2 h-8 w-8 p-0 bg-white/80 hover:bg-white"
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

        <div className="text-center mt-8">
          <Link href="/products">
            <Button variant="outline" size="lg">
              View All Products
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
