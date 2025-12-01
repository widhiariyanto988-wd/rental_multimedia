<?php
/**
 * Voawsh Asia - Rental Multimedia Website
 * Main Index File
 */

// Konfigurasi
define('DATA_DIR', __DIR__ . '/data');
define('MESSAGES_FILE', DATA_DIR . '/messages.json');

// Buat folder data jika belum ada
if (!file_exists(DATA_DIR)) {
    mkdir(DATA_DIR, 0755, true);
}

// Proses form submission
$success = false;
$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Validasi input
    $name = isset($_POST['name']) ? htmlspecialchars(trim($_POST['name'])) : '';
    $email = isset($_POST['email']) ? htmlspecialchars(trim($_POST['email'])) : '';
    $message = isset($_POST['message']) ? htmlspecialchars(trim($_POST['message'])) : '';
    
    if (empty($name) || empty($email) || empty($message)) {
        $error = 'Semua field harus diisi';
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $error = 'Email tidak valid';
    } else {
        // Load existing messages
        $messages = file_exists(MESSAGES_FILE) 
            ? json_decode(file_get_contents(MESSAGES_FILE), true) 
            : [];
        
        // Add new message
        $messages[] = [
            'id' => uniqid(),
            'name' => $name,
            'email' => $email,
            'message' => $message,
            'timestamp' => date('Y-m-d H:i:s'),
            'ip' => $_SERVER['REMOTE_ADDR'] ?? 'unknown'
        ];
        
        // Save to file
        if (file_put_contents(MESSAGES_FILE, json_encode($messages, JSON_PRETTY_PRINT))) {
            $success = true;
        } else {
            $error = 'Gagal menyimpan pesan';
        }
    }
}

// Paket data
$paket_list = [
    [
        'id' => 'basic',
        'nama' => 'Paket Basic',
        'deskripsi' => 'Cocok untuk acara kecil hingga menengah dengan kebutuhan audio dasar',
        'harga' => 2900000,
        'badge' => 'Populer',
        'badge_class' => 'badge-popular',
        'image' => 'assets/img/paket1.jpg',
        'fitur' => [
            'Sound system berkualitas',
            '1 Microphone wireless',
            'Setup & installasi',
            'Durasi 1 hari'
        ]
    ],
    [
        'id' => 'premium',
        'nama' => 'Paket Premium',
        'deskripsi' => 'Solusi lengkap untuk event profesional dengan visual berkualitas tinggi',
        'harga' => 8600000,
        'badge' => 'Terbaik',
        'badge_class' => 'badge-best',
        'image' => 'assets/img/paket2.jpg',
        'fitur' => [
            'Sound system premium',
            'Lighting profesional',
            'Projector HD',
            '2 Microphone wireless',
            'Teknisi standby'
        ]
    ],
    [
        'id' => 'exclusive',
        'nama' => 'Paket Exclusive',
        'deskripsi' => 'Pengalaman audiovisual terbaik untuk event skala besar dan konser',
        'harga' => 26000000,
        'badge' => 'Exclusive',
        'badge_class' => 'badge-exclusive',
        'image' => 'assets/img/paket3.jpg',
        'fitur' => [
            'Full multimedia setup',
            'LED screen besar',
            'Lighting dinamis',
            'Multiple cameras',
            'Live streaming support',
            'Tim teknisi onsite'
        ]
    ]
];

// Gallery data
$gallery_items = [
    ['image' => 'assets/img/gallery1.jpg', 'title' => 'Corporate Event'],
    ['image' => 'assets/img/gallery2.jpg', 'title' => 'Music Concert'],
    ['image' => 'assets/img/gallery3.jpg', 'title' => 'Seminar'],
    ['image' => 'assets/img/gallery4.jpg', 'title' => 'Wedding']
];

