"use client"

import { useState } from "react"
import { MapPin, User, Heart, Menu, X, Globe, LogOut, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { AuthDialog } from "@/components/auth-dialog"
import { SearchDropdown } from "@/components/search-dropdown"
import { NotificationCenter } from "@/components/notification-center"
import { useAuthStore } from "@/lib/auth-store"
import { useWishlistStore } from "@/lib/wishlist-store"
import { useCartStore } from "@/lib/cart-store"
import Link from "next/link"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [selectedLocation, setSelectedLocation] = useState("Chhatrapati Sambhaji Nagar")

  const { user, isAuthenticated, logout } = useAuthStore()
  const { items: wishlistItems } = useWishlistStore()
  const { items: cartItems } = useCartStore()

  const locations = ["Chhatrapati Sambhaji Nagar", "Delhi", "Mumbai", "Bangalore", "Pune"]
  const wishlistCount = wishlistItems.length
  const cartCount = cartItems.length

  const handleLogout = () => {
    logout()
  }

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl">🌿</div>
            <div className="font-bold text-xl text-primary">Swadeshi MedHub</div>
          </Link>

          {/* Location Selector - Hidden on mobile */}
          <div className="hidden md:flex items-center space-x-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-sm">
                  {selectedLocation}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {locations.map((location) => (
                  <DropdownMenuItem key={location} onClick={() => setSelectedLocation(location)}>
                    {location}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <SearchDropdown placeholder="Search for medicines, health conditions..." className="w-full" />
          </div>

          {/* User Navigation */}
          <div className="flex items-center space-x-4">
            {/* Health Tools */}
            <Link href="/tools">
              <Button variant="ghost" size="sm" className="hidden md:flex">
                Health Tools
              </Button>
            </Link>

            {/* Language Toggle */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="hidden md:flex">
                  <Globe className="h-4 w-4 mr-1" />
                  EN
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>English</DropdownMenuItem>
                <DropdownMenuItem>हिंदी</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Notification Center for authenticated users */}
            {isAuthenticated && <NotificationCenter />}

            {/* Account */}
            {isAuthenticated && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="flex items-center space-x-2">
                    <User className="h-4 w-4" />
                    <span className="hidden md:inline text-sm">{user.name.split(" ")[0]}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild>
                    <Link href="/account">My Account</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/account/orders">My Orders</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/account/profile">Profile Settings</Link>
                  </DropdownMenuItem>
                  {/* Notifications link */}
                  <DropdownMenuItem asChild>
                    <Link href="/notifications">Notifications</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <AuthDialog>
                <Button variant="ghost" size="sm">
                  <User className="h-4 w-4" />
                  <span className="hidden md:inline ml-2">Login</span>
                </Button>
              </AuthDialog>
            )}

            {/* Wishlist */}
            <Link href="/wishlist">
              <Button variant="ghost" size="sm" className="relative">
                <Heart className="h-5 w-5" />
                {wishlistCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                    {wishlistCount}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* Cart */}
            <Link href="/cart">
              <Button variant="ghost" size="sm" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                    {cartCount}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* Mobile Menu Toggle */}
            <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border py-4 space-y-4">
            <SearchDropdown placeholder="Search medicines..." className="w-full" />

            {/* Mobile Location */}
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <select className="bg-transparent border-none text-sm">
                {locations.map((location) => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </select>
            </div>

            {/* Mobile Health Tools */}
            <Link href="/tools" onClick={() => setIsMenuOpen(false)}>
              <Button variant="outline" className="w-full bg-transparent">
                Health Tools
              </Button>
            </Link>

            {/* Mobile Auth */}
            {!isAuthenticated && (
              <div className="pt-2">
                <AuthDialog>
                  <Button variant="outline" className="w-full bg-transparent">
                    Login / Register
                  </Button>
                </AuthDialog>
              </div>
            )}

            {/* Mobile Wishlist */}
            <Link href="/wishlist" onClick={() => setIsMenuOpen(false)}>
              <Button variant="outline" className="w-full bg-transparent relative">
                <Heart className="h-5 w-5" />
                {wishlistCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                    {wishlistCount}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* Mobile Cart */}
            <Link href="/cart" onClick={() => setIsMenuOpen(false)}>
              <Button variant="outline" className="w-full bg-transparent relative">
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                    {cartCount}
                  </Badge>
                )}
              </Button>
            </Link>
          </div>
        )}
      </div>
    </header>
  )
}
