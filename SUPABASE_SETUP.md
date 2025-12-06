# INSTRUKSI SETUP SUPABASE

## 1. Buat Project Supabase
1. Buka https://supabase.com/dashboard
2. Sign up/login dengan akun Anda
3. Klik "New Project"
4. Isi detail:
   - Project Name: Pixora Studio
   - Database Password: [buat password kuat]
   - Region: Singapore (atau yang terdekat)
5. Klik "Create new project"

## 2. Import Database Schema
1. Di dashboard Supabase, masuk ke menu "SQL Editor"
2. Copy semua isi dari file: supabase/schema.sql
3. Paste di SQL Editor
4. Klik "Run" untuk menjalankan schema

## 3. Import Seed Data
1. Tetap di SQL Editor
2. Copy semua isi dari file: supabase/seed.sql  
3. Paste di SQL Editor
4. Klik "Run" untuk mengimport data awal

## 4. Setup Authentication
1. Masuk ke menu "Authentication" → "Settings"
2. Konfigurasi:
   - Site URL: http://localhost:3000 (untuk development)
   - Redirect URLs: http://localhost:3000/**
   - Enable email confirmations (opsional)

## 5. Setup Storage
1. Masuk ke menu "Storage"
2. Buat 2 buckets:
   - `portfolio` (public) - untuk foto portfolio
   - `order-files` (private) - untuk file pesanan

## 6. Dapatkan API Keys
1. Masuk ke menu "Project Settings" → "API"
2. Copy nilai-nilai berikut:
   - Project URL
   - Anon/public key
   - Service role key

## 7. Update Environment Variables
Buka file .env.local dan update dengan nilai dari Supabase:

NEXT_PUBLIC_SUPABASE_URL=https://[project-id].supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=[anon-key]
SUPABASE_SERVICE_ROLE_KEY=[service-role-key]
NEXT_PUBLIC_WHATSAPP_NUMBER=628123456789
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=Pixora Studio

## 8. Test Integration
1. Restart development server: npm run dev
2. Buka http://localhost:3000
3. Test form pemesanan
4. Test login/register
5. Cek Supabase dashboard untuk data

## 9. Security Setup
1. Enable Row Level Security (RLS) sudah di setup di schema
2. Review user permissions
3. Setup authentication providers jika perlu

## 10. Production Setup
Untuk production:
1. Update Site URL ke domain Anda
2. Enable production environment variables
3. Setup custom authentication jika perlu