// Social media links
$social_links = [
    'instagram' => 'https://www.instagram.com/voawsh_asia/',
    'youtube' => 'https://www.youtube.com/@VoawshNetwork',
    'whatsapp' => 'https://wa.me/6285292496845'
];
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Voawsh Asia - Penyedia jasa rental multimedia profesional untuk event, seminar, dan konser Anda">
    <meta name="keywords" content="rental multimedia, sound system, lighting, projector, event organizer">
    <meta name="author" content="Voawsh Asia">
    
    <title>Voawsh Asia - Rental Multimedia Profesional</title>
    
    <!-- Favicon -->
    <link rel="icon" type="image/png" href="assets/img/logo.png">
    
    <!-- Stylesheets -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <link rel="stylesheet" href="assets/css/style.css">
    
    <!-- Preconnect for performance -->
    <link rel="preconnect" href="https://cdnjs.cloudflare.com">
</head>
<body>

    <!-- NAVIGATION -->
    <nav class="navbar" id="navbar">
        <div class="navbar-content">
            <div class="logo">Voawsh<span>Asia</span></div>
            
            <input type="checkbox" id="menu-toggle" class="menu-toggle-input">
            <label for="menu-toggle" class="menu-toggle-label">
                <i class="fas fa-bars"></i>
            </label>
            
            <ul class="nav-links">
                <li><a href="#home" class="nav-link">Home</a></li>
                <li><a href="#paket" class="nav-link">Paket</a></li>
                <li><a href="#galeri" class="nav-link">Galeri</a></li>
                <li><a href="#tentang" class="nav-link">Tentang</a></li>
                <li><a href="#kontak" class="nav-link">Kontak</a></li>
            </ul>
        </div>
    </nav>

    <!-- HERO SECTION -->
    <header id="home" class="hero">
        <div class="hero-bg"></div>
        <div class="hero-particles">
            <?php for ($i = 0; $i < 4; $i++): ?>
                <div class="particle" style="
                    width: <?= rand(60, 120) ?>px; 
                    height: <?= rand(60, 120) ?>px; 
                    left: <?= rand(10, 90) ?>%; 
                    top: <?= rand(20, 80) ?>%; 
                    animation-delay: <?= $i ?>s;
                "></div>
            <?php endfor; ?>
        </div>
        
        <div class="hero-content">
            <h1>Wujudkan Event Impian Anda</h1>
            <p>Solusi multimedia profesional dengan teknologi terkini dan tim berpengalaman</p>
            
            <div class="hero-buttons">
                <a href="#paket" class="btn btn-primary">
                    <i class="fas fa-box"></i> Lihat Paket
                </a>
                <a href="#kontak" class="btn btn-outline">
                    <i class="fas fa-phone"></i> Hubungi Kami
                </a>
            </div>
        </div>
        
        <a href="#paket" class="scroll-indicator">
            <i class="fas fa-chevron-down"></i>
        </a>
    </header>

    <!-- PAKET SECTION -->
    <section id="paket" class="paket-section">
        <div class="section-header">
            <h2>Paket Rental Multimedia</h2>
            <p>Pilih paket yang sesuai dengan kebutuhan event Anda</p>
        </div>
        
        <div class="paket-container">
            <?php foreach ($paket_list as $paket): ?>
                <div class="paket-card">
                    <div class="paket-img-container">
                        <img src="<?= $paket['image'] ?>" alt="<?= $paket['nama'] ?>" class="paket-img">
                        <div class="paket-badge <?= $paket['badge_class'] ?>"><?= $paket['badge'] ?></div>
                    </div>
                    
                    <div class="paket-content">
                        <h3><?= $paket['nama'] ?></h3>
                        <p><?= $paket['deskripsi'] ?></p>
                        
                        <div class="paket-price">
                            <span class="currency">Rp</span>
                            <span class="amount"><?= number_format($paket['harga'], 0, ',', '.') ?></span>
                        </div>
                        
                        <ul class="paket-features">
                            <?php foreach ($paket['fitur'] as $fitur): ?>
                                <li>
                                    <i class="fas fa-check-circle"></i>
                                    <?= $fitur ?>
                                </li>
                            <?php endforeach; ?>
                        </ul>
                        
                        <a href="<?= $social_links['whatsapp'] ?>?text=Halo%2C%20saya%20tertarik%20dengan%20<?= urlencode($paket['nama']) ?>" 
                           target="_blank" 
                           class="paket-cta">
                            <i class="fab fa-whatsapp"></i> Pesan Sekarang
                        </a>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>
    </section>

    <!-- GALERI -->
    <section id="galeri" class="galeri">
        <div class="section-header">
            <h2>Galeri Kegiatan</h2>
            <p>Dokumentasi event-event yang telah kami tangani</p>
        </div>
        
        <div class="galeri-container">
            <?php foreach ($gallery_items as $item): ?>
                <div class="galeri-item">
                    <img src="<?= $item['image'] ?>" alt="<?= $item['title'] ?>" loading="lazy">
                    <div class="galeri-overlay">
                        <i class="fas fa-search-plus"></i>
                        <span><?= $item['title'] ?></span>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>
    </section>

    <!-- TENTANG -->
    <section id="tentang" class="tentang">
        <div class="tentang-content">
            <h2>Tentang Voawsh Asia</h2>
            <p>Kami adalah penyedia jasa rental multimedia terpercaya dengan pengalaman lebih dari 5 tahun di bidang event dan produksi visual. Dengan peralatan terkini dan tim profesional, kami berkomitmen untuk menciptakan pengalaman audiovisual terbaik untuk setiap acara Anda.</p>
            <p>Kepuasan klien adalah prioritas utama kami. Dari event kecil hingga konser besar, kami siap memberikan solusi multimedia yang sempurna.</p>
            
            <div class="stats-container">
                <div class="stat-item">
                    <span class="stat-number">500+</span>
                    <span class="stat-label">Event Sukses</span>
                </div>
                <div class="stat-item">
                    <span class="stat-number">5+</span>
                    <span class="stat-label">Tahun Pengalaman</span>
                </div>
                <div class="stat-item">
                    <span class="stat-number">100%</span>
                    <span class="stat-label">Kepuasan Klien</span>
                </div>
            </div>
        </div>
    </section>

    <!-- KONTAK -->
    <section id="kontak" class="kontak">
        <div class="section-header">
            <h2>Hubungi Kami</h2>
            <p>Siap membantu mewujudkan event impian Anda</p>
        </div>
        
        <?php if ($success): ?>
            <div class="alert alert-success">
                <i class="fas fa-check-circle"></i>
                Terima kasih! Pesan Anda telah terkirim.
            </div>
        <?php endif; ?>
        
        <?php if ($error): ?>
            <div class="alert alert-error">
                <i class="fas fa-exclamation-circle"></i>
                <?= $error ?>
            </div>
        <?php endif; ?>
        
        <div class="sosial-media">
            <a href="<?= $social_links['instagram'] ?>" target="_blank" class="sosial-link ig">
                <i class="fab fa-instagram"></i>
                <span>Instagram</span>
            </a>
            <a href="<?= $social_links['youtube'] ?>" target="_blank" class="sosial-link yt">
                <i class="fab fa-youtube"></i>
                <span>YouTube</span>
            </a>
            <a href="<?= $social_links['whatsapp'] ?>" target="_blank" class="sosial-link wa">
                <i class="fab fa-whatsapp"></i>
                <span>WhatsApp</span>
            </a>
        </div>
    </section>

    <!-- FOOTER -->
    <footer class="footer">
        <div class="footer-content">
            <div class="footer-logo">Voawsh<span>Asia</span></div>
            <p>Solusi Multimedia Profesional untuk Event Anda</p>
            <p class="footer-text">© <?= date('Y') ?> Voawsh Asia. All Rights Reserved.</p>
        </div>
    </footer>

    <!-- JavaScript -->
    <script src="assets/js/script.js"></script>
</body>
</html>