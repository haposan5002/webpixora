// Mock Supabase client for development
class MockSupabaseClient {
  constructor() {}

  get auth() {
    return {
      getSession: () => Promise.resolve({ data: { session: null }, error: null }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
      signInWithPassword: () => Promise.resolve({ data: { user: null }, error: { message: 'Mock auth - please configure Supabase' } }),
      signUp: () => Promise.resolve({ data: { user: null }, error: { message: 'Mock auth - please configure Supabase' } }),
      signOut: () => Promise.resolve({ error: null }),
      resetPasswordForEmail: () => Promise.resolve({ error: null })
    }
  }

  from(table: string) {
    return {
      select: () => ({
        eq: () => ({
          single: () => Promise.resolve({ data: null, error: { message: 'Mock database - please configure Supabase' } })
        })
      }),
      insert: () => Promise.resolve({ data: null, error: { message: 'Mock database - please configure Supabase' } }),
      update: () => ({
        eq: () => Promise.resolve({ data: null, error: { message: 'Mock database - please configure Supabase' } })
      })
    }
  }
}

const mockClient = new MockSupabaseClient()
export const supabase = mockClient
export const supabaseAdmin = mockClient