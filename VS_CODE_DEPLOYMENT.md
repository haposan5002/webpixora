# 🎯 Pixora Studio - VS Code Deployment Guide

## 🚀 **QUICK START GUIDE**

### **Step 1: Open Project in VS Code**
```bash
# Navigate to project directory
cd /path/to/pixora-studio

# Open in VS Code
code .
```

### **Step 2: Install Dependencies**
```bash
# Install all required packages
npm install

# Or use VS Code terminal: Ctrl+` then type:
npm install
```

### **Step 3: Configure Environment**
1. Create `.env.local` file
2. Add your Supabase credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
NEXT_PUBLIC_WHATSAPP_NUMBER=628123456789
```

### **Step 4: Test Locally**
```bash
# Start development server
npm run dev

# Open browser to http://localhost:3000
```

---

## 🛠️ **VS CODE TASKS (Ctrl+Shift+P)**

### **Available Tasks:**
- `Start Development Server` - Run `npm run dev`
- `Build for Production` - Run `npm run build`
- `Start Production Server` - Run `npm run start`
- `Run Lint` - Run `npm run lint`
- `Deploy to Vercel` - Deploy to Vercel
- `Deploy to Netlify` - Deploy to Netlify

### **How to Use:**
1. Press `Ctrl+Shift+P`
2. Type "Tasks: Run Task"
3. Select the task you want to run

---

## 🌐 **DEPLOYMENT OPTIONS**

### **🎯 OPTION 1: VERCEL (RECOMMENDED)**

#### **Method A: VS Code Terminal**
```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy project
vercel --prod
```

#### **Method B: Vercel Dashboard**
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Connect your GitHub repository
4. Configure build settings:
   - **Framework Preset**: Next.js
   - **Root Directory**: ./
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
   - **Install Command**: `npm install`

#### **Environment Variables for Vercel:**
1. Go to Project Settings → Environment Variables
2. Add these variables:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   NEXT_PUBLIC_WHATSAPP_NUMBER=628123456789
   NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
   ```

### **🎯 OPTION 2: NETLIFY**

#### **Method A: VS Code Terminal**
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Build and deploy
npm run build
netlify deploy --prod --dir=.next
```

#### **Method B: Netlify Dashboard**
1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site"
3. Choose "Import an existing project"
4. Connect your GitHub repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
   - **Node version**: 18

### **🎯 OPTION 3: TRADITIONAL HOSTING**

#### **Build and Export**
```bash
# Build for production
npm run build

# The .next folder contains your built application
```

#### **Upload to Hosting:**
1. **Hostinger**: Upload `.next` folder via File Manager
2. **cPanel**: Use Node.js App setup
3. **DigitalOcean**: Use App Platform
4. **Custom Server**: Configure Nginx/Apache to serve `.next`

---

## 🔧 **VS CODE EXTENSIONS RECOMMENDED**

Install these VS Code extensions for better development:

```bash
# Install extensions via VS Code marketplace
code --install-extension ms-vscode.vscode-typescript-next
code --install-extension bradlc.vscode-tailwindcss
code --install-extension esbenp.prettier-vscode
code --install-extension ms-vscode.vscode-eslint
code --install-extension ms-vscode.vscode-json
code --install-extension ms-vscode-remote.remote-containers
```

### **Recommended Extensions:**
- **TypeScript Importer** - Auto import TypeScript modules
- **Tailwind CSS IntelliSense** - Tailwind autocomplete
- **Prettier** - Code formatting
- **ESLint** - Code linting
- **Auto Rename Tag** - Rename JSX tags
- **GitLens** - Git integration
- **Thunder Client** - API testing
- **REST Client** - API development

---

## 🧪 **TESTING DEPLOYMENT**

### **Pre-Deployment Checklist:**
- [ ] `npm run lint` passes without errors
- [ ] `npm run build` completes successfully
- [ ] `npm run start` works locally
- [ ] All environment variables are set
- [ ] Database is configured
- [ ] API endpoints are working

