# Pixora Studio - Sistem Pemesanan Jasa Foto Produk

Aplikasi website modern untuk sistem pemesanan jasa foto produk dengan Next.js 15, TypeScript, dan Supabase.

## 🚀 Fitur Utama

### Publik (Customer)
- **Navigasi Lengkap**: Home, About, Portofolio, Blog, Hubungi
- **Form Pemesanan**: Pemesanan jasa foto dengan berbagai paket
- **Portofolio**: Galeri foto produk dengan filter dan search
- **Blog**: Artikel dan tips tentang fotografi
- **Responsive Design**: Optimal di semua perangkat

### Admin Dashboard (Rencana)
- **Manajemen Pesanan**: Lihat, verifikasi, dan kelola pesanan
- **Manajemen Paket**: CRUD untuk paket layanan
- **Manajemen Pengguna**: Kelola customer dan admin
- **Notifikasi Real-time**: Update pesanan dan notifikasi sistem
- **Laporan**: Export CSV dan statistik dasar

## 🛠️ Teknologi

- **Frontend**: Next.js 15 dengan App Router
- **Bahasa**: TypeScript 5
- **Styling**: Tailwind CSS 4 dengan shadcn/ui
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage
- **Real-time**: Supabase Realtime

## 📦 Paket Layanan

### Paket Sahabat - Rp 25.000
- 6 foto produk profesional
- Durasi 2 jam
- Editing dasar
- File high resolution

### Paket Hemat - Rp 35.000
- 10 foto produk profesional
- Durasi 3 jam
- Editing premium
- File high resolution
- Background removal

## 🗄️ Database Schema

### Tabel Utama:
- `users`: Data pengguna (admin/customer)
- `packages`: Paket layanan
- `orders`: Data pesanan
- `order_files`: File pesanan (reference/final)
- `payments`: Data pembayaran
- `posts`: Blog posts
- `testimonials`: Testimonial pelanggan
- `notifications`: Sistem notifikasi

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm atau yarn

### Installation

1. Clone repository:
```bash
git clone <repository-url>
cd pixora-studio
```

2. Install dependencies:
```bash
npm install
```

3. Setup environment variables:
```bash
cp .env.local.example .env.local
```

4. Configure Supabase:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
NEXT_PUBLIC_WHATSAPP_NUMBER=628123456789
```

5. Setup database:
```bash
# Import schema dari supabase/schema.sql ke Supabase Dashboard
# Import seed data dari supabase/seed.sql
```

6. Run development server:
```bash
npm run dev
```

7. Open [http://localhost:3000](http://localhost:3000)

## 📁 Struktur Proyek

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth pages (login, register)
│   ├── admin/             # Admin dashboard
│   ├── about/             # About page
│   ├── blog/              # Blog pages
│   ├── contact/           # Contact & order form
│   ├── portfolio/         # Portfolio gallery
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx          # Home page
├── components/            # Reusable components
│   ├── layout/           # Layout components
│   └── ui/              # shadcn/ui components
├── contexts/             # React contexts
├── hooks/                # Custom hooks
├── lib/                  # Utility libraries
├── types/                # TypeScript types
└── supabase/            # Database schema & seed
```

## 🎨 Tema & Styling

### Warna Brand
- **Primary**: Merah (#FF0000)
- **Background**: Putih
- **Text**: Hitam/abu-abu

### Komponen UI
- Menggunakan shadcn/ui components
- Responsive design dengan Tailwind CSS
- Dark mode support
- Custom theme dengan accent merah

## 🔧 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:push      # Push database schema (Prisma)
npm run db:generate  # Generate Prisma client
```

### Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# WhatsApp
NEXT_PUBLIC_WHATSAPP_NUMBER=

# Site
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_SITE_NAME=
```

## 📱 Features Detail

### Form Pemesanan
- Validasi form lengkap
- Upload file referensi
- Generate nomor order otomatis
- Integrasi WhatsApp untuk konfirmasi
- Ringkasan pesanan real-time

### Portofolio
- Grid/List view
- Filter by kategori
- Search functionality
- Detail modal untuk setiap item
- Lazy loading images

### Blog System
- Kategori artikel
- Search posts
- Reading time estimation
- Author information
- Newsletter subscription

## 🔐 Security

- Row Level Security (RLS) di Supabase
- Role-based access control
- Input validation
- File upload security
- XSS protection

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Environment Setup
1. Set semua environment variables
2. Configure Supabase project
3. Setup domain dan SSL
4. Deploy ke Vercel/Netlify/Hostinger

## 🤝 Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📝 TODO

- [ ] Admin Dashboard implementation
- [ ] Real-time notifications
- [ ] File upload system
- [ ] Payment integration
- [ ] SEO optimization
- [ ] Performance optimization
- [ ] Accessibility improvements
- [ ] Test coverage

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

Untuk support atau pertanyaan:
- Email: info@pixorastudio.com
- WhatsApp: +62 812-3456-7890
- Website: pixorastudio.com

---

**Pixora Studio** - Professional Product Photography Services