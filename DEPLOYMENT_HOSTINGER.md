# DEPLOYMENT GUIDE - HOSTINGER

## 🚀 Deployment ke Hostinger

### Prerequisites
- Akun Hostinger (Premium atau Business)
- Domain yang sudah di-setup
- Project Pixora Studio yang sudah siap

### Step 1: Setup Supabase Production

1. **Buat Supabase Project Production**
   - Buka https://supabase.com/dashboard
   - Buat project baru dengan nama: `pixora-studio-prod`
   - Pilih region yang sesuai dengan target audience

2. **Import Database Schema**
   - Copy SQL dari `supabase/schema.sql`
   - Jalankan di SQL Editor Supabase
   - Jalankan juga `supabase/seed.sql`

3. **Setup Authentication**
   - Masuk ke Authentication → Settings
   - Site URL: `https://domain-anda.com`
   - Redirect URLs: `https://domain-anda.com/**`
   - Enable email confirmations

4. **Setup Storage**
   - Buat bucket `portfolio` (public)
   - Buat bucket `order-files` (private)
   - Setup CORS policies

5. **Dapatkan Production Keys**
   - Project Settings → API
   - Copy Production URL dan keys

### Step 2: Setup Environment Variables Production

Buat file `.env.production.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://[project-id].supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=[production-anon-key]
SUPABASE_SERVICE_ROLE_KEY=[production-service-role-key]
NEXT_PUBLIC_WHATSAPP_NUMBER=628123456789
NEXT_PUBLIC_SITE_URL=https://domain-anda.com
NEXT_PUBLIC_SITE_NAME=Pixora Studio
```

### Step 3: Build Project

1. **Install dependencies**
```bash
npm install
```

2. **Build untuk production**
```bash
npm run build
```

3. **Test build lokal**
```bash
npm run start
```

### Step 4: Setup Hostinger

1. **Login ke Hostinger Control Panel**
2. **Pilih Hosting → Managed WordPress**
3. **Klik "Setup New Website"**
4. **Pilih "No Website" atau "Migrate Existing"**
5. **Setup Domain**:
   - Masukkan domain Anda
   - Pilih SSL certificate (free)

### Step 5: Upload Files ke Hostinger

#### Option A: Via File Manager
1. **Buka File Manager** di Hostinger
2. **Hapus semua file default** (jika ada)
3. **Upload hasil build**:
   - Upload semua file dari `.next/`
   - Upload `public/` folder
   - Upload `package.json`
   - Upload `next.config.js`

#### Option B: Via FTP
1. **Setup FTP account** di Hostinger
2. **Gunakan FTP client** (FileZilla, WinSCP)
3. **Upload build files** ke root directory

### Step 6: Setup Node.js di Hostinger

1. **Buka Hosting → Manage**
2. **Pilih "Custom Node.js Setup"**
3. **Konfigurasi**:
   - **Node.js Version**: 18.x atau lebih tinggi
   - **Application Root**: `/`
   - **Application Startup File**: `server.js`
   - **Application URL**: `https://domain-anda.com`

### Step 7: Konfigurasi Server

Buat file `package.json` untuk production:
```json
{
  "name": "pixora-studio",
  "version": "1.0.0",
  "scripts": {
    "start": "node server.js"
  },
  "dependencies": {
    "express": "^4.18.2"
  }
}
```

### Step 8: Setup PM2 (Process Manager)

1. **Install PM2** via SSH:
```bash
npm install -g pm2
```

2. **Start aplikasi dengan PM2**:
```bash
pm2 start server.js --name "pixora-studio"
```

3. **Setup auto-restart**:
```bash
pm2 startup
pm2 save
```

### Step 9: Testing Production

1. **Buka website**: `https://domain-anda.com`
2. **Test semua fitur**:
   - Form pemesanan
   - Login/Register
   - Admin dashboard
   - API endpoints

3. **Check browser console** untuk error
4. **Test responsive design**

### Step 10: Monitoring & Maintenance

1. **Setup monitoring**:
   - PM2 monitoring: `pm2 monit`
   - Error logs: `pm2 logs pixora-studio`
   - Resource usage di Hostinger panel

2. **Backup rutin**:
   - Database backup via Supabase
   - File backup via Hostinger
   - Configuration backup

### Troubleshooting Common Issues

#### 1. "Application Error"
- Check Node.js version compatibility
- Verify environment variables
- Check error logs: `pm2 logs`

#### 2. "Database Connection Failed"
- Verify Supabase URL dan keys
- Check RLS policies
- Test connection manually

#### 3. "404 Not Found"
- Check file structure
- Verify routing configuration
- Check .htaccess rules

#### 4. "CORS Issues"
- Setup CORS di Supabase
- Check API endpoint origins
- Verify environment variables

### Step 11: Performance Optimization

1. **Enable Gzip compression**
2. **Setup caching headers**
3. **Optimize images**
4. **Enable CDN jika available**
5. **Monitor Core Web Vitals**

### Step 12: Security Setup

1. **HTTPS enforcement**
2. **Security headers**
3. **Rate limiting**
4. **Input validation**
5. **Regular updates**

### Deployment Checklist

- [ ] Supabase production setup
- [ ] Environment variables configured
- [ ] Build successful
- [ ] Files uploaded
- [ ] Node.js configured
- [ ] PM2 setup
- [ ] SSL certificate active
- [ ] All routes working
- [ ] Database connected
- [ ] Forms functional
- [ ] Admin accessible
- [ ] Performance optimized
- [ ] Security configured

### Post-Deployment

1. **Monitor performance** selama 24 jam pertama
2. **Test semua user flows**
3. **Backup configuration**
4. **Document setup** untuk maintenance
5. **Setup alerting** untuk downtime

---

**Catatan Penting:**
- Selalu test di staging environment dulu
- Backup sebelum melakukan perubahan
- Monitor resource usage di Hostinger
- Keep dependencies updated
- Regular security audits