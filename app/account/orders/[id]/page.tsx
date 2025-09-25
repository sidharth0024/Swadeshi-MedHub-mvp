"use client"

import { useParams } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, CheckCircle, Clock, Phone, Mail, Download, Star } from "lucide-react"
import Link from "next/link"

export default function OrderDetailsPage() {
  const params = useParams()
  const orderId = params.id as string

  // Mock order data - in real app, fetch based on orderId
  const order = {
    id: orderId,
    date: "2024-01-15",
    status: "delivered",
    total: 599,
    subtotal: 549,
    shipping: 50,
    tax: 0,
    discount: 0,
    items: 3,
    products: [
      {
        id: 1,
        name: "Ashwagandha Capsules",
        quantity: 2,
        price: 299,
        image: "/ashwagandha-capsules.jpg",
      },
      {
        id: 2,
        name: "Triphala Powder",
        quantity: 1,
        price: 199,
        image: "/triphala-powder.jpg",
      },
      {
        id: 3,
        name: "Brahmi Tablets",
        quantity: 1,
        price: 249,
        image: "/brahmi-tablets.jpg",
      },
    ],
    deliveryAddress: {
      name: "John Doe",
      street: "123 Main Street",
      city: "Chhatrapati Sambhaji Nagar",
      state: "Maharashtra",
      pincode: "431001",
      phone: "+91-9876543210",
    },
    billingAddress: {
      name: "John Doe",
      street: "123 Main Street",
      city: "Chhatrapati Sambhaji Nagar",
      state: "Maharashtra",
      pincode: "431001",
      phone: "+91-9876543210",
    },
    trackingNumber: "TRK123456789",
    estimatedDelivery: "2024-01-18",
    actualDelivery: "2024-01-17",
    timeline: [
      {
        status: "Order Placed",
        date: "2024-01-15 10:30 AM",
        description: "Your order has been placed successfully",
        completed: true,
      },
      {
        status: "Order Confirmed",
        date: "2024-01-15 11:00 AM",
        description: "Order confirmed and payment received",
        completed: true,
      },
      {
        status: "Processing",
        date: "2024-01-15 02:00 PM",
        description: "Your medicines are being prepared",
        completed: true,
      },
      {
        status: "Shipped",
        date: "2024-01-16 09:00 AM",
        description: "Order shipped from our facility",
        completed: true,
      },
      {
        status: "Out for Delivery",
        date: "2024-01-17 08:00 AM",
        description: "Order is out for delivery",
        completed: true,
      },
      {
        status: "Delivered",
        date: "2024-01-17 03:30 PM",
        description: "Order delivered successfully",
        completed: true,
      },
    ],
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "bg-green-100 text-green-800"
      case "shipped":
        return "bg-blue-100 text-blue-800"
      case "processing":
        return "bg-yellow-100 text-yellow-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <div className="flex items-center space-x-4 mb-4">
            <Link href="/account/orders">
              <Button variant="ghost" size="sm" className="bg-transparent">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Orders
              </Button>
            </Link>
          </div>
          <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
            <div>
              <h1 className="text-3xl font-bold">Order #{order.id}</h1>
              <p className="text-muted-foreground">Placed on {new Date(order.date).toLocaleDateString()}</p>
            </div>
            <Badge className={`${getStatusColor(order.status)} text-lg px-4 py-2`}>
              <CheckCircle className="h-4 w-4 mr-2" />
              <span className="capitalize">{order.status}</span>
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Timeline */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Order Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {order.timeline.map((event, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          event.completed ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-400"
                        }`}
                      >
                        {event.completed ? <CheckCircle className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4
                            className={`font-medium ${event.completed ? "text-foreground" : "text-muted-foreground"}`}
                          >
                            {event.status}
                          </h4>
                          <span className="text-sm text-muted-foreground">{event.date}</span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{event.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Order Items */}
            <Card>
              <CardHeader>
                <CardTitle>Order Items</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {order.products.map((product) => (
                    <div key={product.id} className="flex items-center space-x-4">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h4 className="font-medium">{product.name}</h4>
                        <p className="text-sm text-muted-foreground">Quantity: {product.quantity}</p>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">₹{product.price}</div>
                        {order.status === "delivered" && (
                          <Button variant="outline" size="sm" className="mt-2 bg-transparent">
                            <Star className="h-4 w-4 mr-1" />
                            Review
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary & Details */}
          <div className="space-y-6">
            {/* Order Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>₹{order.subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Shipping</span>
                    <span>₹{order.shipping}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Tax</span>
                    <span>₹{order.tax}</span>
                  </div>
                  {order.discount > 0 && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Discount</span>
                      <span>-₹{order.discount}</span>
                    </div>
                  )}
                  <Separator />
                  <div className="flex justify-between font-semibold">
                    <span>Total</span>
                    <span>₹{order.total}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tracking Info */}
            {order.trackingNumber && (
              <Card>
                <CardHeader>
                  <CardTitle>Tracking Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="text-sm font-medium mb-1">Tracking Number</div>
                    <div className="font-mono text-sm bg-muted p-2 rounded">{order.trackingNumber}</div>
                  </div>
                  {order.actualDelivery ? (
                    <div>
                      <div className="text-sm font-medium mb-1">Delivered On</div>
                      <div className="text-sm">{new Date(order.actualDelivery).toLocaleDateString()}</div>
                    </div>
                  ) : (
                    <div>
                      <div className="text-sm font-medium mb-1">Estimated Delivery</div>
                      <div className="text-sm">{new Date(order.estimatedDelivery).toLocaleDateString()}</div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Delivery Address */}
            <Card>
              <CardHeader>
                <CardTitle>Delivery Address</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="font-medium">{order.deliveryAddress.name}</div>
                  <div>{order.deliveryAddress.street}</div>
                  <div>
                    {order.deliveryAddress.city}, {order.deliveryAddress.state} {order.deliveryAddress.pincode}
                  </div>
                  <div className="flex items-center space-x-1">
                    <Phone className="h-4 w-4" />
                    <span>{order.deliveryAddress.phone}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Order Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full bg-transparent">
                  <Download className="h-4 w-4 mr-2" />
                  Download Invoice
                </Button>
                {order.status === "delivered" && (
                  <Button variant="outline" className="w-full bg-transparent">
                    Return/Exchange
                  </Button>
                )}
                <Button variant="outline" className="w-full bg-transparent">
                  <Mail className="h-4 w-4 mr-2" />
                  Contact Support
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
