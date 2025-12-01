# Voawsh Asia - Rental Multimedia

Website profesional untuk layanan rental multimedia yang dibangun dengan Next.js 14 dan siap untuk deploy di Vercel.

## 🚀 Fitur

- **Modern Stack**: Next.js 14 dengan App Router
- **Responsive Design**: Tampilan optimal di semua perangkat
- **Animasi Smooth**: Intersection Observer dan CSS animations
- **Contact Form**: API route dengan validasi server-side
- **Gallery Lightbox**: Lightbox interaktif untuk preview gambar
- **WhatsApp Integration**: Direct order via WhatsApp
- **SEO Optimized**: Metadata dan struktur yang SEO-friendly

## 📦 Instalasi

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build untuk production
npm run build

# Start production server
npm start
```

Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

## 🌐 Deploy di Vercel

### Metode 1: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login ke Vercel
vercel login

# Deploy
vercel
```

### Metode 2: Deploy via GitHub

1. Push repository ke GitHub:
```bash
git init
git add .
git commit -m "Initial commit - Next.js conversion"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

2. Buka [vercel.com](https://vercel.com)
3. Import repository dari GitHub
4. Vercel akan otomatis mendeteksi Next.js dan menggunakan konfigurasi yang tepat
5. Klik "Deploy"

### Metode 3: Deploy via Vercel Dashboard

1. Zip folder project
2. Buka [vercel.com/new](https://vercel.com/new)
3. Upload zip file
4. Klik "Deploy"

## 📁 Struktur Project

```
RENTAL_MULTIMEDIA/
├── app/
│   ├── api/
│   │   └── messages/
│   │       └── route.js       # API endpoint untuk form kontak
│   ├── globals.css            # Global styles
│   ├── layout.js              # Root layout
│   └── page.js                # Home page
├── components/
│   ├── About.jsx              # Section tentang perusahaan
│   ├── Contact.jsx            # Form kontak dengan validasi
│   ├── Footer.jsx             # Footer website
│   ├── Gallery.jsx            # Gallery dengan lightbox
│   ├── Hero.jsx               # Hero section
│   ├── Navigation.jsx         # Navbar dengan mobile menu
│   └── Packages.jsx           # Paket rental
├── lib/
│   └── data.js                # Data static (paket, galeri, dll)
├── public/
│   └── img/                   # Images
├── data/
│   └── messages.json          # Form submissions (auto-generated)
├── .gitignore
├── next.config.js
├── package.json
├── vercel.json
└── README.md
```

## 🔧 Konfigurasi

### Environment Variables (Opsional)

Jika ingin menggunakan database eksternal untuk menyimpan pesan, buat file `.env.local`:

```env
# Untuk Vercel KV (opsional)
KV_REST_API_URL=
KV_REST_API_TOKEN=

# Untuk database lain (opsional)
DATABASE_URL=
```

### Modifikasi Data

Edit file `/lib/data.js` untuk mengubah:
- Paket rental
- Gallery items
- Social media links
- Statistik perusahaan

## 📱 Fitur Utama

### 1. Navigation
- Smooth scroll ke section
- Active link highlighting
- Mobile responsive menu
- Fixed navbar dengan blur effect

### 2. Hero Section
- Animated particles
- Gradient background
- Call-to-action button

### 3. Packages Section
- 3 tier paket (Basic, Premium, Exclusive)
- Hover animations
- Direct WhatsApp order
- Formatted pricing

### 4. Gallery
- Responsive grid layout
- Lightbox preview
- Image optimization dengan Next.js Image

### 5. About Section
- Animated counters
- Glass-morphism design
- Company statistics

### 6. Contact Form
- Client-side validation
- Server-side sanitization
- Success/error alerts
- JSON file storage

## 🎨 Customization

### Warna
Edit CSS variables di `app/globals.css`:

```css
:root {
  --primary: #28a745;
  --secondary: #20c997;
  --accent: #00d9ff;
  /* ... */
}
```

### Social Media Links
Edit di `lib/data.js`:

```javascript
export const socialLinks = {
  instagram: 'https://www.instagram.com/your_account/',
  youtube: 'https://www.youtube.com/@YourChannel',
  whatsapp: 'https://wa.me/628XXXXXXXXXX'
};
```

## 🐛 Troubleshooting

### Build Error
```bash
# Clear cache dan rebuild
rm -rf .next
npm run build
```

### Image Loading Issues
Pastikan semua gambar ada di folder `/public/img/`

### API Route Error
Pastikan folder `/data` memiliki write permission di production

## 📄 License

© 2025 Voawsh Asia. All rights reserved.

## 👨‍💻 Development

Dibuat dengan ❤️ menggunakan:
- Next.js 14
- React 18
- CSS3 dengan Custom Properties
- Font Awesome 6.5

## 📞 Support

Untuk pertanyaan atau support, hubungi:
- Instagram: [@voawsh_asia](https://www.instagram.com/voawsh_asia/)
- WhatsApp: [085292496845](https://wa.me/6285292496845)
