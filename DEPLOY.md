# 🚀 Panduan Deploy ke Vercel

## Langkah-Langkah Deploy

### Opsi 1: Deploy Langsung dari Folder (Paling Mudah)

1. **Buka Terminal di VS Code** (Ctrl + `)

2. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

3. **Login ke Vercel**
   ```bash
   vercel login
   ```
   - Pilih metode login (GitHub, GitLab, Bitbucket, atau Email)
   - Ikuti instruksi di browser yang terbuka

4. **Deploy Project**
   ```bash
   vercel
   ```
   - Jawab pertanyaan:
     - Set up and deploy? `Y`
     - Which scope? Pilih account Anda
     - Link to existing project? `N`
     - What's your project's name? `rental-multimedia` (atau nama lain)
     - In which directory is your code located? `./`
     - Want to modify settings? `N`

5. **Tunggu Deploy Selesai**
   - Vercel akan memberikan URL production seperti: `https://rental-multimedia.vercel.app`

6. **Deploy Update di Kemudian Hari**
   ```bash
   vercel --prod
   ```

---

### Opsi 2: Deploy via GitHub (Recommended untuk Tim)

1. **Inisialisasi Git Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Rental Multimedia Next.js"
   ```

2. **Buat Repository di GitHub**
   - Buka [github.com/new](https://github.com/new)
   - Nama: `rental-multimedia`
   - Visibility: Public atau Private
   - Jangan centang "Add README" (sudah ada)
   - Klik "Create repository"

3. **Push ke GitHub**
   ```bash
   git remote add origin https://github.com/USERNAME/rental-multimedia.git
   git branch -M main
   git push -u origin main
   ```

4. **Import ke Vercel**
   - Buka [vercel.com](https://vercel.com)
   - Klik "Add New..." → "Project"
   - Pilih "Import Git Repository"
   - Pilih repository `rental-multimedia`
   - Klik "Import"

5. **Configure Project (Otomatis)**
   - Framework Preset: Next.js (auto-detected)
   - Root Directory: `./`
   - Build Command: `npm run build` (auto)
   - Output Directory: `.next` (auto)
   - Klik "Deploy"

6. **Update Otomatis**
   - Setiap `git push` akan otomatis deploy

---

### Opsi 3: Deploy Manual via Dashboard

1. **Build Project Locally**
   ```bash
   npm run build
   ```

2. **Zip Project**
   - Zip semua file kecuali:
     - `node_modules/`
     - `.next/`
     - `.git/`

3. **Upload ke Vercel**
   - Buka [vercel.com/new](https://vercel.com/new)
   - Drag & drop file zip
   - Atau klik "Browse" dan pilih zip
   - Klik "Deploy"

---

## ✅ Verifikasi Deploy Berhasil

Setelah deploy, cek:

1. **Homepage Loading** ✓
   - Hero section dengan gradient background
   - Particles animation
   - Navigation working

2. **Scroll Navigation** ✓
   - Klik menu → scroll smooth ke section
   - Active link berubah saat scroll

3. **Packages Section** ✓
   - 3 paket tampil dengan benar
   - Gambar loading
   - WhatsApp button working

4. **Gallery** ✓
   - Gambar tampil
   - Hover effect working
   - Lightbox buka saat diklik

5. **Contact Form** ✓
   - Form dapat diisi
   - Validasi error muncul
   - Submit berhasil (cek `/data/messages.json`)

6. **Responsive** ✓
   - Mobile menu working
   - Layout responsive di mobile

---

## 🔧 Setting Custom Domain (Opsional)

1. **Di Vercel Dashboard**
   - Buka project → Settings → Domains
   - Klik "Add"
   - Masukkan domain: `rental-multimedia.com`

2. **Update DNS di Domain Provider**
   ```
   Type: A
   Name: @
   Value: 76.76.21.21

   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

3. **Tunggu Propagasi DNS** (5-48 jam)

---

## 📊 Monitor & Analytics

### Vercel Analytics (Gratis)
1. Buka project di Vercel
2. Tab "Analytics"
3. Lihat:
   - Page views
   - Unique visitors
   - Top pages
   - Load times

### Speed Insights
1. Tab "Speed Insights"
2. Monitor Web Vitals:
   - LCP (Largest Contentful Paint)
   - FID (First Input Delay)
   - CLS (Cumulative Layout Shift)

---

## 🐛 Troubleshooting Deploy

### Error: "Build Failed"

**Solusi 1: Check Build Locally**
```bash
npm run build
```
Lihat error message dan fix

**Solusi 2: Clear Cache**
```bash
rm -rf .next node_modules
npm install
npm run build
```

**Solusi 3: Check Node Version**
```bash
node --version  # Should be 18.x or higher
```

### Error: "Module not found"

**Solusi:**
```bash
npm install
vercel --prod
```

### Error: "Image Optimization Error"

**Cek `next.config.js`:**
```javascript
images: {
  unoptimized: true,  // Sudah ada
}
```

### Form Tidak Menyimpan Data

**Di Vercel, file system read-only kecuali `/tmp`**

**Solusi A: Gunakan Vercel KV** (Recommended)
```bash
vercel env add KV_REST_API_URL
vercel env add KV_REST_API_TOKEN
```

**Solusi B: Gunakan Database** (PostgreSQL, MongoDB, dll)

**Solusi C: Tetap gunakan file** (data akan hilang saat redeploy)
- Edit `app/api/messages/route.js`
- Ubah path ke `/tmp/messages.json`

---

## 🔐 Environment Variables

Jika butuh env variables:

**Via CLI:**
```bash
vercel env add VARIABLE_NAME
```

**Via Dashboard:**
1. Project → Settings → Environment Variables
2. Klik "Add"
3. Name: `VARIABLE_NAME`
4. Value: `your-value`
5. Environment: Production, Preview, Development
6. Klik "Save"

---

## 📈 Monitoring Performance

### Lighthouse Score Target:
- Performance: 90+
- Accessibility: 95+
- Best Practices: 100
- SEO: 100

### Check Performance:
1. Chrome DevTools → Lighthouse
2. Run audit
3. Fix issues yang muncul

---

## 🔄 Update Website

### Via Git:
```bash
git add .
git commit -m "Update: deskripsi perubahan"
git push
```
→ Otomatis deploy

### Via Vercel CLI:
```bash
vercel --prod
```

---

## 💾 Backup

### Backup Messages:
```bash
# Download dari Vercel
vercel --prod
# File di /data/messages.json
```

### Backup Code:
- Already in Git/GitHub ✓

---

## 📞 Support Vercel

- Documentation: [vercel.com/docs](https://vercel.com/docs)
- Discord: [vercel.com/discord](https://vercel.com/discord)
- Email: support@vercel.com

---

## ✨ Tips Pro

1. **Preview Deployments**
   - Setiap branch baru = preview URL
   - Test sebelum merge ke main

2. **Rollback**
   - Dashboard → Deployments
   - Pilih deployment lama → "Promote to Production"

3. **Custom Headers**
   - Edit `vercel.json` untuk security headers

4. **Redirects**
   ```json
   {
     "redirects": [
       {
         "source": "/old-path",
         "destination": "/new-path",
         "permanent": true
       }
     ]
   }
   ```

5. **Caching**
   - Static assets: Auto-cached
   - API routes: Configure di route handler

---

**Selamat! Website Anda sudah online! 🎉**
