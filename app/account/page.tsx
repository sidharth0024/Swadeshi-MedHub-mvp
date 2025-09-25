"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { User, Package, Heart, MapPin, Settings, LogOut, Edit, ShoppingBag } from "lucide-react"
import { useAuthStore } from "@/lib/auth-store"
import Link from "next/link"

export default function AccountPage() {
  const router = useRouter()
  const { user, isAuthenticated, logout } = useAuthStore()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/")
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated || !user) {
    return null
  }

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  const recentOrders = [
    {
      id: "SMH001",
      date: "2024-01-15",
      status: "delivered",
      total: 599,
      items: 3,
    },
    {
      id: "SMH002",
      date: "2024-01-10",
      status: "shipped",
      total: 299,
      items: 1,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">My Account</h1>
          <p className="text-muted-foreground">Manage your profile and orders</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Overview */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="h-5 w-5 mr-2" />
                  Profile
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <User className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg">{user.name}</h3>
                  <p className="text-muted-foreground text-sm">{user.email}</p>
                  <p className="text-muted-foreground text-sm">{user.phone}</p>
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Member since</span>
                    <span>{new Date(user.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Last login</span>
                    <span>{new Date(user.lastLogin).toLocaleDateString()}</span>
                  </div>
                </div>

                <Link href="/account/profile">
                  <Button variant="outline" className="w-full bg-transparent">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link href="/account/orders">
                  <Button variant="ghost" className="w-full justify-start bg-transparent">
                    <Package className="h-4 w-4 mr-2" />
                    My Orders
                  </Button>
                </Link>
                <Link href="/account/wishlist">
                  <Button variant="ghost" className="w-full justify-start bg-transparent">
                    <Heart className="h-4 w-4 mr-2" />
                    Wishlist
                  </Button>
                </Link>
                <Link href="/account/addresses">
                  <Button variant="ghost" className="w-full justify-start bg-transparent">
                    <MapPin className="h-4 w-4 mr-2" />
                    Addresses
                  </Button>
                </Link>
                <Link href="/account/settings">
                  <Button variant="ghost" className="w-full justify-start bg-transparent">
                    <Settings className="h-4 w-4 mr-2" />
                    Settings
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-red-600 hover:text-red-700 bg-transparent"
                  onClick={handleLogout}
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Recent Orders */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center">
                  <Package className="h-5 w-5 mr-2" />
                  Recent Orders
                </CardTitle>
                <Link href="/account/orders">
                  <Button variant="outline" size="sm" className="bg-transparent">
                    View All
                  </Button>
                </Link>
              </CardHeader>
              <CardContent>
                {recentOrders.length === 0 ? (
                  <div className="text-center py-8">
                    <ShoppingBag className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No orders yet</p>
                    <Link href="/products">
                      <Button className="mt-4 bg-primary hover:bg-primary-dark">Start Shopping</Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {recentOrders.map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <span className="font-medium">#{order.id}</span>
                            <Badge
                              variant={order.status === "delivered" ? "default" : "secondary"}
                              className={order.status === "delivered" ? "bg-green-100 text-green-800" : ""}
                            >
                              {order.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {new Date(order.date).toLocaleDateString()} • {order.items} items
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">₹{order.total}</div>
                          <Link href={`/account/orders/${order.id}`}>
                            <Button variant="outline" size="sm" className="mt-2 bg-transparent">
                              View Details
                            </Button>
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Health Profile */}
            <Card>
              <CardHeader>
                <CardTitle>Health Profile</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2">Personal Information</h4>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <p>
                        Age:{" "}
                        {user.dateOfBirth
                          ? new Date().getFullYear() - new Date(user.dateOfBirth).getFullYear()
                          : "Not provided"}
                      </p>
                      <p>
                        Gender:{" "}
                        {user.gender ? user.gender.charAt(0).toUpperCase() + user.gender.slice(1) : "Not provided"}
                      </p>
                    </div>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2">Health Preferences</h4>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <p>Consultation History: 0 sessions</p>
                      <p>Preferred Categories: Not set</p>
                    </div>
                  </div>
                </div>
                <div className="mt-4">
                  <Link href="/consultation">
                    <Button className="bg-primary hover:bg-primary-dark">Start Health Consultation</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle>Recommended for You</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2">Based on Your Profile</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Complete your health profile to get personalized medicine recommendations
                    </p>
                    <Link href="/account/profile">
                      <Button variant="outline" size="sm" className="bg-transparent">
                        Complete Profile
                      </Button>
                    </Link>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2">Popular This Season</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Immunity boosters and respiratory health products
                    </p>
                    <Link href="/products?category=immunity-boosters">
                      <Button variant="outline" size="sm" className="bg-transparent">
                        Explore Products
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
