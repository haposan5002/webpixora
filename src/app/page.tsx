import { Header } from '@/components/layout/Header-simple'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Camera, CheckCircle, Star, ArrowRight, Package, Users, Award } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 bg-gradient-to-br from-background to-muted/20">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    Foto Produk Profesional untuk
                    <span className="text-primary"> Bisnis Anda</span>
                  </h1>
                  <p className="text-xl text-muted-foreground">
                    Tingkatkan penjualan dengan foto produk berkualitas tinggi yang menarik perhatian pelanggan.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button size="lg" asChild>
                    <Link href="/contact">
                      Pesan Sekarang
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" asChild>
                    <Link href="/portfolio">Lihat Portofolio</Link>
                  </Button>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-primary text-primary" />
                    <span>4.9/5 Rating</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>500+ Klien Puas</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Award className="h-4 w-4" />
                    <span>5+ Tahun Pengalaman</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full"></div>
                  <Camera className="relative h-64 w-64 text-primary" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Packages Section */}
        <section className="py-20 bg-background">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <Badge variant="secondary">Harga Terjangkau</Badge>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Paket Layanan Kami
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl">
                  Pilih paket yang sesuai dengan kebutuhan dan budget bisnis Anda
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
              <Card className="relative overflow-hidden">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="h-5 w-5 text-primary" />
                    Paket Sahabat
                  </CardTitle>
                  <CardDescription>
                    Paket hemat untuk foto produk dengan 6 foto profesional
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-3xl font-bold">Rp 25.000</div>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>6 foto produk profesional</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>Durasi 2 jam</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>Editing dasar</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>File high resolution</span>
                    </li>
                  </ul>
                  <Button className="w-full" asChild>
                    <Link href="/contact?package=sahabat">Pilih Paket</Link>
                  </Button>
                </CardContent>
              </Card>
              
              <Card className="relative overflow-hidden border-primary">
                <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-3 py-1 text-sm font-medium">
                  Populer
                </div>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="h-5 w-5 text-primary" />
                    Paket Hemat
                  </CardTitle>
                  <CardDescription>
                    Paket value untuk foto produk dengan 10 foto profesional
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-3xl font-bold">Rp 35.000</div>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>10 foto produk profesional</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>Durasi 3 jam</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>Editing premium</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>File high resolution</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>Background removal</span>
                    </li>
                  </ul>
                  <Button className="w-full" asChild>
                    <Link href="/contact?package=hemat">Pilih Paket</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Mengapa Memilih Pixora Studio?
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl">
                  Kami berkomitmen memberikan layanan terbaik untuk kebutuhan fotografi produk Anda
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl gap-6 py-12 lg:grid-cols-3">
              <Card className="text-center">
                <CardHeader>
                  <Camera className="mx-auto h-12 w-12 text-primary" />
                  <CardTitle>Peralatan Modern</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Menggunakan kamera dan lighting terkini untuk hasil foto yang tajam dan profesional
                  </p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardHeader>
                  <Users className="mx-auto h-12 w-12 text-primary" />
                  <CardTitle>Tim Profesional</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Fotografer berpengalaman yang memahami kebutuhan foto produk untuk berbagai industri
                  </p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardHeader>
                  <Award className="mx-auto h-12 w-12 text-primary" />
                  <CardTitle>Hasil Berkualitas</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Setiap foto melalui proses editing profesional untuk hasil yang maksimal
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Siap Tingkatkan Penjualan Anda?
                </h2>
                <p className="max-w-[600px] text-primary-foreground/80 md:text-xl">
                  Mari diskusikan kebutuhan foto produk Anda dan dapatkan penawaran terbaik dari kami
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/contact">
                    Hubungi Kami
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
                  <Link href="/portfolio">Lihat Karya Kami</Link>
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