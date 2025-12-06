import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(req: NextRequest) {
  // Skip middleware in development with mock config
  const isDevelopment = process.env.NODE_ENV === 'development'
  const hasValidSupabase = process.env.NEXT_PUBLIC_SUPABASE_URL && 
                           !process.env.NEXT_PUBLIC_SUPABASE_URL.includes('mock')

  if (isDevelopment && !hasValidSupabase) {
    // In development with mock config, allow all routes
    return NextResponse.next()
  }

  // For production or when Supabase is configured, implement proper auth
  const protectedRoutes = ['/dashboard', '/profile', '/orders']
  const adminRoutes = ['/admin', '/admin/']

  const isProtectedRoute = protectedRoutes.some(route => 
    req.nextUrl.pathname.startsWith(route)
  )
  
  const isAdminRoute = adminRoutes.some(route => 
    req.nextUrl.pathname.startsWith(route)
  )

  // For now, redirect to login for protected routes in production
  if ((isProtectedRoute || isAdminRoute) && hasValidSupabase) {
    const redirectUrl = new URL('/login', req.url)
    redirectUrl.searchParams.set('redirectTo', req.nextUrl.pathname)
    return NextResponse.redirect(redirectUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/admin/:path*',
    '/profile/:path*',
    '/orders/:path*',
  ],
}