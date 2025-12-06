'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  Download, 
  TrendingUp, 
  DollarSign, 
  Users, 
  ShoppingBag,
  Calendar,
  FileText
} from 'lucide-react'

const orders = [
  {
    id: 1,
    orderNumber: 'ORD20240115001',
    customerName: 'Budi Santoso',
    packageName: 'Paket Hemat',
    amount: 35000,
    status: 'pending',
    createdAt: '2024-01-15'
  },
  {
    id: 2,
    orderNumber: 'ORD20240115002',
    customerName: 'Siti Nurhaliza',
    packageName: 'Paket Sahabat',
    amount: 25000,
    status: 'confirmed',
    createdAt: '2024-01-15'
  },
  {
    id: 3,
    orderNumber: 'ORD20240114001',
    customerName: 'Ahmad Wijaya',
    packageName: 'Paket Hemat',
    amount: 35000,
    status: 'completed',
    createdAt: '2024-01-14'
  }
]

const totalOrders = orders.length
const totalRevenue = orders.reduce((sum, order) => sum + order.amount, 0)
const averageOrderValue = Math.round(totalRevenue / totalOrders)

export default function AdminReports() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Laporan & Analytics</h1>
          <p className="text-muted-foreground">
            Laporan lengkap performa bisnis Pixora Studio
          </p>
        </div>
      </div>

      {/* Statistics Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Pesanan</CardTitle>
            <ShoppingBag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalOrders}</div>
            <p className="text-xs text-muted-foreground">
              +2 dari bulan lalu
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Rp {totalRevenue.toLocaleString('id-ID')}</div>
            <p className="text-xs text-muted-foreground">
              +15% dari bulan lalu
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rata-rata Pesanan</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Rp {averageOrderValue.toLocaleString('id-ID')}</div>
            <p className="text-xs text-muted-foreground">
              Per transaksi
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">85%</div>
            <p className="text-xs text-muted-foreground">
              +5% dari bulan lalu
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Export Reports */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download className="h-5 w-5" />
              Export Laporan
            </CardTitle>
            <CardDescription>
              Download laporan dalam berbagai format
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full justify-start">
              <FileText className="mr-2 h-4 w-4" />
              Export Pesanan (CSV)
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <FileText className="mr-2 h-4 w-4" />
              Export Pengguna (CSV)
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <FileText className="mr-2 h-4 w-4" />
              Export Laporan Keuangan (CSV)
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <FileText className="mr-2 h-4 w-4" />
              Export Laporan Bulanan (PDF)
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Laporan Periode
            </CardTitle>
            <CardDescription>
              Pilih periode untuk laporan kustom
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Dari Tanggal</label>
                <input 
                  type="date" 
                  className="w-full mt-1 px-3 py-2 border border-input bg-background text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Sampai Tanggal</label>
                <input 
                  type="date" 
                  className="w-full mt-1 px-3 py-2 border border-input bg-background text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                />
              </div>
            </div>
            <Button className="w-full">
              <Download className="mr-2 h-4 w-4" />
              Generate Laporan
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Orders Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Ringkasan Pesanan Terbaru</CardTitle>
          <CardDescription>
            5 pesanan terakhir yang masuk
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {orders.slice(0, 5).map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">{order.orderNumber}</p>
                  <p className="text-sm text-muted-foreground">{order.customerName}</p>
                  <p className="text-sm text-muted-foreground">{order.packageName}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold">Rp {order.amount.toLocaleString('id-ID')}</p>
                  <p className="text-sm text-muted-foreground">{order.createdAt}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}