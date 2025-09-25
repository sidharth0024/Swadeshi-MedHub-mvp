import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Package, Truck, Phone, Mail } from "lucide-react"
import Link from "next/link"

export default function OrderSuccessPage() {
  const orderId = "SMH" + Math.random().toString(36).substr(2, 9).toUpperCase()
  const estimatedDelivery = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          {/* Success Icon */}
          <div className="space-y-4">
            <CheckCircle className="h-20 w-20 text-green-600 mx-auto" />
            <div>
              <h1 className="text-3xl font-bold text-green-600 mb-2">Order Placed Successfully!</h1>
              <p className="text-muted-foreground">
                Thank you for choosing Swadeshi MedHub. Your order has been confirmed.
              </p>
            </div>
          </div>

          {/* Order Details */}
          <Card>
            <CardContent className="p-6 space-y-4">
              <div className="text-center">
                <h2 className="text-xl font-semibold mb-2">Order Details</h2>
                <div className="text-2xl font-bold text-primary">#{orderId}</div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <Package className="h-4 w-4 text-muted-foreground" />
                  <span>Order confirmed and being prepared</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Truck className="h-4 w-4 text-muted-foreground" />
                  <span>Estimated delivery: {estimatedDelivery}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* What's Next */}
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold">What happens next?</h3>
              <div className="space-y-3 text-left">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-primary text-white text-xs flex items-center justify-center mt-0.5">
                    1
                  </div>
                  <div>
                    <div className="font-medium">Order Confirmation</div>
                    <div className="text-sm text-muted-foreground">You'll receive an email confirmation shortly</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-muted text-muted-foreground text-xs flex items-center justify-center mt-0.5">
                    2
                  </div>
                  <div>
                    <div className="font-medium">Order Processing</div>
                    <div className="text-sm text-muted-foreground">We'll prepare your medicines with care</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-muted text-muted-foreground text-xs flex items-center justify-center mt-0.5">
                    3
                  </div>
                  <div>
                    <div className="font-medium">Delivery</div>
                    <div className="text-sm text-muted-foreground">Your order will be delivered to your doorstep</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Support */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-4">Need Help?</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-primary" />
                  <span className="text-sm">Call us: +91-1800-123-4567</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-primary" />
                  <span className="text-sm">Email: support@swadeshimedhub.com</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products">
              <Button variant="outline" className="w-full sm:w-auto bg-transparent">
                Continue Shopping
              </Button>
            </Link>
            <Link href="/account/orders">
              <Button className="w-full sm:w-auto bg-primary hover:bg-primary-dark">Track Your Order</Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
