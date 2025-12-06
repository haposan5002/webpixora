'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { User, Session, AuthError } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'
import { Database } from '@/types/database'

type AuthUser = Database['public']['Tables']['users']['Row']

interface AuthContextType {
  user: User | null
  profile: AuthUser | null
  session: Session | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<{ error: AuthError | null }>
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: AuthError | null }>
  signOut: () => Promise<void>
  resetPassword: (email: string) => Promise<{ error: AuthError | null }>
  updateProfile: (updates: Partial<AuthUser>) => Promise<{ error: any }>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<AuthUser | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // For development, just set loading to false
    setLoading(false)
  }, [])

  const signIn = async (email: string, password: string) => {
    // Mock implementation for development
    return { error: null }
  }

  const signUp = async (email: string, password: string, fullName: string) => {
    // Mock implementation for development
    return { error: null }
  }

  const signOut = async () => {
    // Mock implementation for development
  }

  const resetPassword = async (email: string) => {
    // Mock implementation for development
    return { error: null }
  }

  const updateProfile = async (updates: Partial<AuthUser>) => {
    // Mock implementation for development
    return { error: null }
  }

  const value = {
    user,
    profile,
    session,
    loading,
    signIn,
    signUp,
    signOut,
    resetPassword,
    updateProfile,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}