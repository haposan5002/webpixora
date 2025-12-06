'use client'

import { useState } from 'react'
import { Header } from '@/components/layout/Header-simple'
import { Footer } from '@/components/layout/Footer'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Calendar, Clock, User, Search, ArrowRight, BookOpen } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

// Mock blog data
const blogPosts = [
  {
    id: 1,
    title: 'Tips Foto Produk yang Menarik',
    slug: 'tips-foto-produk-yang-menarik',
    excerpt: 'Pelajari cara menghasilkan foto produk yang menarik perhatian pelanggan dengan teknik-teknik profesional.',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    featuredImage: '/api/placeholder/800/400',
    author: 'Tim Pixora Studio',
    publishedAt: '2024-01-15',
    readTime: '5 min read',
    category: 'tips',
    tags: ['fotografi', 'produk', 'tips']
  },
  {
    id: 2,
    title: 'Tren Fotografi Produk 2024',
    slug: 'tren-fotografi-produk-2024',
    excerpt: 'Update tren terbaru dalam dunia fotografi produk yang bisa Anda terapkan untuk bisnis Anda.',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    featuredImage: '/api/placeholder/800/400',
    author: 'Sarah Creative',
    publishedAt: '2024-01-10',
    readTime: '7 min read',
    category: 'trends',
    tags: ['tren', '2024', 'fotografi']
  },
  {
    id: 3,
    title: 'Lighting Dasar untuk Foto Produk',
    slug: 'lighting-dasar-untuk-foto-produk',
    excerpt: 'Panduan lengkap tentang teknik lighting yang tepat untuk menghasilkan foto produk yang sempurna.',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    featuredImage: '/api/placeholder/800/400',
    author: 'Ahmad Photography',
    publishedAt: '2024-01-05',
    readTime: '10 min read',
    category: 'tutorial',
    tags: ['lighting', 'tutorial', 'teknik']
  },
  {
    id: 4,
    title: 'Memilih Kamera untuk Foto Produk',
    slug: 'memilih-kamera-untuk-foto-produk',
    excerpt: 'Tips memilih kamera yang tepat untuk kebutuhan fotografi produk sesuai budget dan kebutuhan.',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    featuredImage: '/api/placeholder/800/400',
    author: 'Tim Pixora Studio',
    publishedAt: '2023-12-28',
    readTime: '8 min read',
    category: 'equipment',
    tags: ['kamera', 'equipment', 'review']
  },
  {
    id: 5,
    title: 'Editing Foto Produk untuk E-commerce',
    slug: 'editing-foto-produk-untuk-e-commerce',
    excerpt: 'Teknik editing foto produk khusus untuk platform e-commerce agar lebih menarik dan konversi tinggi.',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    featuredImage: '/api/placeholder/800/400',
    author: 'Budi Editor',
    publishedAt: '2023-12-20',
    readTime: '12 min read',
    category: 'editing',
    tags: ['editing', 'e-commerce', 'photoshop']
  },
  {
    id: 6,
    title: 'Komposisi dalam Foto Produk',
    slug: 'komposisi-dalam-foto-produk',
    excerpt: 'Memahami prinsip komposisi yang baik untuk menghasilkan foto produk yang seimbang dan menarik.',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    featuredImage: '/api/placeholder/800/400',
    author: 'Tim Pixora Studio',
    publishedAt: '2023-12-15',
    readTime: '6 min read',
    category: 'technique',
    tags: ['komposisi', 'teknik', 'seni']
  }
]

const categories = [
  { value: 'all', label: 'Semua Kategori' },
  { value: 'tips', label: 'Tips' },
  { value: 'trends', label: 'Tren' },
  { value: 'tutorial', label: 'Tutorial' },
  { value: 'equipment', label: 'Peralatan' },
  { value: 'editing', label: 'Editing' },
  { value: 'technique', label: 'Teknik' }
]

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  return (
    <div className="min-h-screen">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-background to-muted/20">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <Badge variant="secondary">Blog</Badge>
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Artikel & Tips
                </h1>
                <p className="max-w-[900px] text-muted-foreground md:text-xl">
                  Pelajari tips, tren, dan teknik fotografi produk dari tim profesional kami
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Search and Filter */}
        <section className="py-8 bg-background border-b">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Cari artikel..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-full md:w-64"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category.value}
                    variant={selectedCategory === category.value ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedCategory(category.value)}
                  >
                    {category.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="py-12 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="mb-4">
              <p className="text-muted-foreground">
                Menampilkan {filteredPosts.length} dari {blogPosts.length} artikel
              </p>
            </div>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map((post) => (
                <Card key={post.id} className="overflow-hidden group hover:shadow-lg transition-shadow">
                  <div className="relative aspect-video overflow-hidden">
                    <div className="w-full h-full bg-muted flex items-center justify-center">
                      <BookOpen className="h-12 w-12 text-muted-foreground" />
                    </div>
                  </div>
                  <CardHeader>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(post.publishedAt)}</span>
                      <Clock className="h-4 w-4 ml-2" />
                      <span>{post.readTime}</span>
                    </div>
                    <CardTitle className="line-clamp-2 group-hover:text-primary transition-colors">
                      {post.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-3">
                      {post.excerpt}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <User className="h-4 w-4" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {post.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <Button asChild className="w-full">
                        <Link href={`/blog/${post.slug}`}>
                          Baca Selengkapnya
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredPosts.length === 0 && (
              <div className="text-center py-12">
                <BookOpen className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">Tidak Ada Artikel</h3>
                <p className="text-muted-foreground">
                  Coba ubah kata kunci pencarian atau kategori
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Subscribe Newsletter
                </h2>
                <p className="max-w-[600px] text-primary-foreground/80 md:text-xl">
                  Dapatkan tips dan tren terbaru tentang fotografi produk langsung di inbox Anda
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row w-full max-w-md">
                <Input
                  placeholder="Email Anda"
                  className="bg-background text-foreground"
                />
                <Button variant="secondary" className="w-full min-[400px]:w-auto">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}