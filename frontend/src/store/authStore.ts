'use client'

import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import Cookies from 'js-cookie'
import { api } from '@/lib/api'

export interface User {
  id: string
  username: string
  email: string
  phone: string
  firstName?: string
  lastName?: string
  role: 'student' | 'teacher' | 'mentor' | 'admin'
  status: 'pending' | 'active' | 'suspended' | 'inactive'
  disabilityType?: string
  accessibilityNeeds?: Record<string, any>
  avatarUrl?: string
  bio?: string
  emailVerified: boolean
  phoneVerified: boolean
  lastLoginAt?: string
  createdAt: string
}

export interface LoginData {
  usernameOrEmailOrPhone: string
  password: string
}

export interface RegisterData {
  username: string
  email: string
  phone: string
  password: string
  firstName: string
  lastName: string
  role?: 'student' | 'teacher' | 'mentor'
  disabilityType?: string
  accessibilityNeeds?: Record<string, any>
}

interface AuthState {
  user: User | null
  accessToken: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  
  // Actions
  login: (data: LoginData) => Promise<void>
  register: (data: RegisterData) => Promise<void>
  logout: () => void
  clearError: () => void
  setLoading: (loading: boolean) => void
  refreshToken: () => Promise<void>
  updateUser: (userData: Partial<User>) => void
  checkAuthStatus: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (data: LoginData) => {
        try {
          set({ isLoading: true, error: null })

          const response = await api.post('/auth/login', data)
          const { user, accessToken } = response.data

          // Store token in cookies (httpOnly would be better in production)
          Cookies.set('accessToken', accessToken, { 
            expires: 7, // 7 days
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax'
          })

          set({
            user,
            accessToken,
            isAuthenticated: true,
            isLoading: false,
            error: null
          })

        } catch (error: any) {
          const errorMessage = error.response?.data?.message || 'Login failed'
          set({
            isLoading: false,
            error: errorMessage,
            user: null,
            accessToken: null,
            isAuthenticated: false
          })
          throw new Error(errorMessage)
        }
      },

      register: async (data: RegisterData) => {
        try {
          set({ isLoading: true, error: null })

          const response = await api.post('/auth/register', {
            ...data,
            role: data.role || 'student'
          })

          const { user, accessToken } = response.data

          // Store token in cookies
          Cookies.set('accessToken', accessToken, { 
            expires: 7,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax'
          })

          set({
            user,
            accessToken,
            isAuthenticated: true,
            isLoading: false,
            error: null
          })

        } catch (error: any) {
          const errorMessage = error.response?.data?.message || 'Registration failed'
          set({
            isLoading: false,
            error: errorMessage,
            user: null,
            accessToken: null,
            isAuthenticated: false
          })
          throw new Error(errorMessage)
        }
      },

      logout: () => {
        // Clear token from cookies
        Cookies.remove('accessToken')
        
        set({
          user: null,
          accessToken: null,
          isAuthenticated: false,
          error: null
        })
      },

      clearError: () => {
        set({ error: null })
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading })
      },

      refreshToken: async () => {
        try {
          const { accessToken } = get()
          
          if (!accessToken) {
            throw new Error('No token available')
          }

          const response = await api.post('/auth/refresh', {}, {
            headers: {
              Authorization: `Bearer ${accessToken}`
            }
          })

          const { accessToken: newToken } = response.data

          // Update token in cookies
          Cookies.set('accessToken', newToken, { 
            expires: 7,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax'
          })

          set({ accessToken: newToken })

        } catch (error) {
          // If refresh fails, logout user
          get().logout()
          throw error
        }
      },

      updateUser: (userData: Partial<User>) => {
        const { user } = get()
        if (user) {
          set({
            user: { ...user, ...userData }
          })
        }
      },

      checkAuthStatus: () => {
        const token = Cookies.get('accessToken')
        const { user } = get()
        
        if (token && user) {
          set({
            accessToken: token,
            isAuthenticated: true
          })
        } else {
          set({
            user: null,
            accessToken: null,
            isAuthenticated: false
          })
        }
      }
    }),
    {
      name: 'auth-store',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        // Don't persist sensitive data like tokens
      }),
    }
  )
)

// Initialize auth status on store creation
if (typeof window !== 'undefined') {
  useAuthStore.getState().checkAuthStatus()
}