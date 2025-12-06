'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { 
  Settings, 
  Save,
  Bell,
  Mail,
  Lock,
  Palette,
  Globe
} from 'lucide-react'

export default function AdminSettings() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Pengaturan</h1>
          <p className="text-muted-foreground">
            Konfigurasi sistem dan preferensi admin
          </p>
        </div>
        <Button>
          <Save className="mr-2 h-4 w-4" />
          Simpan Perubahan
        </Button>
      </div>

      <div className="grid gap-6">
        {/* General Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              Pengaturan Umum
            </CardTitle>
            <CardDescription>
              Konfigurasi dasar aplikasi
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="siteName">Nama Situs</Label>
                <Input id="siteName" defaultValue="Pixora Studio" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="siteEmail">Email Situs</Label>
                <Input id="siteEmail" defaultValue="hello@pixorastudio.com" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="siteDescription">Deskripsi Situs</Label>
              <Textarea 
                id="siteDescription" 
                defaultValue="Jasa foto produk profesional untuk meningkatkan penjualan online Anda"
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Pengaturan Notifikasi
            </CardTitle>
            <CardDescription>
              Konfigurasi notifikasi email dan sistem
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Notifikasi Pesanan Baru</Label>
                <p className="text-sm text-muted-foreground">
                  Terima notifikasi saat ada pesanan baru
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Notifikasi Customer</Label>
                <p className="text-sm text-muted-foreground">
                  Kirim notifikasi ke customer
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Email Newsletter</Label>
                <p className="text-sm text-muted-foreground">
                  Kirim newsletter ke pelanggan
                </p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        {/* Email Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5" />
              Pengaturan Email
            </CardTitle>
            <CardDescription>
              Konfigurasi SMTP untuk pengiriman email
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="smtpHost">SMTP Host</Label>
                <Input id="smtpHost" placeholder="smtp.gmail.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="smtpPort">SMTP Port</Label>
                <Input id="smtpPort" type="number" placeholder="587" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="smtpUser">Email User</Label>
                <Input id="smtpUser" type="email" placeholder="admin@pixorastudio.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="smtpPassword">Email Password</Label>
                <Input id="smtpPassword" type="password" placeholder="••••••••" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="h-5 w-5" />
              Pengaturan Keamanan
            </CardTitle>
            <CardDescription>
              Konfigurasi keamanan dan akses
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Two-Factor Authentication</Label>
                <p className="text-sm text-muted-foreground">
                  Aktifkan 2FA untuk admin
                </p>
              </div>
              <Switch />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Session Timeout</Label>
                <p className="text-sm text-muted-foreground">
                  Auto logout setelah 30 menit
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="space-y-2">
              <Label htmlFor="allowedIPs">Allowed IP Addresses</Label>
              <Textarea 
                id="allowedIPs" 
                placeholder="192.168.1.1&#10;10.0.0.1"
                rows={3}
              />
              <p className="text-sm text-muted-foreground">
                Kosongkan untuk mengizinkan semua IP
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Appearance Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-5 w-5" />
              Pengaturan Tampilan
            </CardTitle>
            <CardDescription>
              Konfigurasi tema dan tampilan
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Dark Mode</Label>
                <p className="text-sm text-muted-foreground">
                  Aktifkan tema gelap
                </p>
              </div>
              <Switch />
            </div>
            <div className="space-y-2">
              <Label htmlFor="primaryColor">Warna Primer</Label>
              <Input id="primaryColor" type="color" defaultValue="#000000" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="logoUpload">Upload Logo</Label>
              <Input id="logoUpload" type="file" accept="image/*" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}