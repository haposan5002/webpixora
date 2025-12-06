'use client'

import { useState } from 'react'
import { Header } from '@/components/layout/Header-simple'
import { Footer } from '@/components/layout/Footer'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Camera, Search, Filter, Eye, Grid, List } from 'lucide-react'
import Image from 'next/image'

// Mock portfolio data
const portfolioItems = [
  {
    id: 1,
    title: 'Produk Fashion',
    category: 'fashion',
    client: 'Fashion Store',
    image: '/api/placeholder/400/300',
    description: 'Foto produk fashion untuk e-commerce dengan konsep minimalis modern'
  },
  {
    id: 2,
    title: 'Makanan & Minuman',
    category: 'food',
    client: 'Cafe & Resto',
    image: '/api/placeholder/400/300',
    description: 'Food photography untuk menu restaurant dengan teknik lighting natural'
  },
  {
    id: 3,
    title: 'Produk Elektronik',
    category: 'electronics',
    client: 'Tech Store',
    image: '/api/placeholder/400/300',
    description: 'Product photography untuk gadget dengan fokus pada detail dan fitur'
  },
  {
    id: 4,
    title: 'Kosmetik & Beauty',
    category: 'beauty',
    client: 'Beauty Brand',
    image: '/api/placeholder/400/300',
    description: 'Beauty photography dengan konsep elegant dan luxury'
  },
  {
    id: 5,
    title: 'Aksesoris Fashion',
    category: 'fashion',
    client: 'Accessory Shop',
    image: '/api/placeholder/400/300',
    description: 'Fashion accessories photography dengan background clean'
  },
  {
    id: 6,
    title: 'Produk Kesehatan',
    category: 'health',
    client: 'Health Store',
    image: '/api/placeholder/400/300',
    description: 'Health products photography dengan konsep fresh dan natural'
  },
  {
    id: 7,
    title: 'Furniture & Decor',
    category: 'furniture',
    client: 'Home Decor',
    image: '/api/placeholder/400/300',
    description: 'Interior photography untuk furniture dengan konsep modern minimalis'
  },
  {
    id: 8,
    title: 'Produk Olahraga',
    category: 'sports',
    client: 'Sports Store',
    image: '/api/placeholder/400/300',
    description: 'Sports equipment photography dengan action dan dynamic poses'
  },
  {
    id: 9,
    title: 'Mainan Anak',
    category: 'toys',
    client: 'Toy Store',
    image: '/api/placeholder/400/300',
    description: 'Kids toys photography dengan konsep colorful dan playful'
  }
]

const categories = [
  { value: 'all', label: 'Semua Kategori' },
  { value: 'fashion', label: 'Fashion' },
  { value: 'food', label: 'Makanan & Minuman' },
  { value: 'electronics', label: 'Elektronik' },
  { value: 'beauty', label: 'Kosmetik & Beauty' },
  { value: 'health', label: 'Kesehatan' },
  { value: 'furniture', label: 'Furniture' },
  { value: 'sports', label: 'Olahraga' },
  { value: 'toys', label: 'Mainan' }
]

export default function PortfolioPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [selectedItem, setSelectedItem] = useState<typeof portfolioItems[0] | null>(null)

  const filteredItems = portfolioItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-background to-muted/20">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <Badge variant="secondary">Portofolio</Badge>
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Karya Kami
                </h1>
                <p className="max-w-[900px] text-muted-foreground md:text-xl">
                  Lihat hasil karya foto produk yang telah kami buat untuk berbagai klien dari berbagai industri
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="py-8 bg-background border-b">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Cari portofolio..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-full md:w-64"
                  />
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-full md:w-48">
                    <Filter className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="Pilih Kategori" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.value} value={category.value}>
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Grid/List */}
        <section className="py-12 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="mb-4">
              <p className="text-muted-foreground">
                Menampilkan {filteredItems.length} dari {portfolioItems.length} karya
              </p>
            </div>
            
            {viewMode === 'grid' ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredItems.map((item) => (
                  <Card key={item.id} className="overflow-hidden group cursor-pointer hover:shadow-lg transition-shadow">
                    <div className="relative aspect-video overflow-hidden">
                      <div className="w-full h-full bg-muted flex items-center justify-center">
                        <Camera className="h-12 w-12 text-muted-foreground" />
                      </div>
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => setSelectedItem(item)}
                        >
                          <Eye className="mr-2 h-4 w-4" />
                          Lihat Detail
                        </Button>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="space-y-2">
                        <h3 className="font-semibold">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.client}</p>
                        <Badge variant="secondary" className="text-xs">
                          {categories.find(c => c.value === item.category)?.label}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredItems.map((item) => (
                  <Card key={item.id} className="overflow-hidden">
                    <div className="flex flex-col md:flex-row">
                      <div className="md:w-1/3 aspect-video md:aspect-square">
                        <div className="w-full h-full bg-muted flex items-center justify-center">
                          <Camera className="h-12 w-12 text-muted-foreground" />
                        </div>
                      </div>
                      <CardContent className="p-6 flex-1">
                        <div className="space-y-4">
                          <div>
                            <h3 className="text-xl font-semibold">{item.title}</h3>
                            <p className="text-muted-foreground">{item.client}</p>
                          </div>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                          <div className="flex items-center justify-between">
                            <Badge variant="secondary">
                              {categories.find(c => c.value === item.category)?.label}
                            </Badge>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setSelectedItem(item)}
                            >
                              <Eye className="mr-2 h-4 w-4" />
                              Lihat Detail
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                ))}
              </div>
            )}

            {filteredItems.length === 0 && (
              <div className="text-center py-12">
                <Camera className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">Tidak Ada Hasil</h3>
                <p className="text-muted-foreground">
                  Coba ubah kata kunci pencarian atau filter kategori
                </p>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Tertarik dengan Hasil Kerja Kami?
                </h2>
                <p className="max-w-[600px] text-primary-foreground/80 md:text-xl">
                  Mari diskusikan kebutuhan foto produk Anda dan dapatkan hasil yang sama berkualitasnya
                </p>
              </div>
              <Button size="lg" variant="secondary" asChild>
                <a href="/contact">Hubungi Kami</a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-background rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-bold">{selectedItem.title}</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedItem(null)}
                >
                  ×
                </Button>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                  <Camera className="h-16 w-16 text-muted-foreground" />
                </div>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Klien</h3>
                    <p className="text-muted-foreground">{selectedItem.client}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Kategori</h3>
                    <Badge variant="secondary">
                      {categories.find(c => c.value === selectedItem.category)?.label}
                    </Badge>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Deskripsi</h3>
                    <p className="text-muted-foreground">{selectedItem.description}</p>
                  </div>
                  <Button className="w-full" asChild>
                    <a href="/contact">Pesan Jasa Serupa</a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}