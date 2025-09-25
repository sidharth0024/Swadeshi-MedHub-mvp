import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { CategoriesGrid } from "@/components/categories-grid"
import { FeaturedProducts } from "@/components/featured-products"
import { PopularProducts } from "@/components/popular-products"
import { NewArrivals } from "@/components/new-arrivals"
import { BestSellers } from "@/components/best-sellers"
import { TrendingProducts } from "@/components/trending-products"
import { PartnerStores } from "@/components/partner-stores"
import { Footer } from "@/components/footer"
import { ConsultationCTA } from "@/components/consultation-cta"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <CategoriesGrid />
        <PopularProducts />
        <FeaturedProducts />
        <NewArrivals />
        <BestSellers />
        <TrendingProducts />
        <ConsultationCTA />
        <PartnerStores />
      </main>
      <Footer />
    </div>
  )
}
