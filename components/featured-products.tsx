import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Heart, ShoppingCart } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Ashwagandha Churna Premium",
    category: "Powders & Churnas",
    price: 299,
    originalPrice: 399,
    discount: 25,
    rating: 4.5,
    reviews: 342,
    stores: 8,
    benefits: ["Stress relief", "Sleep quality", "Immunity", "Energy"],
    image: "/ashwagandha-powder-jar.jpg",
  },
  {
    id: 2,
    name: "Triphala Tablets",
    category: "Pills & Tablets",
    price: 199,
    originalPrice: 249,
    discount: 20,
    rating: 4.3,
    reviews: 256,
    stores: 12,
    benefits: ["Digestion", "Detox", "Weight management", "Immunity"],
    image: "/triphala-tablets-bottle.jpg",
  },
  {
    id: 3,
    name: "Brahmi Syrup",
    category: "Syrups & Liquids",
    price: 179,
    originalPrice: 219,
    discount: 18,
    rating: 4.4,
    reviews: 189,
    stores: 6,
    benefits: ["Memory", "Mental clarity", "Concentration", "Calm"],
    image: "/brahmi-syrup-bottle.jpg",
  },
  {
    id: 4,
    name: "Neem Face Pack Powder",
    category: "Skincare & Beauty",
    price: 149,
    originalPrice: 179,
    discount: 17,
    rating: 4.2,
    reviews: 127,
    stores: 9,
    benefits: ["Acne treatment", "Skin purification", "Oil control"],
    image: "/neem-face-pack-powder.jpg",
  },
  {
    id: 5,
    name: "Tulsi Green Tea",
    category: "Herbal Teas",
    price: 249,
    originalPrice: 299,
    discount: 17,
    rating: 4.6,
    reviews: 298,
    stores: 15,
    benefits: ["Immunity", "Respiratory health", "Antioxidants", "Stress relief"],
    image: "/tulsi-green-tea-box.jpg",
  },
]

export function FeaturedProducts() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-balance">Featured Medicines</h2>

        <div className="overflow-x-auto">
          <div className="flex space-x-6 pb-4 min-w-max">
            {products.map((product) => (
              <Card key={product.id} className="product-card w-80 flex-shrink-0">
                <CardContent className="p-6">
                  {/* Product Image */}
                  <div className="relative mb-4">
                    <img
                      src={product.image || "/placeholder.svg"}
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
      </div>
    </section>
  )
}
