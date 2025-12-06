# 🚀 Pixora Studio Deployment Guide

## 📋 **DEPLOYMENT CHECKLIST**

### ✅ **Prerequisites**
- [ ] Node.js 18+ installed
- [ ] Git installed
- [ ] Supabase account created
- [ ] Domain (optional for custom domain)
- [ ] VS Code installed

---

## 🛠️ **STEP 1: PREPARE PROJECT**

### 1.1 Clean Up Code
```bash
# Run lint to check for errors
npm run lint

# Build the project to test
npm run build

# Start production server to test
npm run start
```

### 1.2 Environment Variables
Create `.env.production` file:
```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_actual_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_actual_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_actual_service_role_key

# WhatsApp Configuration  
NEXT_PUBLIC_WHATSAPP_NUMBER=628123456789

# Site Configuration
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_SITE_NAME=Pixora Studio
```

### 1.3 Setup Supabase Database
1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Create new project: "pixora-studio"
3. Run SQL from `supabase/schema.sql`
4. Run seed data from `supabase/seed.sql`
5. Update environment variables with your Supabase keys

---

## 🌐 **STEP 2: DEPLOYMENT OPTIONS**

### 🎯 **OPTION A: VERCEL (RECOMMENDED)**

#### 2.1 Install Vercel CLI
```bash
npm i -g vercel
```

#### 2.2 Deploy to Vercel
```bash
# Login to Vercel
vercel login

# Deploy from project root
vercel

# Follow prompts:
# - Link to existing project? No
# - Project name? pixora-studio
# - Directory? ./
# - Override settings? No
```

#### 2.3 Configure Environment Variables in Vercel
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your project
3. Go to Settings → Environment Variables
4. Add all variables from `.env.production`

### 🎯 **OPTION B: NETLIFY**

#### 2.1 Install Netlify CLI
```bash
npm i -g netlify-cli
```

#### 2.2 Build and Deploy
```bash
# Build for production
npm run build

# Deploy to Netlify
netlify deploy --prod --dir=.next

# Or use Netlify Drop: drag .next folder to https://app.netlify.com/drop
```

### 🎯 **OPTION C: HOSTINGER**

#### 2.1 Build Project
```bash
npm run build
```

#### 2.2 Upload to Hostinger
1. Go to Hostinger cPanel
2. Navigate to File Manager
3. Upload `.next` folder contents
4. Set up Node.js app in cPanel
5. Configure startup file: `server.js`

### 🎯 **OPTION D: DIGITALOCEAN APP PLATFORM**

#### 2.1 Install Doctl
```bash
curl -sSL https://dl.digitalocean.com/doctl/install.sh | sh
```

#### 2.2 Deploy
```bash
# Login to DigitalOcean
doctl auth init

# Deploy app
doctl apps create --spec .do/app.yaml
```

---

## 🔧 **STEP 3: POST-DEPLOYMENT CONFIGURATION**

### 3.1 Domain Configuration
```bash
# If using custom domain, configure DNS:
# A record: @ → your-deployment-url
# CNAME record: www → your-deployment-url
```

### 3.2 SSL Certificate
- Most platforms provide free SSL certificates
- Ensure HTTPS is enabled
- Update all internal links to use HTTPS

### 3.3 Performance Optimization
```bash
# Enable compression (usually automatic)
# Configure CDN (usually automatic)
# Set up caching headers
```

---

## 🧪 **STEP 4: TESTING DEPLOYMENT**

### 4.1 Functionality Tests
- [ ] Homepage loads correctly
- [ ] Navigation works
- [ ] Contact form submits
- [ ] Admin dashboard accessible
- [ ] Mobile responsive design
- [ ] All pages load without errors

### 4.2 Performance Tests
```bash
# Test with Lighthouse
# Google PageSpeed Insights
# GTmetrix
# WebPageTest
```

### 4.3 SEO Tests
- [ ] Meta tags are correct
- [ ] Open Graph tags work
- [ ] Structured data present
- [ ] Sitemap accessible
- [ ] Robots.txt configured

---

## 📊 **STEP 5: MONITORING**

### 5.1 Analytics Setup
```bash
# Google Analytics
# Hotjar
# Clarity
# Plausible (privacy-focused)
```

### 5.2 Error Monitoring
```bash
# Sentry
# LogRocket
# Vercel Analytics (built-in)
```

### 5.3 Uptime Monitoring
```bash
# UptimeRobot
# Pingdom
# StatusCake
```

---

## 🔐 **STEP 6: SECURITY**

### 6.1 Security Checklist
- [ ] Environment variables are secure
- [ ] HTTPS is enabled
- [ ] CORS is configured correctly
- [ ] Rate limiting is enabled
- [ ] Input validation is working
- [ ] Authentication is secure

### 6.2 Backup Strategy
- [ ] Database backups configured
- [ ] File backups configured
- [ ] Recovery plan in place

---

## 🎯 **QUICK DEPLOY COMMANDS**

### Vercel (Recommended)
```bash
# One-command deployment
npm run build && vercel --prod
```

### Netlify
```bash
# Build and deploy
npm run build && netlify deploy --prod --dir=.next
```

### Traditional Hosting
```bash
# Build and prepare files
npm run build
# Upload .next folder to hosting provider
```

---

## 📞 **SUPPORT & TROUBLESHOOTING**

### Common Issues
1. **Build Errors**: Check Node.js version and dependencies
2. **Environment Variables**: Ensure all required variables are set
3. **Database Connection**: Verify Supabase credentials
4. **API Errors**: Check CORS configuration
5. **Performance**: Optimize images and enable caching

### Get Help
- **Documentation**: Check project README.md
- **Issues**: Create GitHub issue
- **Community**: Join Discord/Slack
- **Support**: Contact development team

---

## 🎉 **DEPLOYMENT SUCCESS CHECKLIST**

- [ ] ✅ Website is live and accessible
- [ ] ✅ All pages load correctly
- [ ] ✅ Forms are working
- [ ] ✅ Admin dashboard functions
- [ ] ✅ Mobile responsive
- [ ] ✅ Performance is good
- [ ] ✅ SEO is configured
- [ ] ✅ Security is enabled
- [ ] ✅ Monitoring is set up

**🎯 Your Pixora Studio is now live!**

---

## 📈 **NEXT STEPS**

1. **Monitor Performance**: Keep an eye on site speed
2. **Update Content**: Add portfolio items and blog posts
3. **Engage Users**: Respond to inquiries promptly
4. **Scale as Needed**: Upgrade hosting as traffic grows
5. **Backup Regularly**: Maintain regular backup schedule

---

*Last Updated: January 2024*
*Version: 1.0*