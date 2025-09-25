import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Heart, ShoppingCart, Flame } from "lucide-react"

const trendingProducts = [
  {
    id: 3,
    name: "Sitopaladi Churna",
    category: "Respiratory Health",
    price: 225,
    originalPrice: 275,
    discount: 18,
    rating: 4.5,
    reviews: 1156,
    stores: 18,
    benefits: ["Cough relief", "Cold symptoms", "Respiratory health", "Immunity boost"],
    image: "/sitopaladi-churna.jpg",
  },
  {
    id: 6,
    name: "Mahanarayana Oil",
    category: "Joint Care",
    price: 275,
    originalPrice: 325,
    discount: 15,
    rating: 4.4,
    reviews: 743,
    stores: 14,
    benefits: ["Joint pain relief", "Muscle relaxation", "Improved mobility", "Inflammation reduction"],
    image: "/mahanarayana-oil.jpg",
  },
  {
    id: 9,
    name: "Neem Face Pack",
    category: "Skincare & Beauty",
    price: 149,
    originalPrice: 199,
    discount: 25,
    rating: 4.3,
    reviews: 892,
    stores: 21,
    benefits: ["Acne treatment", "Oil control", "Skin purification", "Natural glow"],
    image: "/neem-face-pack.jpg",
  },
  {
    id: 23,
    name: "Brahmi Tablets",
    category: "Stress & Mental Health",
    price: 349,
    originalPrice: 429,
    discount: 19,
    rating: 4.4,
    reviews: 892,
    stores: 19,
    benefits: ["Memory enhancement", "Mental clarity", "Stress relief", "Cognitive support"],
    image: "/brahmi-tablets.jpg",
  },
  {
    id: 15,
    name: "Tulsi Cough Syrup",
    category: "Respiratory Health",
    price: 149,
    originalPrice: 189,
    discount: 21,
    rating: 4.4,
    reviews: 892,
    stores: 25,
    benefits: ["Cough relief", "Throat soothing", "Natural expectorant", "Immunity support"],
    image: "/tulsi-cough-syrup.jpg",
  },
  {
    id: 27,
    name: "Turmeric Curcumin Powder",
    category: "Joint Care",
    price: 199,
    originalPrice: 249,
    discount: 20,
    rating: 4.5,
    reviews: 892,
    stores: 25,
    benefits: ["Anti-inflammatory", "Joint health", "Natural pain relief", "Antioxidant"],
    image: "/turmeric-curcumin-powder.jpg",
  },
]

export function TrendingProducts() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Flame className="h-6 w-6 text-orange-500" />
            <h2 className="text-3xl font-bold text-balance">Trending Now</h2>
            <Flame className="h-6 w-6 text-orange-500" />
          </div>
          <p className="text-muted-foreground text-lg">Hot picks that everyone's talking about</p>
        </div>

        <div className="overflow-x-auto">
          <div className="flex space-x-6 pb-4 min-w-max">
            {trendingProducts.map((product) => (
              <Card key={product.id} className="product-card w-72 flex-shrink-0 hover:shadow-lg transition-shadow">
                <CardContent className="p-5">
                  {/* Product Image */}
                  <div className="relative mb-4">
                    <img
                      src={
                        product.image ||
                        `/placeholder.svg?height=180&width=280&query=${encodeURIComponent(product.name)}`
                      }
                      alt={product.name}
                      className="w-full h-40 object-cover rounded-lg"
                    />
                    <Badge className="absolute top-2 left-2 bg-orange-500 text-white">
                      <Flame className="h-3 w-3 mr-1" />
                      Trending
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
                  <div className="space-y-3">
                    <div>
                      <h3 className="font-semibold text-base text-balance">{product.name}</h3>
                      <p className="text-sm text-muted-foreground">{product.category}</p>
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
                      <span className="text-xl font-bold text-primary">₹{product.price}</span>
                      <span className="text-sm text-muted-foreground line-through">₹{product.originalPrice}</span>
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
                      <ShoppingCart className="h-3 w-3 mr-2" />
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
