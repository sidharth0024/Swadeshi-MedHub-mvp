"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bell, Package, Star, Gift, AlertCircle, CheckCircle, X, Settings } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

interface Notification {
  id: string
  type: "order" | "promotion" | "review" | "system" | "health"
  title: string
  message: string
  date: string
  read: boolean
  actionUrl?: string
  actionText?: string
  priority: "low" | "medium" | "high"
}

export function NotificationCenter() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "order",
      title: "Order Delivered",
      message: "Your order #SMH001 has been delivered successfully. Please rate your experience.",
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
      message: "Your order #SMH002 is on its way! Track your package for real-time updates.",
      date: "2024-01-16T09:00:00Z",
      read: false,
      actionUrl: "/account/orders/SMH002",
      actionText: "Track Package",
      priority: "medium",
    },
    {
      id: "3",
      type: "promotion",
      title: "Special Offer: 25% Off",
      message: "Limited time offer on Immunity Boosters! Use code IMMUNE25 at checkout.",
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
      message: "How was your experience with Ashwagandha Capsules? Share your feedback.",
      date: "2024-01-14T12:00:00Z",
      read: true,
      actionUrl: "/product/1/reviews",
      actionText: "Write Review",
      priority: "low",
    },
    {
      id: "5",
      type: "health",
      title: "Health Consultation Available",
      message: "Get personalized Ayurvedic recommendations from our experts. Book your free consultation.",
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
      message: "Please update your health profile to get better product recommendations.",
      date: "2024-01-12T14:00:00Z",
      read: true,
      actionUrl: "/account/profile",
      actionText: "Update Profile",
      priority: "low",
    },
  ])

  const [activeTab, setActiveTab] = useState("all")

  const unreadCount = notifications.filter((n) => !n.read).length

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "order":
        return <Package className="h-4 w-4" />
      case "promotion":
        return <Gift className="h-4 w-4" />
      case "review":
        return <Star className="h-4 w-4" />
      case "system":
        return <Settings className="h-4 w-4" />
      case "health":
        return <AlertCircle className="h-4 w-4" />
      default:
        return <Bell className="h-4 w-4" />
    }
  }

  const getNotificationColor = (type: string, priority: string) => {
    if (priority === "high") return "text-red-600"
    if (priority === "medium") return "text-blue-600"
    return "text-muted-foreground"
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

  const filteredNotifications = notifications.filter((n) => {
    if (activeTab === "all") return true
    if (activeTab === "unread") return !n.read
    return n.type === activeTab
  })

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)

    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${Math.floor(diffInHours)}h ago`
    if (diffInHours < 48) return "Yesterday"
    return date.toLocaleDateString()
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="sm" className="relative bg-transparent">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-red-500">
              {unreadCount > 9 ? "9+" : unreadCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-96 p-0" align="end">
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Notifications</CardTitle>
              <div className="flex items-center space-x-2">
                {unreadCount > 0 && (
                  <Button variant="ghost" size="sm" onClick={markAllAsRead} className="text-xs bg-transparent">
                    Mark all read
                  </Button>
                )}
                <Badge variant="secondary">{unreadCount} new</Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-4 mx-4 mb-4">
                <TabsTrigger value="all" className="text-xs">
                  All
                </TabsTrigger>
                <TabsTrigger value="unread" className="text-xs">
                  Unread
                </TabsTrigger>
                <TabsTrigger value="order" className="text-xs">
                  Orders
                </TabsTrigger>
                <TabsTrigger value="promotion" className="text-xs">
                  Offers
                </TabsTrigger>
              </TabsList>

              <div className="max-h-96 overflow-y-auto">
                {filteredNotifications.length === 0 ? (
                  <div className="p-6 text-center">
                    <Bell className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">No notifications</p>
                  </div>
                ) : (
                  <div className="space-y-1">
                    {filteredNotifications.map((notification) => (
                      <div
                        key={notification.id}
                        className={`p-4 border-b hover:bg-muted/50 transition-colors ${
                          !notification.read ? "bg-blue-50/50" : ""
                        }`}
                      >
                        <div className="flex items-start space-x-3">
                          <div className={`mt-1 ${getNotificationColor(notification.type, notification.priority)}`}>
                            {getNotificationIcon(notification.type)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h4
                                  className={`text-sm font-medium ${!notification.read ? "text-foreground" : "text-muted-foreground"}`}
                                >
                                  {notification.title}
                                </h4>
                                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                                  {notification.message}
                                </p>
                                <div className="flex items-center justify-between mt-2">
                                  <span className="text-xs text-muted-foreground">{formatDate(notification.date)}</span>
                                  {notification.actionUrl && (
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      className="text-xs h-6 px-2 bg-transparent"
                                      onClick={() => markAsRead(notification.id)}
                                    >
                                      {notification.actionText}
                                    </Button>
                                  )}
                                </div>
                              </div>
                              <div className="flex items-center space-x-1 ml-2">
                                {!notification.read && (
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => markAsRead(notification.id)}
                                    className="h-6 w-6 p-0 bg-transparent"
                                  >
                                    <CheckCircle className="h-3 w-3" />
                                  </Button>
                                )}
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => deleteNotification(notification.id)}
                                  className="h-6 w-6 p-0 text-red-500 hover:text-red-700 bg-transparent"
                                >
                                  <X className="h-3 w-3" />
                                </Button>
                              </div>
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
      </PopoverContent>
    </Popover>
  )
}
