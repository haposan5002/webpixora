'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { CalendarIcon, Send, Camera, Package, Clock, Star } from 'lucide-react'
import { format } from 'date-fns'
import { id } from 'date-fns/locale'

const packages = [
  {
    id: 'paket-sahabat',
    name: 'Paket Sahabat',
    description: 'Paket hemat untuk foto produk dengan 6 foto profesional',
    price: 25000,
    photoCount: 6,
    durationHours: 2,
    features: ['6 foto profesional', 'Editing standar', 'Durasi 2 jam', 'Background studio']
  },
  {
    id: 'paket-hemat',
    name: 'Paket Hemat',
    description: 'Paket value untuk foto produk dengan 10 foto profesional',
    price: 35000,
    photoCount: 10,
    durationHours: 3,
    features: ['10 foto profesional', 'Editing premium', 'Durasi 3 jam', 'Background + props']
  }
]

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    packageId: '',
    sessionDate: undefined as Date | undefined,
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Create WhatsApp message
    const selectedPackage = packages.find(pkg => pkg.id === formData.packageId)
    const message = `
Halo Pixora Studio! Saya ingin memesan jasa foto produk:

📝 *Detail Pemesanan:*
• Nama: ${formData.name}
• Email: ${formData.email}
• Telepon: ${formData.phone}
• Paket: ${selectedPackage?.name}
• Tanggal Sesi: ${formData.sessionDate ? format(formData.sessionDate, 'PPP', { locale: id }) : 'Dibicarakan'}
• Pesan: ${formData.message}

💰 *Total Harga: Rp ${selectedPackage?.price.toLocaleString('id-ID')}*

Mohon konfirmasi ketersediaan dan informasi selanjutnya. Terima kasih!
    `.trim()

    // Open WhatsApp
    const whatsappUrl = `https://wa.me/628123456789?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')

    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-primary/5">
        <div className="container py-16">
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-8">
              <div className="mx-auto w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Send className="h-10 w-10 text-primary" />
              </div>
              <h1 className="text-4xl font-bold mb-4">Pesan Terkirim!</h1>
              <p className="text-xl text-muted-foreground mb-8">
                Terima kasih telah menghubungi Pixora Studio! Pesan Anda telah kami terima melalui WhatsApp.
              </p>
              <p className="text-muted-foreground mb-8">
                Tim kami akan segera menghubungi Anda untuk konfirmasi dan detail selanjutnya.
              </p>
              <Button 
                size="lg" 
                onClick={() => setIsSubmitted(false)}
                className="bg-primary hover:bg-primary/90"
              >
                Buat Pesanan Baru
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-primary/5">
      <div className="container py-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Pesan Jasa Foto
              <span className="text-primary"> Produk</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Pilih paket yang sesuai dengan kebutuhan bisnis Anda dan dapatkan foto produk profesional
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Form */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Camera className="h-5 w-5 text-primary" />
                  Formulir Pemesanan
                </CardTitle>
                <CardDescription>
                  Lengkapi data di bawah ini untuk memesan jasa foto produk
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nama Lengkap *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Nomor Telepon *</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+62 812-3456-7890"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Paket Layanan *</Label>
                    <RadioGroup
                      value={formData.packageId}
                      onValueChange={(value) => setFormData({ ...formData, packageId: value })}
                      className="space-y-3"
                    >
                      {packages.map((pkg) => (
                        <div key={pkg.id} className="flex items-center space-x-2">
                          <RadioGroupItem value={pkg.id} id={pkg.id} />
                          <label htmlFor={pkg.id} className="flex-1 cursor-pointer">
                            <div className={`p-4 border rounded-lg ${formData.packageId === pkg.id ? 'border-primary' : ''}`}>
                              <div className="space-y-2">
                                <h4 className="font-semibold">{pkg.name}</h4>
                                <p className="text-sm text-muted-foreground">{pkg.description}</p>
                                <div className="flex justify-between items-center">
                                  <span className="text-lg font-bold text-primary">Rp {pkg.price.toLocaleString('id-ID')}</span>
                                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                    <span className="flex items-center gap-1">
                                      <Package className="h-4 w-4" />
                                      {pkg.photoCount} foto
                                    </span>
                                    <span className="flex items-center gap-1">
                                      <Clock className="h-4 w-4" />
                                      {pkg.durationHours} jam
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>

                  <div className="space-y-2">
                    <Label>Tanggal Sesi Diinginkan</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-start text-left font-normal"
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {formData.sessionDate ? (
                            format(formData.sessionDate, 'PPP', { locale: id })
                          ) : (
                            <span>Pilih tanggal</span>
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={formData.sessionDate}
                          onSelect={(date) => setFormData({ ...formData, sessionDate: date })}
                          disabled={(date) => date < new Date()}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Pesan Tambahan</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Ceritakan tentang produk yang ingin difoto..."
                      rows={4}
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full" 
                    size="lg"
                    disabled={isSubmitting || !formData.name || !formData.email || !formData.phone || !formData.packageId}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Memproses...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Kirim Pesan via WhatsApp
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Info */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-primary" />
                    Mengapa Memilih Kami?
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Camera className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Fotografer Profesional</h4>
                      <p className="text-sm text-muted-foreground">
                        Tim fotografer berpengalaman untuk hasil terbaik
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Package className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Paket Lengkap</h4>
                      <p className="text-sm text-muted-foreground">
                        Berbagai pilihan paket sesuai kebutuhan dan budget
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Clock className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Proses Cepat</h4>
                      <p className="text-sm text-muted-foreground">
                        Hasil foto siap dalam 1-3 hari kerja
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Informasi Kontak</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-sm text-muted-foreground">hello@pixorastudio.com</p>
                  </div>
                  <div>
                    <p className="font-medium">Telepon</p>
                    <p className="text-sm text-muted-foreground">+62 812-3456-7890</p>
                  </div>
                  <div>
                    <p className="font-medium">Alamat</p>
                    <p className="text-sm text-muted-foreground">
                      Jl. Contoh No. 123, Jakarta Selatan
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}