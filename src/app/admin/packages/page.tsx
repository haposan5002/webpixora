'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Plus, Edit, Trash2, Package, Eye } from 'lucide-react'

const packages = [
  {
    id: 1,
    name: 'Paket Sahabat',
    description: 'Paket hemat untuk foto produk dengan 6 foto profesional',
    price: 25000,
    photoCount: 6,
    durationHours: 2,
    isActive: true,
    features: ['6 foto profesional', 'Editing standar', 'Durasi 2 jam', 'Background studio']
  },
  {
    id: 2,
    name: 'Paket Hemat',
    description: 'Paket value untuk foto produk dengan 10 foto profesional',
    price: 35000,
    photoCount: 10,
    durationHours: 3,
    isActive: true,
    features: ['10 foto profesional', 'Editing premium', 'Durasi 3 jam', 'Background + props']
  }
]

export default function AdminPackages() {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [editingPackage, setEditingPackage] = useState<any>(null)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Manajemen Paket</h1>
          <p className="text-muted-foreground">
            Kelola paket layanan yang tersedia untuk customer
          </p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Tambah Paket
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Tambah Paket Baru</DialogTitle>
              <DialogDescription>
                Buat paket layanan baru untuk ditawarkan kepada customer
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nama Paket</Label>
                  <Input id="name" placeholder="Paket Premium" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="price">Harga (Rp)</Label>
                  <Input id="price" type="number" placeholder="50000" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Deskripsi</Label>
                <Textarea id="description" placeholder="Deskripsi paket..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="photoCount">Jumlah Foto</Label>
                  <Input id="photoCount" type="number" placeholder="15" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="duration">Durasi (jam)</Label>
                  <Input id="duration" type="number" placeholder="4" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="features">Fitur (satu per baris)</Label>
                <Textarea 
                  id="features" 
                  placeholder="15 foto profesional&#10;Editing premium&#10;Durasi 4 jam&#10;Background + props&#10;Revisi 2x"
                  rows={5}
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                Batal
              </Button>
              <Button onClick={() => setIsCreateDialogOpen(false)}>
                Simpan Paket
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {packages.map((pkg) => (
          <Card key={pkg.id} className="relative">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-lg">{pkg.name}</CardTitle>
                  <CardDescription>{pkg.description}</CardDescription>
                </div>
                <Badge variant={pkg.isActive ? 'default' : 'secondary'}>
                  {pkg.isActive ? 'Aktif' : 'Non-aktif'}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Harga:</span>
                  <span className="font-bold text-lg">Rp {pkg.price.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Jumlah Foto:</span>
                  <span>{pkg.photoCount} foto</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Durasi:</span>
                  <span>{pkg.durationHours} jam</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <h4 className="text-sm font-medium">Fitur:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {pkg.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Eye className="mr-2 h-4 w-4" />
                  Preview
                </Button>
                <Button variant="outline" size="sm">
                  <Edit className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Daftar Paket</CardTitle>
          <CardDescription>Daftar lengkap semua paket yang tersedia</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nama Paket</TableHead>
                <TableHead>Harga</TableHead>
                <TableHead>Jumlah Foto</TableHead>
                <TableHead>Durasi</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {packages.map((pkg) => (
                <TableRow key={pkg.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{pkg.name}</p>
                      <p className="text-sm text-muted-foreground">{pkg.description}</p>
                    </div>
                  </TableCell>
                  <TableCell>Rp {pkg.price.toLocaleString('id-ID')}</TableCell>
                  <TableCell>{pkg.photoCount}</TableCell>
                  <TableCell>{pkg.durationHours} jam</TableCell>
                  <TableCell>
                    <Badge variant={pkg.isActive ? 'default' : 'secondary'}>
                      {pkg.isActive ? 'Aktif' : 'Non-aktif'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}