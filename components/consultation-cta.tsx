import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Brain, ArrowRight, Users, Clock, Shield } from "lucide-react"
import Link from "next/link"

export function ConsultationCTA() {
  return (
    <section className="py-16 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8 md:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                {/* Content */}
                <div className="space-y-6">
                  <div className="flex items-center space-x-2">
                    <Brain className="h-8 w-8 text-primary" />
                    <Badge variant="secondary" className="px-3 py-1">
                      AI-Powered
                    </Badge>
                  </div>

                  <div>
                    <h2 className="text-3xl font-bold mb-4 text-balance">Get Personalized Health Consultation</h2>
                    <p className="text-lg text-muted-foreground text-balance">
                      Discover the perfect Ayurvedic medicines for your unique health needs with our AI-powered
                      consultation system.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-5 w-5 text-primary" />
                      <span className="text-sm">5-10 minutes</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-5 w-5 text-primary" />
                      <span className="text-sm">10,000+ users</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Shield className="h-5 w-5 text-primary" />
                      <span className="text-sm">100% confidential</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/consultation">
                      <Button size="lg" className="bg-primary hover:bg-primary-dark">
                        Start Free Consultation
                        <ArrowRight className="h-5 w-5 ml-2" />
                      </Button>
                    </Link>
                    <Button variant="outline" size="lg" className="bg-transparent">
                      Learn More
                    </Button>
                  </div>
                </div>

                {/* Visual */}
                <div className="relative">
                  <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8 text-center">
                    <Brain className="h-24 w-24 text-primary mx-auto mb-6" />
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-sm">
                        <span>Health Assessment</span>
                        <Badge variant="outline">✓ Complete</Badge>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span>Dosha Analysis</span>
                        <Badge variant="outline">✓ Complete</Badge>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span>Medicine Recommendations</span>
                        <Badge className="bg-primary text-white">Ready</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
