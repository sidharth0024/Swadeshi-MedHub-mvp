import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Star, Phone } from "lucide-react"

const partnerStores = [
  {
    id: 1,
    name: "Ayur Pharmacy",
    distance: "0.5 km",
    rating: 4.5,
    address: "Connaught Place, New Delhi",
    phone: "+91 98765 43210",
  },
  {
    id: 2,
    name: "Herbal Care Store",
    distance: "1.2 km",
    rating: 4.3,
    address: "Karol Bagh, New Delhi",
    phone: "+91 98765 43211",
  },
  {
    id: 3,
    name: "Krishna Medicals",
    distance: "2.1 km",
    rating: 4.6,
    address: "Lajpat Nagar, New Delhi",
    phone: "+91 98765 43212",
  },
]

export function PartnerStores() {
  return (
    <section className="py-16 bg-surface">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-balance">Our Partner Pharmacies</h2>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {partnerStores.map((store) => (
            <Card key={store.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-lg">{store.name}</h3>
                    <div className="flex items-center space-x-1 mt-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{store.rating}</span>
                    </div>
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 mr-1" />
                    {store.distance}
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-4">{store.address}</p>

                <div className="flex space-x-2">
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    <Phone className="h-4 w-4 mr-1" />
                    Call Store
                  </Button>
                  <Button size="sm" className="flex-1">
                    Visit Store
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button variant="outline" size="lg">
            View All Partners
          </Button>
        </div>
      </div>
    </section>
  )
}
