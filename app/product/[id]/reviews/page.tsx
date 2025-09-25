"use client"

import { useParams } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { ProductReviews } from "@/components/product-reviews"

export default function ProductReviewsPage() {
  const params = useParams()
  const productId = Number.parseInt(params.id as string)

  // Mock data - in real app, fetch from API
  const product = {
    id: productId,
    name: "Ashwagandha Capsules",
    image: "/ashwagandha-capsules.jpg",
  }

  const reviews = [
    {
      id: 1,
      userId: 1,
      userName: "Priya Sharma",
      rating: 5,
      title: "Excellent quality and effective",
      review:
        "I've been using these Ashwagandha capsules for 3 months now and I can definitely feel the difference in my stress levels and energy. The quality is excellent and I love that it's made from organic ingredients. Highly recommended!",
      date: "2024-01-15",
      verified: true,
      helpful: 12,
      notHelpful: 1,
      images: ["/ashwagandha-capsules.jpg"],
    },
    {
      id: 2,
      userId: 2,
      userName: "Rajesh Kumar",
      rating: 4,
      title: "Good product, takes time to show effects",
      review:
        "The product quality is good and packaging is excellent. It took about 6 weeks to notice any significant changes in my sleep quality and stress levels. Worth the patience though.",
      date: "2024-01-10",
      verified: true,
      helpful: 8,
      notHelpful: 0,
    },
    {
      id: 3,
      userId: 3,
      userName: "Anita Patel",
      rating: 5,
      title: "Amazing results for anxiety",
      review:
        "As someone who struggles with anxiety, these capsules have been a game-changer. I feel much calmer and more balanced. The fact that it's natural makes me feel confident about taking it daily.",
      date: "2024-01-08",
      verified: true,
      helpful: 15,
      notHelpful: 2,
    },
    {
      id: 4,
      userId: 4,
      userName: "Vikram Singh",
      rating: 3,
      title: "Average product",
      review:
        "The product is okay but I didn't notice dramatic changes. Maybe it works differently for different people. The capsules are easy to swallow and no side effects.",
      date: "2024-01-05",
      verified: false,
      helpful: 3,
      notHelpful: 5,
    },
  ]

  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
  const totalReviews = reviews.length

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Link href={`/product/${productId}`}>
            <Button variant="ghost" size="sm" className="bg-transparent">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Product
            </Button>
          </Link>
          <h1 className="text-3xl font-bold mt-4">Reviews for {product.name}</h1>
        </div>

        <ProductReviews
          productId={productId}
          productName={product.name}
          productImage={product.image}
          averageRating={averageRating}
          totalReviews={totalReviews}
          reviews={reviews}
        />
      </main>

      <Footer />
    </div>
  )
}