### **Post-Deployment Testing:**
1. **Functionality Tests:**
   - [ ] Homepage loads
   - [ ] Navigation works
   - [ ] Contact form submits
   - [ ] Admin dashboard accessible
   - [ ] Mobile responsive

2. **Performance Tests:**
   - [ ] Page load speed < 3 seconds
   - [ ] Lighthouse score > 90
   - [ ] Images are optimized
   - [ ] Caching is enabled

3. **SEO Tests:**
   - [ ] Meta tags are correct
   - [ ] Open Graph works
   - [ ] Structured data present
   - [ ] Sitemap accessible

---

## 📊 **MONITORING SETUP**

### **Google Analytics 4:**
```html
<!-- Add to layout.tsx -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### **Vercel Analytics:**
1. Go to Vercel Dashboard
2. Select your project
3. View Analytics tab

### **Hotjar (Heatmaps):**
```html
<!-- Add to layout.tsx -->
<script>
  (function(h,o,t,j,a,r){
    h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
    h._hjSettings={hjid:j,hjsv:r};
    a=o.getElementsByTagName('head')[0];
    r=o.createElement('script');r.async=1;
    r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
    a.appendChild(r);
  })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
</script>
```

---

## 🔐 **SECURITY CONFIGURATION**

### **Environment Security:**
```bash
# Never commit .env files
echo ".env.local" >> .gitignore
echo ".env.production" >> .gitignore

# Use different keys for development/production
```

### **HTTPS Setup:**
- Vercel: Automatic HTTPS
- Netlify: Automatic HTTPS
- Custom: Configure SSL certificate

### **CORS Configuration:**
```javascript
// next.config.js
module.exports = {
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET,OPTIONS,PATCH,DELETE,POST,PUT' },
          { key: 'Access-Control-Allow-Headers', value: 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version' }
        ]
      }
    ]
  }
}
```

---

## 📱 **MOBILE OPTIMIZATION**

### **Responsive Testing:**
1. Open Chrome DevTools
2. Toggle device toolbar (Ctrl+Shift+M)
3. Test different screen sizes
4. Use Chrome Lighthouse

### **Touch Targets:**
- Minimum 44px touch targets
- Proper spacing between buttons
- Readable text sizes

---

## 🎯 **DEPLOYMENT SUCCESS**

### **Your Site is Live! 🎉**

**Next Steps:**
1. **Monitor Performance**: Keep an eye on site speed
2. **Update Content**: Add portfolio items and blog posts
3. **Engage Users**: Respond to inquiries promptly
4. **Scale as Needed**: Upgrade hosting as traffic grows
5. **Backup Regularly**: Maintain regular backup schedule

### **Important URLs:**
- **Vercel Dashboard**: https://vercel.com/dashboard
- **Netlify Dashboard**: https://app.netlify.com
- **Supabase Dashboard**: https://supabase.com/dashboard
- **Google Analytics**: https://analytics.google.com

---

## 🆘 **TROUBLESHOOTING**

### **Common Issues:**

#### **Build Errors:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Check Node.js version
node -v  # Should be 18+
```

#### **Environment Variables:**
```bash
# Verify variables are set
echo $NEXT_PUBLIC_SUPABASE_URL

# Restart development server
npm run dev
```

#### **Database Connection:**
```bash
# Test Supabase connection
curl -X POST https://your-project.supabase.co/rest/v1/
```

#### **Deployment Issues:**
- Check build logs in platform dashboard
- Verify environment variables
- Test with clean build
- Check platform-specific requirements

---

## 📞 **GET HELP**

### **Documentation:**
- **Project README**: `README.md`
- **Deployment Guide**: `DEPLOYMENT_GUIDE.md`
- **API Documentation**: Check API routes

### **Community Support:**
- **GitHub Issues**: Create issue in repository
- **Stack Overflow**: Tag with `nextjs` and `supabase`
- **Discord**: Join relevant communities

### **Professional Support:**
- **Pixora Studio**: Contact development team
- **Hosting Provider**: Contact platform support

---

**🎯 Happy Deploying! Your Pixora Studio will be live in minutes!**