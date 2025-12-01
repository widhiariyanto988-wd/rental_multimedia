# 🚀 Quick Command Reference

Perintah-perintah penting untuk mengelola website Voawsh Asia Next.js

---

## 📦 Development

### Start Development Server
```bash
npm run dev
```
- Buka: http://localhost:3000
- Hot reload aktif
- Error messages muncul di console

### Stop Development Server
```
Ctrl + C
```

---

## 🏗️ Build & Production

### Build for Production
```bash
npm run build
```
- Compile & optimize semua files
- Check errors sebelum deploy
- Generate static pages

### Start Production Server Locally
```bash
npm start
```
- Jalankan production build local
- Test sebelum deploy ke Vercel

### Clean Build
```bash
# Windows PowerShell
Remove-Item -Recurse -Force .next, node_modules
npm install
npm run build

# Linux/Mac
rm -rf .next node_modules
npm install
npm run build
```

---

## 🌐 Deployment

### Deploy ke Vercel (First Time)
```bash
# Install CLI (sekali saja)
npm install -g vercel

# Login
vercel login

# Deploy
vercel
```

### Deploy Updates
```bash
# Deploy ke production
vercel --prod

# Deploy preview (testing)
vercel
```

### Check Deployment Status
```bash
vercel ls
```

### Open Project in Browser
```bash
vercel --open
```

---

## 📝 Content Management

### Edit Packages
```bash
# Open in VS Code
code lib/data.js
# Edit paketList array
# Save & redeploy
```

### Edit Styles
```bash
code app/globals.css
# Edit CSS variables atau styles
# Save & restart dev server
```

### View Form Submissions
```bash
# Open messages file
code data/messages.json

# Or use cat/type
type data\messages.json  # Windows
cat data/messages.json   # Linux/Mac
```

---

## 🔍 Debugging

### Check for Errors
```bash
# Lint code
npm run lint

# Build (shows errors)
npm run build
```

### Clear Cache
```bash
# Delete cache
Remove-Item -Recurse -Force .next  # Windows
rm -rf .next                        # Linux/Mac

# Rebuild
npm run build
```

### Check Port Usage
```bash
# Kill process on port 3000
npx kill-port 3000

# Or use different port
npm run dev -- -p 3001
```

---

## 📦 Dependencies

### Install Dependencies
```bash
npm install
```

### Add New Package
```bash
npm install <package-name>

# Example:
npm install axios
```

### Update Packages
```bash
# Update all
npm update

# Update specific
npm update next
```

### Check Outdated
```bash
npm outdated
```

---

## 🗂️ Git Commands (Jika pakai GitHub)

### Initialize Git
```bash
git init
git add .
git commit -m "Initial commit"
```

### Add Remote
```bash
git remote add origin https://github.com/USERNAME/REPO.git
git branch -M main
git push -u origin main
```

### Regular Updates
```bash
# Stage changes
git add .

# Commit
git commit -m "Update: deskripsi perubahan"

# Push
git push

# Auto-deploy ke Vercel (jika sudah setup)
```

### Check Status
```bash
git status
git log --oneline
```

---

## 🖼️ Image Management

### Add New Images
```bash
# Copy ke public folder
Copy-Item path\to\image.jpg public\img\  # Windows
cp path/to/image.jpg public/img/         # Linux/Mac
```

### Optimize Images (Manual)
```bash
# Install image optimizer
npm install -g sharp-cli

# Optimize
sharp -i input.jpg -o output.jpg -q 80
```

---

## 🧹 Maintenance

### Clean Project
```bash
# Delete build files
Remove-Item -Recurse -Force .next  # Windows

# Delete dependencies (if needed)
Remove-Item -Recurse -Force node_modules
```

### Fresh Install
```bash
Remove-Item -Recurse -Force node_modules, package-lock.json
npm install
```

### Check Disk Space
```bash
# Size of node_modules
du -sh node_modules  # Linux/Mac
# Or check in File Explorer (Windows)
```

---

## 📊 Monitoring & Analytics

### View Vercel Logs
```bash
vercel logs
vercel logs --follow  # Live logs
```

### Check Build Status
```bash
vercel inspect [deployment-url]
```

### Download Deployment
```bash
vercel pull
```

---

## 🔐 Environment Variables

### Add Env Variable Locally
```bash
# Create .env.local
echo "VARIABLE_NAME=value" > .env.local

# Or edit manually
code .env.local
```

### Add Env to Vercel
```bash
# Via CLI
vercel env add VARIABLE_NAME

# Via dashboard
# vercel.com → Project → Settings → Environment Variables
```

### List Env Variables
```bash
vercel env ls
```

---

## 🧪 Testing

### Test Build Locally
```bash
npm run build
npm start
# Test di http://localhost:3000
```

### Test API Endpoint
```bash
# Using curl (Linux/Mac/Windows with curl)
curl -X POST http://localhost:3000/api/messages \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","message":"Hello"}'

# Or use Postman/Insomnia
```

---

## 📱 Mobile Testing

### Test Responsive
```bash
# Start dev server
npm run dev

# Open in browser
# Press F12 → Toggle device toolbar
# Or scan QR code with phone
```

### Test on Real Device
```bash
# Get local IP
ipconfig  # Windows
ifconfig  # Linux/Mac

# Access from phone
# http://YOUR_IP:3000
# Example: http://192.168.1.100:3000
```

---

## 🆘 Emergency Commands

### Site is Down
```bash
# Rollback to previous deployment
vercel --prod [previous-deployment-url]

# Or via dashboard
# Deployments → Select old → Promote to Production
```

### Build Failing
```bash
# 1. Clear everything
Remove-Item -Recurse -Force .next, node_modules

# 2. Fresh install
npm install

# 3. Try build
npm run build

# 4. If still fails, check logs
npm run build 2>&1 | Out-File build-error.log
code build-error.log
```

### Cannot Access Site
```bash
# Check deployment status
vercel ls

# Check logs
vercel logs

# Redeploy
vercel --prod --force
```

---

## 📚 Quick Reference URLs

| Purpose | Command |
|---------|---------|
| Start dev | `npm run dev` |
| Build | `npm run build` |
| Deploy | `vercel --prod` |
| View logs | `vercel logs` |
| Open dashboard | `vercel --open` |
| Check status | `vercel ls` |

---

## 💡 Tips

### Aliases untuk PowerShell
Tambahkan ke `$PROFILE`:
```powershell
# Open profile
notepad $PROFILE

# Add these:
function dev { npm run dev }
function build { npm run build }
function deploy { vercel --prod }
function logs { vercel logs --follow }

# Save & reload
. $PROFILE
```

Sekarang bisa pakai:
```bash
dev      # instead of npm run dev
build    # instead of npm run build
deploy   # instead of vercel --prod
logs     # instead of vercel logs --follow
```

---

## 🎯 Most Used Commands

```bash
# Daily workflow:
npm run dev          # Start coding
# [make changes]
npm run build        # Test build
vercel --prod        # Deploy

# Weekly:
npm update           # Update packages
git add .            # Stage changes
git commit -m "msg"  # Commit
git push             # Push to GitHub
```

---

**Simpan file ini untuk referensi cepat! 📌**
