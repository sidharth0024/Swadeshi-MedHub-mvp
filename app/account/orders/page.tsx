"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Package,
  Search,
  Calendar,
  MapPin,
  Truck,
  CheckCircle,
  Clock,
  ArrowLeft,
  Eye,
  Download,
  Star,
} from "lucide-react"
import Link from "next/link"

export default function OrdersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [dateRange, setDateRange] = useState("all")
  const [sortBy, setSortBy] = useState("newest")

  const orders = [
    {
      id: "SMH001",
      date: "2024-01-15",
      status: "delivered",
      total: 599,
      items: 3,
      products: [
        { name: "Ashwagandha Capsules", quantity: 2, price: 299, image: "/ashwagandha-capsules.jpg" },
        { name: "Triphala Powder", quantity: 1, price: 199, image: "/triphala-powder.jpg" },
        { name: "Brahmi Tablets", quantity: 1, price: 249, image: "/brahmi-tablets.jpg" },
      ],
      deliveryAddress: "123 Main Street, Chhatrapati Sambhaji Nagar, Maharashtra 431001",
      trackingNumber: "TRK123456789",
      estimatedDelivery: "2024-01-18",
      actualDelivery: "2024-01-17",
      paymentMethod: "UPI",
    },
    {
      id: "SMH002",
      date: "2024-01-10",
      status: "shipped",
      total: 299,
      items: 1,
      products: [{ name: "Chyawanprash", quantity: 1, price: 299, image: "/placeholder.svg?key=chyawan" }],
      deliveryAddress: "456 Park Avenue, Chhatrapati Sambhaji Nagar, Maharashtra 431002",
      trackingNumber: "TRK987654321",
      estimatedDelivery: "2024-01-25",
      paymentMethod: "Credit Card",
    },
    {
      id: "SMH003",
      date: "2024-01-08",
      status: "processing",
      total: 899,
      items: 4,
      products: [
        { name: "Giloy Tablets", quantity: 2, price: 199, image: "/placeholder.svg?key=giloy" },
        { name: "Turmeric Capsules", quantity: 1, price: 249, image: "/placeholder.svg?key=turmeric" },
        { name: "Neem Powder", quantity: 1, price: 179, image: "/placeholder.svg?key=neem" },
        { name: "Amla Juice", quantity: 1, price: 299, image: "/placeholder.svg?key=amla" },
      ],
      deliveryAddress: "789 Garden Road, Chhatrapati Sambhaji Nagar, Maharashtra 431003",
      estimatedDelivery: "2024-01-28",
      paymentMethod: "Cash on Delivery",
    },
    {
      id: "SMH004",
      date: "2023-12-20",
      status: "delivered",
      total: 449,
      items: 2,
      products: [
        { name: "Arjuna Capsules", quantity: 1, price: 249, image: "/placeholder.svg?key=arjuna" },
        { name: "Moringa Powder", quantity: 1, price: 199, image: "/placeholder.svg?key=moringa" },
      ],
      deliveryAddress: "123 Main Street, Chhatrapati Sambhaji Nagar, Maharashtra 431001",
      trackingNumber: "TRK456789123",
      actualDelivery: "2023-12-23",
      paymentMethod: "UPI",
    },
    {
      id: "SMH005",
      date: "2023-12-15",
      status: "cancelled",
      total: 199,
      items: 1,
      products: [{ name: "Shankhpushpi Syrup", quantity: 1, price: 199, image: "/placeholder.svg?key=shankh" }],
      deliveryAddress: "456 Park Avenue, Chhatrapati Sambhaji Nagar, Maharashtra 431002",
      paymentMethod: "Credit Card",
      cancellationReason: "Customer requested cancellation",
    },
  ]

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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "delivered":
        return <CheckCircle className="h-4 w-4" />
      case "shipped":
        return <Truck className="h-4 w-4" />
      case "processing":
        return <Clock className="h-4 w-4" />
      default:
        return <Package className="h-4 w-4" />
    }
  }

  const filterByDateRange = (order: any) => {
    const orderDate = new Date(order.date)
    const now = new Date()

    switch (dateRange) {
      case "last30":
        return now.getTime() - orderDate.getTime() <= 30 * 24 * 60 * 60 * 1000
      case "last90":
        return now.getTime() - orderDate.getTime() <= 90 * 24 * 60 * 60 * 1000
      case "last6months":
        return now.getTime() - orderDate.getTime() <= 180 * 24 * 60 * 60 * 1000
      case "lastyear":
        return now.getTime() - orderDate.getTime() <= 365 * 24 * 60 * 60 * 1000
      default:
        return true
    }
  }

  const orderStats = {
    total: orders.length,
    delivered: orders.filter((o) => o.status === "delivered").length,
    processing: orders.filter((o) => o.status === "processing").length,
    shipped: orders.filter((o) => o.status === "shipped").length,
    cancelled: orders.filter((o) => o.status === "cancelled").length,
    totalSpent: orders.filter((o) => o.status !== "cancelled").reduce((sum, o) => sum + o.total, 0),
  }

  const filteredOrders = orders
    .filter((order) => {
      const matchesSearch =
        order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.products.some((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
      const matchesStatus = statusFilter === "all" || order.status === statusFilter
      const matchesDateRange = filterByDateRange(order)
      return matchesSearch && matchesStatus && matchesDateRange
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.date).getTime() - new Date(a.date).getTime()
        case "oldest":
          return new Date(a.date).getTime() - new Date(b.date).getTime()
        case "highest":
          return b.total - a.total
        case "lowest":
          return a.total - b.total
        default:
          return 0
      }
    })

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <div className="flex items-center space-x-4 mb-4">
            <Link href="/account">
              <Button variant="ghost" size="sm" className="bg-transparent">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Account
              </Button>
            </Link>
          </div>
          <h1 className="text-3xl font-bold">My Orders</h1>
          <p className="text-muted-foreground">Track and manage your orders</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold">{orderStats.total}</div>
              <div className="text-sm text-muted-foreground">Total Orders</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">{orderStats.delivered}</div>
              <div className="text-sm text-muted-foreground">Delivered</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">{orderStats.shipped}</div>
              <div className="text-sm text-muted-foreground">Shipped</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-yellow-600">{orderStats.processing}</div>
              <div className="text-sm text-muted-foreground">Processing</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">₹{orderStats.totalSpent}</div>
              <div className="text-sm text-muted-foreground">Total Spent</div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col space-y-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by order ID or product name..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="px-3 py-2 border rounded-md text-sm"
                >
                  <option value="all">All Time</option>
                  <option value="last30">Last 30 Days</option>
                  <option value="last90">Last 90 Days</option>
                  <option value="last6months">Last 6 Months</option>
                  <option value="lastyear">Last Year</option>
                </select>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 border rounded-md text-sm"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="highest">Highest Amount</option>
                  <option value="lowest">Lowest Amount</option>
                </select>
              </div>
              <Tabs value={statusFilter} onValueChange={setStatusFilter} className="w-full">
                <TabsList className="grid w-full grid-cols-5">
                  <TabsTrigger value="all">All ({orderStats.total})</TabsTrigger>
                  <TabsTrigger value="processing">Processing ({orderStats.processing})</TabsTrigger>
                  <TabsTrigger value="shipped">Shipped ({orderStats.shipped})</TabsTrigger>
                  <TabsTrigger value="delivered">Delivered ({orderStats.delivered})</TabsTrigger>
                  <TabsTrigger value="cancelled">Cancelled ({orderStats.cancelled})</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </CardContent>
        </Card>

        {/* Orders List */}
        <div className="space-y-6">
          {filteredOrders.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No orders found</h3>
                <p className="text-muted-foreground mb-4">
                  {searchQuery || statusFilter !== "all" || dateRange !== "all"
                    ? "Try adjusting your search or filter criteria"
                    : "You haven't placed any orders yet"}
                </p>
                <Link href="/products">
                  <Button className="bg-primary hover:bg-primary-dark">Start Shopping</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            filteredOrders.map((order) => (
              <Card key={order.id}>
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center justify-between space-y-2 md:space-y-0">
                    <div className="flex items-center space-x-4">
                      <div>
                        <CardTitle className="text-lg">Order #{order.id}</CardTitle>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-1">
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4" />
                            <span>{new Date(order.date).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Package className="h-4 w-4" />
                            <span>{order.items} items</span>
                          </div>
                          <span>•</span>
                          <span>{order.paymentMethod}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <Badge className={`${getStatusColor(order.status)} flex items-center space-x-1`}>
                        {getStatusIcon(order.status)}
                        <span className="capitalize">{order.status}</span>
                      </Badge>
                      <div className="text-right">
                        <div className="font-semibold">₹{order.total}</div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-3">Items Ordered</h4>
                      <div className="space-y-3">
                        {order.products.map((product, index) => (
                          <div key={index} className="flex items-center space-x-3">
                            <img
                              src={product.image || "/placeholder.svg"}
                              alt={product.name}
                              className="w-12 h-12 object-cover rounded-lg"
                            />
                            <div className="flex-1">
                              <div className="font-medium text-sm">{product.name}</div>
                              <div className="text-xs text-muted-foreground">Qty: {product.quantity}</div>
                            </div>
                            <div className="text-sm font-medium">₹{product.price}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Delivery Info */}
                    <div className="flex items-start space-x-2">
                      <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div className="text-sm">
                        <div className="font-medium">Delivery Address</div>
                        <div className="text-muted-foreground">{order.deliveryAddress}</div>
                      </div>
                    </div>

                    {/* Tracking Info */}
                    {order.trackingNumber && (
                      <div className="bg-muted/50 p-3 rounded-lg">
                        <div className="flex justify-between items-center text-sm">
                          <div>
                            <span className="font-medium">Tracking Number: </span>
                            <span className="font-mono">{order.trackingNumber}</span>
                          </div>
                          {order.status !== "delivered" && order.status !== "cancelled" && (
                            <div>
                              <span className="font-medium">Est. Delivery: </span>
                              <span>{new Date(order.estimatedDelivery).toLocaleDateString()}</span>
                            </div>
                          )}
                          {order.actualDelivery && (
                            <div>
                              <span className="font-medium">Delivered: </span>
                              <span>{new Date(order.actualDelivery).toLocaleDateString()}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {order.status === "cancelled" && order.cancellationReason && (
                      <div className="bg-red-50 p-3 rounded-lg">
                        <div className="text-sm">
                          <span className="font-medium text-red-800">Cancellation Reason: </span>
                          <span className="text-red-700">{order.cancellationReason}</span>
                        </div>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      <Link href={`/account/orders/${order.id}`}>
                        <Button variant="outline" size="sm" className="bg-transparent">
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </Button>
                      </Link>
                      {(order.status === "delivered" || order.status === "cancelled") && (
                        <Button variant="outline" size="sm" className="bg-transparent">
                          <Download className="h-4 w-4 mr-2" />
                          Download Invoice
                        </Button>
                      )}
                      {order.status === "processing" && (
                        <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700 bg-transparent">
                          Cancel Order
                        </Button>
                      )}
                      {order.status === "delivered" && (
                        <>
                          <Button variant="outline" size="sm" className="bg-transparent">
                            Return/Exchange
                          </Button>
                          <Button variant="outline" size="sm" className="bg-transparent">
                            <Star className="h-4 w-4 mr-2" />
                            Write Review
                          </Button>
                        </>
                      )}
                      {order.status === "shipped" && (
                        <Button variant="outline" size="sm" className="bg-transparent">
                          <Truck className="h-4 w-4 mr-2" />
                          Track Package
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
