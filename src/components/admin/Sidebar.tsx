'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  Users, 
  Settings, 
  FileText,
  Camera,
  BarChart3,
  LogOut
} from 'lucide-react'

const navigation = [
  {
    name: 'Dashboard',
    href: '/admin',
    icon: LayoutDashboard,
  },
  {
    name: 'Pesanan',
    href: '/admin/orders',
    icon: ShoppingCart,
  },
  {
    name: 'Paket',
    href: '/admin/packages',
    icon: Package,
  },
  {
    name: 'Pengguna',
    href: '/admin/users',
    icon: Users,
  },
  {
    name: 'Portfolio',
    href: '/admin/portfolio',
    icon: Camera,
  },
  {
    name: 'Blog',
    href: '/admin/blog',
    icon: FileText,
  },
  {
    name: 'Laporan',
    href: '/admin/reports',
    icon: BarChart3,
  },
  {
    name: 'Settings',
    href: '/admin/settings',
    icon: Settings,
  },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="w-64 bg-white shadow-lg">
      <div className="flex items-center h-16 px-6 border-b">
        <Camera className="h-8 w-8 text-primary mr-3" />
        <div>
          <h1 className="text-lg font-bold text-gray-900">Pixora</h1>
          <p className="text-xs text-gray-500">Admin Panel</p>
        </div>
      </div>
      
      <nav className="mt-6 px-3">
        <div className="space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href || 
                           (item.href !== '/admin' && pathname.startsWith(item.href))
            
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors',
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                )}
              >
                <item.icon className="mr-3 h-4 w-4" />
                {item.name}
              </Link>
            )
          })}
        </div>
      </nav>

      <div className="absolute bottom-0 w-full p-3 border-t">
        <Link
          href="/"
          className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 rounded-md hover:text-gray-900 hover:bg-gray-100 transition-colors"
        >
          <LogOut className="mr-3 h-4 w-4" />
          Kembali ke Website
        </Link>
      </div>
    </div>
  )
}