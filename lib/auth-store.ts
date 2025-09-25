"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface User {
  id: string
  email: string
  name: string
  phone: string
  dateOfBirth?: string
  gender?: "male" | "female" | "other"
  address?: {
    street: string
    city: string
    state: string
    pincode: string
    landmark?: string
  }
  preferences?: {
    language: "en" | "hi"
    notifications: boolean
    newsletter: boolean
  }
  createdAt: Date
  lastLogin: Date
}

interface AuthStore {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (userData: {
    name: string
    email: string
    phone: string
    password: string
    dateOfBirth?: string
    gender?: "male" | "female" | "other"
  }) => Promise<boolean>
  logout: () => void
  updateProfile: (updates: Partial<User>) => void
  resetPassword: (email: string) => Promise<boolean>
}

// Mock user database - in a real app, this would be handled by a backend
const mockUsers: Array<User & { password: string }> = [
  {
    id: "1",
    email: "demo@swadeshimedhub.com",
    password: "demo123",
    name: "Demo User",
    phone: "+91-9876543210",
    dateOfBirth: "1990-01-01",
    gender: "male",
    address: {
      street: "123 Demo Street",
      city: "Chhatrapati Sambhaji Nagar",
      state: "Maharashtra",
      pincode: "431001",
      landmark: "Near Metro Station",
    },
    preferences: {
      language: "en",
      notifications: true,
      newsletter: true,
    },
    createdAt: new Date("2024-01-01"),
    lastLogin: new Date(),
  },
]

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true })

        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 1000))

        const user = mockUsers.find((u) => u.email === email && u.password === password)

        if (user) {
          const { password: _, ...userWithoutPassword } = user
          const updatedUser = { ...userWithoutPassword, lastLogin: new Date() }

          set({
            user: updatedUser,
            isAuthenticated: true,
            isLoading: false,
          })
          return true
        } else {
          set({ isLoading: false })
          return false
        }
      },

      register: async (userData) => {
        set({ isLoading: true })

        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // Check if user already exists
        const existingUser = mockUsers.find((u) => u.email === userData.email)
        if (existingUser) {
          set({ isLoading: false })
          return false
        }

        // Create new user
        const newUser: User & { password: string } = {
          id: Math.random().toString(36).substr(2, 9),
          email: userData.email,
          password: userData.password,
          name: userData.name,
          phone: userData.phone,
          dateOfBirth: userData.dateOfBirth,
          gender: userData.gender,
          preferences: {
            language: "en",
            notifications: true,
            newsletter: false,
          },
          createdAt: new Date(),
          lastLogin: new Date(),
        }

        mockUsers.push(newUser)

        const { password: _, ...userWithoutPassword } = newUser
        set({
          user: userWithoutPassword,
          isAuthenticated: true,
          isLoading: false,
        })
        return true
      },

      logout: () => {
        set({ user: null, isAuthenticated: false })
      },

      updateProfile: (updates) => {
        const currentUser = get().user
        if (currentUser) {
          const updatedUser = { ...currentUser, ...updates }
          set({ user: updatedUser })

          // Update in mock database
          const userIndex = mockUsers.findIndex((u) => u.id === currentUser.id)
          if (userIndex !== -1) {
            mockUsers[userIndex] = { ...mockUsers[userIndex], ...updates }
          }
        }
      },

      resetPassword: async (email: string) => {
        set({ isLoading: true })

        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 1000))

        const user = mockUsers.find((u) => u.email === email)
        set({ isLoading: false })

        return !!user
      },
    }),
    {
      name: "swadeshi-auth-storage",
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
)
