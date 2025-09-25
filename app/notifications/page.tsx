"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bell, Package, Star, Gift, AlertCircle, Settings, Trash2, CheckCircle, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([
    {
      id: "1",
      type: "order",
      title: "Order Delivered",
      message:
        "Your order #SMH001 has been delivered successfully. Please rate your experience with the products you received.",
      date: "2024-01-17T15:30:00Z",
      read: false,
      actionUrl: "/account/orders/SMH001",
      actionText: "View Order",
      priority: "high",
    },
    {
      id: "2",
      type: "order",
      title: "Order Shipped",
      message:
        "Your order #SMH002 is on its way! Track your package for real-time updates and estimated delivery time.",
      date: "2024-01-16T09:00:00Z",
      read: false,
      actionUrl: "/account/orders/SMH002",
      actionText: "Track Package",
      priority: "medium",
    },
    {
      id: "3",
      type: "promotion",
      title: "Special Offer: 25% Off Immunity Boosters",
      message:
        "Limited time offer on all Immunity Boosters! Strengthen your natural defenses with our premium Ayurvedic supplements. Use code IMMUNE25 at checkout.",
      date: "2024-01-15T10:00:00Z",
      read: true,
      actionUrl: "/products?category=immunity-boosters",
      actionText: "Shop Now",
      priority: "medium",
    },
    {
      id: "4",
      type: "review",
      title: "Review Reminder",
      message:
        "How was your experience with Ashwagandha Capsules? Your feedback helps other customers make informed decisions.",
      date: "2024-01-14T12:00:00Z",
      read: true,
      actionUrl: "/product/1/reviews",
      actionText: "Write Review",
      priority: "low",
    },
    {
      id: "5",
      type: "health",
      title: "Free Health Consultation Available",
      message:
        "Get personalized Ayurvedic recommendations from our certified experts. Book your complimentary consultation session today.",
      date: "2024-01-13T08:00:00Z",
      read: false,
      actionUrl: "/consultation",
      actionText: "Book Now",
      priority: "medium",
    },
    {
      id: "6",
      type: "system",
      title: "Profile Update Required",
      message:
        "Please update your health profile with current information to receive better personalized product recommendations.",
      date: "2024-01-12T14:00:00Z",
      read: true,
      actionUrl: "/account/profile",
      actionText: "Update Profile",
      priority: "low",
    },
    {
      id: "7",
      type: "promotion",
      title: "New Product Launch: Organic Moringa",
      message:
        "Discover the power of organic Moringa supplements, now available in our store. Rich in vitamins and antioxidants.",
      date: "2024-01-11T16:00:00Z",
      read: true,
      actionUrl: "/products?search=moringa",
      actionText: "Explore",
      priority: "low",
    },
  ])

  const [notificationSettings, setNotificationSettings] = useState({
    orderUpdates: true,
    promotions: true,
    reviewReminders: true,
    healthTips: true,
    systemUpdates: true,
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
  })

  const [activeTab, setActiveTab] = useState("all")

  const unreadCount = notifications.filter((n) => !n.read).length

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "order":
        return <Package className="h-5 w-5" />
      case "promotion":
        return <Gift className="h-5 w-5" />
      case "review":
        return <Star className="h-5 w-5" />
      case "system":
        return <Settings className="h-5 w-5" />
      case "health":
        return <AlertCircle className="h-5 w-5" />
      default:
        return <Bell className="h-5 w-5" />
    }
  }

  const getNotificationColor = (type: string, priority: string) => {
    if (priority === "high") return "border-l-red-500 bg-red-50/50"
    if (priority === "medium") return "border-l-blue-500 bg-blue-50/50"
    return "border-l-gray-300 bg-gray-50/50"
  }

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const clearAllNotifications = () => {
    setNotifications([])
  }

  const filteredNotifications = notifications.filter((n) => {
    if (activeTab === "all") return true
    if (activeTab === "unread") return !n.read
    return n.type === activeTab
  })

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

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
          <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
            <div>
              <h1 className="text-3xl font-bold">Notifications</h1>
              <p className="text-muted-foreground">Stay updated with your orders and offers</p>
            </div>
            <div className="flex items-center space-x-2">
              {unreadCount > 0 && (
                <Button onClick={markAllAsRead} variant="outline" className="bg-transparent">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Mark All Read
                </Button>
              )}
              <Button onClick={clearAllNotifications} variant="outline" className="bg-transparent">
                <Trash2 className="h-4 w-4 mr-2" />
                Clear All
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Notifications List */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>All Notifications</CardTitle>
                  <Badge variant="secondary">{unreadCount} unread</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList className="grid w-full grid-cols-6">
                    <TabsTrigger value="all">All</TabsTrigger>
                    <TabsTrigger value="unread">Unread</TabsTrigger>
                    <TabsTrigger value="order">Orders</TabsTrigger>
                    <TabsTrigger value="promotion">Offers</TabsTrigger>
                    <TabsTrigger value="health">Health</TabsTrigger>
                    <TabsTrigger value="system">System</TabsTrigger>
                  </TabsList>

                  <div className="mt-6">
                    {filteredNotifications.length === 0 ? (
                      <div className="text-center py-12">
                        <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <h3 className="text-lg font-semibold mb-2">No notifications</h3>
                        <p className="text-muted-foreground">
                          {activeTab === "unread"
                            ? "You're all caught up! No unread notifications."
                            : "You don't have any notifications yet."}
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {filteredNotifications.map((notification) => (
                          <div
                            key={notification.id}
                            className={`p-4 border-l-4 rounded-lg ${getNotificationColor(notification.type, notification.priority)} ${
                              !notification.read ? "shadow-sm" : ""
                            }`}
                          >
                            <div className="flex items-start space-x-4">
                              <div className="text-muted-foreground mt-1">{getNotificationIcon(notification.type)}</div>
                              <div className="flex-1">
                                <div className="flex items-start justify-between">
                                  <div className="flex-1">
                                    <h4
                                      className={`font-medium ${!notification.read ? "text-foreground" : "text-muted-foreground"}`}
                                    >
                                      {notification.title}
                                      {!notification.read && <Badge className="ml-2 h-2 w-2 p-0 bg-blue-500" />}
                                    </h4>
                                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                                      {notification.message}
                                    </p>
                                    <div className="flex items-center justify-between mt-3">
                                      <span className="text-xs text-muted-foreground">
                                        {formatDate(notification.date)}
                                      </span>
                                      <div className="flex items-center space-x-2">
                                        {notification.actionUrl && (
                                          <Link href={notification.actionUrl}>
                                            <Button
                                              variant="outline"
                                              size="sm"
                                              onClick={() => markAsRead(notification.id)}
                                              className="bg-transparent"
                                            >
                                              {notification.actionText}
                                            </Button>
                                          </Link>
                                        )}
                                        {!notification.read && (
                                          <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => markAsRead(notification.id)}
                                            className="bg-transparent"
                                          >
                                            Mark as Read
                                          </Button>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => deleteNotification(notification.id)}
                                    className="text-red-500 hover:text-red-700 bg-transparent"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Notification Settings */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Settings className="h-5 w-5 mr-2" />
                  Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-medium mb-3">Notification Types</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="order-updates" className="text-sm">
                        Order Updates
                      </Label>
                      <Switch
                        id="order-updates"
                        checked={notificationSettings.orderUpdates}
                        onCheckedChange={(checked) =>
                          setNotificationSettings((prev) => ({ ...prev, orderUpdates: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="promotions" className="text-sm">
                        Promotions
                      </Label>
                      <Switch
                        id="promotions"
                        checked={notificationSettings.promotions}
                        onCheckedChange={(checked) =>
                          setNotificationSettings((prev) => ({ ...prev, promotions: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="review-reminders" className="text-sm">
                        Review Reminders
                      </Label>
                      <Switch
                        id="review-reminders"
                        checked={notificationSettings.reviewReminders}
                        onCheckedChange={(checked) =>
                          setNotificationSettings((prev) => ({ ...prev, reviewReminders: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="health-tips" className="text-sm">
                        Health Tips
                      </Label>
                      <Switch
                        id="health-tips"
                        checked={notificationSettings.healthTips}
                        onCheckedChange={(checked) =>
                          setNotificationSettings((prev) => ({ ...prev, healthTips: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="system-updates" className="text-sm">
                        System Updates
                      </Label>
                      <Switch
                        id="system-updates"
                        checked={notificationSettings.systemUpdates}
                        onCheckedChange={(checked) =>
                          setNotificationSettings((prev) => ({ ...prev, systemUpdates: checked }))
                        }
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Delivery Methods</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="email-notifications" className="text-sm">
                        Email
                      </Label>
                      <Switch
                        id="email-notifications"
                        checked={notificationSettings.emailNotifications}
                        onCheckedChange={(checked) =>
                          setNotificationSettings((prev) => ({ ...prev, emailNotifications: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="sms-notifications" className="text-sm">
                        SMS
                      </Label>
                      <Switch
                        id="sms-notifications"
                        checked={notificationSettings.smsNotifications}
                        onCheckedChange={(checked) =>
                          setNotificationSettings((prev) => ({ ...prev, smsNotifications: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="push-notifications" className="text-sm">
                        Push Notifications
                      </Label>
                      <Switch
                        id="push-notifications"
                        checked={notificationSettings.pushNotifications}
                        onCheckedChange={(checked) =>
                          setNotificationSettings((prev) => ({ ...prev, pushNotifications: checked }))
                        }
                      />
                    </div>
                  </div>
                </div>

                <Button className="w-full bg-primary hover:bg-primary-dark">Save Settings</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
