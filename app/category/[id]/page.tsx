import { notFound } from "next/navigation"
import { categories, getProductsByCategory } from "@/lib/product-data"
import CategoryPageClient from "./category-page-client"

interface CategoryPageProps {
  params: {
    id: string
  }
  searchParams: {
    sort?: string
    priceRange?: string
    rating?: string
    inStock?: string
    manufacturer?: string
    certification?: string
  }
}

export default function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const category = categories.find((cat) => cat.id === params.id)

  if (!category) {
    notFound()
  }

  let products = getProductsByCategory(params.id)

  // Apply filters
  if (searchParams.priceRange) {
    const [min, max] = searchParams.priceRange.split("-").map(Number)
    products = products.filter((product) => product.price >= min && product.price <= max)
  }

  if (searchParams.rating) {
    const minRating = Number(searchParams.rating)
    products = products.filter((product) => product.rating >= minRating)
  }

  if (searchParams.inStock === "true") {
    products = products.filter((product) => product.inStock)
  }

  if (searchParams.manufacturer) {
    products = products.filter((product) =>
      product.manufacturer.toLowerCase().includes(searchParams.manufacturer!.toLowerCase()),
    )
  }

  if (searchParams.certification) {
    products = products.filter((product) =>
      product.certifications.some((cert) => cert.toLowerCase().includes(searchParams.certification!.toLowerCase())),
    )
  }

  // Apply sorting
  if (searchParams.sort) {
    switch (searchParams.sort) {
      case "price-low":
        products.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        products.sort((a, b) => b.price - a.price)
        break
      case "rating":
        products.sort((a, b) => b.rating - a.rating)
        break
      case "reviews":
        products.sort((a, b) => b.reviews - a.reviews)
        break
      case "discount":
        products.sort((a, b) => b.discount - a.discount)
        break
      default:
        // Default: featured (high rating + reviews)
        products.sort((a, b) => b.rating * b.reviews - a.rating * a.reviews)
    }
  }

  return <CategoryPageClient category={category} initialProducts={products} />
}

export async function generateStaticParams() {
  return categories.map((category) => ({
    id: category.id,
  }))
}

export async function generateMetadata({ params }: { params: { id: string } }) {
  const category = categories.find((cat) => cat.id === params.id)

  if (!category) {
    return {
      title: "Category Not Found",
    }
  }

  return {
    title: `${category.name} - Swadeshi MedHub`,
    description: category.description,
  }
}
