import { createClient } from '@supabase/supabase-js'

// Mock Supabase configuration for development
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://mock.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'mock-anon-key'
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'mock-service-key'

// Mock client for development
const createMockClient = () => {
  const mockQueryBuilder = {
    select: () => mockQueryBuilder,
    insert: () => Promise.resolve({ data: null, error: null }),
    update: () => mockQueryBuilder,
    delete: () => Promise.resolve({ data: null, error: null }),
    eq: () => mockQueryBuilder,
    single: () => Promise.resolve({ data: null, error: null }),
    order: () => mockQueryBuilder,
    then: (resolve: any) => resolve({ data: [], error: null })
  }

  return {
    auth: {
      getSession: () => Promise.resolve({ data: { session: null }, error: null }),
      getUser: () => Promise.resolve({ data: { user: null }, error: null }),
      signInWithPassword: () => Promise.resolve({ data: { user: null, session: null }, error: null }),
      signUp: () => Promise.resolve({ data: { user: null, session: null }, error: null }),
      signOut: () => Promise.resolve({ error: null }),
      resetPasswordForEmail: () => Promise.resolve({ error: null }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } })
    },
    from: () => mockQueryBuilder,
    storage: {
      from: () => ({
        upload: () => Promise.resolve({ data: null, error: null }),
        getPublicUrl: () => ({ data: { publicUrl: '' } })
      })
    }
  }
}

// Check if we should use mock client
const isDevelopment = process.env.NODE_ENV === 'development'
const hasValidConfig = supabaseUrl && !supabaseUrl.includes('mock') && supabaseAnonKey && !supabaseAnonKey.includes('mock')

// Use real client if we have valid config, otherwise use mock
export const supabase = hasValidConfig && !isDevelopment 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : createMockClient()

export const supabaseAdmin = hasValidConfig && !isDevelopment
  ? createClient(supabaseUrl, serviceRoleKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    })
  : createMockClient()