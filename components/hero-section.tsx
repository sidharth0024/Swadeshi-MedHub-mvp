import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-primary/5 to-secondary/5 py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6">
            Your Trusted <span className="text-primary">Ayurvedic Medicine</span> Partner
          </h1>

          <p className="text-xl text-muted-foreground text-pretty mb-8 max-w-2xl mx-auto">
            Connecting You to Local Pharmacies for Authentic Ayurvedic Medicines
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="bg-primary hover:bg-primary-dark text-white px-8">
              Smart Consultation
            </Button>
            <Button size="lg" variant="outline" className="px-8 bg-transparent">
              Browse Medicines
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Badge variant="secondary" className="px-4 py-2 text-sm">
              ✓ 100% Authentic
            </Badge>
            <Badge variant="secondary" className="px-4 py-2 text-sm">
              ✓ Expert Verified
            </Badge>
            <Badge variant="secondary" className="px-4 py-2 text-sm">
              ✓ Home Delivery
            </Badge>
          </div>

          {/* Partner Counter */}
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">500+</div>
            <div className="text-muted-foreground">Partner Stores</div>
          </div>
        </div>
      </div>
    </section>
  )
}
