export interface AdminUser {
  id: string
  name: string
  email: string
  role: "super_admin" | "admin" | "manager"
  permissions: string[]
  lastLogin: string
  isActive: boolean
}

export interface Order {
  id: string
  userId: string
  customerName: string
  customerEmail: string
  customerPhone: string
  items: Array<{
    productId: string
    productName: string
    quantity: number
    price: number
  }>
  total: number
  status: "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled"
  paymentMethod: string
  paymentStatus: "pending" | "paid" | "failed" | "refunded"
  shippingAddress: {
    street: string
    city: string
    state: string
    pincode: string
  }
  orderDate: string
  estimatedDelivery?: string
  trackingNumber?: string
}

export interface Analytics {
  totalRevenue: number
  totalOrders: number
  totalCustomers: number
  totalProducts: number
  revenueGrowth: number
  orderGrowth: number
  customerGrowth: number
  topSellingProducts: Array<{
    id: string
    name: string
    sales: number
    revenue: number
  }>
  recentOrders: Order[]
  monthlyRevenue: Array<{
    month: string
    revenue: number
    orders: number
  }>
}

// Mock admin user
export const adminUser: AdminUser = {
  id: "admin-1",
  name: "Admin User",
  email: "admin@swadeshimedhub.com",
  role: "super_admin",
  permissions: ["manage_products", "manage_orders", "manage_users", "view_analytics"],
  lastLogin: "2024-01-15T10:30:00Z",
  isActive: true,
}

// Mock orders data
export const orders: Order[] = [
  {
    id: "ORD-001",
    userId: "user-1",
    customerName: "Rajesh Kumar",
    customerEmail: "rajesh@example.com",
    customerPhone: "+91 9876543210",
    items: [
      { productId: "1", productName: "Ashwagandha Powder", quantity: 2, price: 299 },
      { productId: "2", productName: "Triphala Tablets", quantity: 1, price: 199 },
    ],
    total: 797,
    status: "confirmed",
    paymentMethod: "UPI",
    paymentStatus: "paid",
    shippingAddress: {
      street: "123 Main Street",
      city: "Delhi",
      state: "Delhi",
      pincode: "110001",
    },
    orderDate: "2024-01-15T09:30:00Z",
    estimatedDelivery: "2024-01-18T18:00:00Z",
    trackingNumber: "TRK123456789",
  },
  {
    id: "ORD-002",
    userId: "user-2",
    customerName: "Priya Sharma",
    customerEmail: "priya@example.com",
    customerPhone: "+91 9876543211",
    items: [{ productId: "3", productName: "Brahmi Capsules", quantity: 1, price: 349 }],
    total: 349,
    status: "processing",
    paymentMethod: "Card",
    paymentStatus: "paid",
    shippingAddress: {
      street: "456 Park Avenue",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400001",
    },
    orderDate: "2024-01-14T14:20:00Z",
    estimatedDelivery: "2024-01-17T18:00:00Z",
  },
  {
    id: "ORD-003",
    userId: "user-3",
    customerName: "Amit Patel",
    customerEmail: "amit@example.com",
    customerPhone: "+91 9876543212",
    items: [
      { productId: "4", productName: "Turmeric Capsules", quantity: 3, price: 249 },
      { productId: "5", productName: "Neem Oil", quantity: 1, price: 199 },
    ],
    total: 946,
    status: "shipped",
    paymentMethod: "COD",
    paymentStatus: "pending",
    shippingAddress: {
      street: "789 Garden Road",
      city: "Bangalore",
      state: "Karnataka",
      pincode: "560001",
    },
    orderDate: "2024-01-13T11:15:00Z",
    estimatedDelivery: "2024-01-16T18:00:00Z",
    trackingNumber: "TRK987654321",
  },
]

// Mock analytics data
export const analytics: Analytics = {
  totalRevenue: 125000,
  totalOrders: 342,
  totalCustomers: 1250,
  totalProducts: 500,
  revenueGrowth: 12.5,
  orderGrowth: 8.3,
  customerGrowth: 15.2,
  topSellingProducts: [
    { id: "1", name: "Ashwagandha Powder", sales: 156, revenue: 46680 },
    { id: "2", name: "Triphala Tablets", sales: 134, revenue: 26666 },
    { id: "3", name: "Brahmi Capsules", sales: 98, revenue: 34202 },
    { id: "4", name: "Turmeric Capsules", sales: 87, revenue: 21663 },
    { id: "5", name: "Neem Oil", sales: 76, revenue: 15124 },
  ],
  recentOrders: orders.slice(0, 5),
  monthlyRevenue: [
    { month: "Jan", revenue: 125000, orders: 342 },
    { month: "Dec", revenue: 110000, orders: 298 },
    { month: "Nov", revenue: 95000, orders: 267 },
    { month: "Oct", revenue: 88000, orders: 245 },
    { month: "Sep", revenue: 82000, orders: 223 },
    { month: "Aug", revenue: 75000, orders: 201 },
  ],
}
