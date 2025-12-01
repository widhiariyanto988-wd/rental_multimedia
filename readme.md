# 🎬 Voawsh Asia - Rental Multimedia Website

Website profesional untuk jasa rental multimedia yang modern, responsif, dan user-friendly.

## 📋 Fitur Utama

- ✅ **Responsif Design** - Tampil sempurna di semua perangkat
- ✅ **Modern UI/UX** - Desain gradient dan animasi smooth
- ✅ **3 Paket Rental** - Basic, Premium, dan Exclusive
- ✅ **Galeri Interaktif** - Lightbox untuk preview gambar
- ✅ **Integrasi WhatsApp** - Direct order via WhatsApp
- ✅ **Social Media Links** - Instagram, YouTube, WhatsApp
- ✅ **Smooth Scrolling** - Navigasi halus antar section
- ✅ **SEO Optimized** - Meta tags dan semantic HTML
- ✅ **Performance** - Fast loading dengan lazy loading

## 🗂️ Struktur Folder

```
voawsh-asia/
│
├── index.php                 # Halaman utama
├── README.md                 # Dokumentasi ini
│
├── assets/
│   ├── css/
│   │   └── style.css        # Stylesheet utama
│   │
│   ├── js/
│   │   └── script.js        # JavaScript interaktivitas
│   │
│   └── img/
│       ├── paket1.jpg       # Gambar Paket Basic
│       ├── paket2.jpg       # Gambar Paket Premium
│       ├── paket3.jpg       # Gambar Paket Exclusive
│       ├── gallery1.jpg     # Foto galeri 1
│       ├── gallery2.jpg     # Foto galeri 2
│       ├── gallery3.jpg     # Foto galeri 3
│       └── gallery4.jpg     # Foto galeri 4
│
└── data/
    └── messages.json        # Data pesan kontak (auto-generated)
```

## 🚀 Instalasi

### Requirements
- PHP 7.4 atau lebih tinggi
- Web server (Apache/Nginx)
- Modern browser

### Langkah Instalasi

1. **Clone atau Download Project**
   ```bash
   git clone https://github.com/username/voawsh-asia.git
   cd voawsh-asia
   ```

2. **Setup Folder Permissions**
   ```bash
   chmod 755 data/
   ```

3. **Upload ke Hosting**
   - Upload semua file ke root directory hosting
   - Pastikan struktur folder tetap sama

4. **Konfigurasi (Optional)**
   - Edit nomor WhatsApp di `index.php` (cari `6285292496845`)
   - Update social media links sesuai kebutuhan

## 📝 Kustomisasi

### Mengubah Paket Rental

Edit array `$paket_list` di `index.php`:

```php
$paket_list = [
    [
        'id' => 'basic',
        'nama' => 'Paket Basic',
        'deskripsi' => 'Deskripsi paket...',
        'harga' => 2900000,
        'badge' => 'Populer',
        'badge_class' => 'badge-popular',
        'image' => 'assets/img/paket1.jpg',
        'fitur' => [
            'Fitur 1',
            'Fitur 2',
        ]
    ],
    // ... paket lainnya
];
```

### Mengubah Warna Theme

Edit variabel CSS di `assets/css/style.css`:

```css
:root {
    --primary: #28a745;      /* Warna utama */
    --secondary: #20c997;    /* Warna sekunder */
    --accent: #00d9ff;       /* Warna aksen */
}
```

### Menambah Gambar Galeri

1. Upload gambar ke folder `assets/img/`
2. Edit array `$gallery_items` di `index.php`:

```php
$gallery_items = [
    ['image' => 'assets/img/gallery1.jpg', 'title' => 'Event Name'],
    // Tambah item baru di sini
];
```

## 🎨 Fitur JavaScript

### Smooth Scrolling
```javascript
// Otomatis aktif saat klik menu navigasi
```

### Lightbox Gallery
```javascript
// Klik gambar galeri untuk preview full-size
```

### Counter Animation
```javascript
// Statistik akan animasi saat scroll ke section
```

### Scroll to Top
```javascript
// Tombol muncul otomatis saat scroll ke bawah
```

## 📱 Responsive Breakpoints

- **Desktop**: > 768px
- **Tablet**: 768px - 481px
- **Mobile**: ≤ 480px

## 🔧 Troubleshooting

### Data Messages Tidak Tersimpan

**Solusi:**
```bash
chmod 755 data/
chmod 644 data/messages.json
```

### Gambar Tidak Muncul

**Solusi:**
- Pastikan path gambar benar
- Check nama file (case-sensitive)
- Verify file exists di folder `assets/img/`

### Form Tidak Berfungsi

**Solusi:**
- Pastikan PHP aktif di server
- Check permissions folder `data/`
- Lihat PHP error log

## 📊 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ⚠️ IE11 (limited support)

## 🔐 Security

- ✅ Input sanitization dengan `htmlspecialchars()`
- ✅ Email validation
- ✅ XSS protection
- ✅ File permission checks

## 📈 Performance Tips

1. **Optimize Images**
   - Compress gambar sebelum upload
   - Recommended: JPG untuk foto, PNG untuk logo
   - Max size: 500KB per image

2. **Enable Caching**
   - Setup browser caching di `.htaccess`
   - Enable server-side caching

3. **Minify Assets**
   - Minify CSS dan JavaScript untuk production
   - Remove console.log statements

## 🤝 Contributing

Kontribusi selalu welcome! Silakan:

1. Fork repository
2. Buat branch baru (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👤 Contact

**Voawsh Asia**
- Instagram: [@voawsh_asia](https://www.instagram.com/voawsh_asia/)
- YouTube: [Voawsh Network](https://www.youtube.com/@VoawshNetwork)
- WhatsApp: [+62 852-9249-6845](https://wa.me/6285292496845)

## 🙏 Credits

- Font Awesome for icons
- Google Fonts
- PHP & JavaScript community

---

Made with ❤️ by Voawsh Asia Team