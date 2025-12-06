import { Header } from '@/components/layout/Header-simple'
import { Footer } from '@/components/layout/Footer'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Camera, Users, Award, Target, Heart, Lightbulb } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-background to-muted/20">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <Badge variant="secondary">Tentang Kami</Badge>
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Pixora Studio
                </h1>
                <p className="max-w-[900px] text-muted-foreground md:text-xl">
                  Studio foto profesional yang berdedikasi untuk menghasilkan gambar produk berkualitas tinggi 
                  yang membantu bisnis Anda tampil menonjol di pasar digital.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 bg-background">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold tracking-tighter">Cerita Kami</h2>
                  <p className="text-muted-foreground">
                    Pixora Studio didirikan pada tahun 2019 dengan visi sederhana: memberikan akses 
                    fotografi produk berkualitas tinggi untuk bisnis dari segala ukuran. Kami percaya bahwa 
                    setiap produk berh mendapatkan visualisasi terbaik untuk menarik perhatian pelanggan.
                  </p>
                  <p className="text-muted-foreground">
                    Selama lebih dari 5 tahun, kami telah melayani ratusan klien dari berbagai industri, 
                    mulai dari UMKM lokal hingga brand nasional. Setiap proyek adalah kesempatan bagi kami 
                    untuk membantu bisnis mencapai tujuan visual mereka.
                  </p>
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

        {/* Mission & Vision */}
        <section className="py-20 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="p-6">
                <CardContent className="space-y-4 pt-6">
                  <div className="flex items-center space-x-2">
                    <Target className="h-8 w-8 text-primary" />
                    <h3 className="text-2xl font-bold">Misi Kami</h3>
                  </div>
                  <p className="text-muted-foreground">
                    Menyediakan layanan fotografi produk yang berkualitas tinggi dengan harga terjangkau, 
                    membantu bisnis meningkatkan daya tarik visual dan mencapai kesuksesan di era digital.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="p-6">
                <CardContent className="space-y-4 pt-6">
                  <div className="flex items-center space-x-2">
                    <Lightbulb className="h-8 w-8 text-primary" />
                    <h3 className="text-2xl font-bold">Visi Kami</h3>
                  </div>
                  <p className="text-muted-foreground">
                    Menjadi studio foto produk terpercaya di Indonesia yang menjadi pilihan utama 
                    bagi bisnis yang menginginkan kualitas visual profesional untuk meningkatkan penjualan.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-background">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Nilai-Nilai Kami
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl">
                  Prinsip yang memandu setiap langkah kami dalam melayani klien
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl gap-6 py-12 lg:grid-cols-3">
              <Card className="text-center p-6">
                <CardContent className="space-y-4 pt-6">
                  <Heart className="mx-auto h-12 w-12 text-primary" />
                  <h3 className="text-xl font-bold">Passion</h3>
                  <p className="text-muted-foreground">
                    Kami sangat mencintai seni fotografi dan berkomitmen untuk menghasilkan karya terbaik 
                    untuk setiap klien.
                  </p>
                </CardContent>
              </Card>
              <Card className="text-center p-6">
                <CardContent className="space-y-4 pt-6">
                  <Users className="mx-auto h-12 w-12 text-primary" />
                  <h3 className="text-xl font-bold">Kolaborasi</h3>
                  <p className="text-muted-foreground">
                    Kami bekerja sama dengan klien sebagai mitra untuk memahami kebutuhan dan mencapai 
                    hasil yang diinginkan.
                  </p>
                </CardContent>
              </Card>
              <Card className="text-center p-6">
                <CardContent className="space-y-4 pt-6">
                  <Award className="mx-auto h-12 w-12 text-primary" />
                  <h3 className="text-xl font-bold">Kualitas</h3>
                  <p className="text-muted-foreground">
                    Standar kualitas tinggi adalah jaminan kami dalam setiap proyek fotografi yang kami kerjakan.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 text-center lg:grid-cols-4">
              <div className="space-y-2">
                <div className="text-4xl font-bold">500+</div>
                <div className="text-primary-foreground/80">Klien Puas</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold">10,000+</div>
                <div className="text-primary-foreground/80">Foto Produk</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold">5+</div>
                <div className="text-primary-foreground/80">Tahun Pengalaman</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold">4.9/5</div>
                <div className="text-primary-foreground/80">Rating Kepuasan</div>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Tim Profesional Kami
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl">
                  Berdedikasi untuk memberikan hasil terbaik untuk setiap proyek
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl gap-6 py-12 lg:grid-cols-3">
              <Card className="text-center p-6">
                <CardContent className="space-y-4 pt-6">
                  <div className="mx-auto h-24 w-24 rounded-full bg-muted flex items-center justify-center">
                    <Camera className="h-12 w-12 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold">Ahmad Photography</h3>
                  <p className="text-muted-foreground">Lead Photographer</p>
                  <p className="text-sm text-muted-foreground">
                    10+ tahun pengalaman dalam fotografi produk dan komersial
                  </p>
                </CardContent>
              </Card>
              <Card className="text-center p-6">
                <CardContent className="space-y-4 pt-6">
                  <div className="mx-auto h-24 w-24 rounded-full bg-muted flex items-center justify-center">
                    <Camera className="h-12 w-12 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold">Sarah Creative</h3>
                  <p className="text-muted-foreground">Creative Director</p>
                  <p className="text-sm text-muted-foreground">
                    Spesialis dalam konsep visual dan arahan kreatif
                  </p>
                </CardContent>
              </Card>
              <Card className="text-center p-6">
                <CardContent className="space-y-4 pt-6">
                  <div className="mx-auto h-24 w-24 rounded-full bg-muted flex items-center justify-center">
                    <Camera className="h-12 w-12 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold">Budi Editor</h3>
                  <p className="text-muted-foreground">Photo Editor</p>
                  <p className="text-sm text-muted-foreground">
                    Ahli dalam editing dan retouch foto produk
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}