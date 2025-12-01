'use client';

export default function Hero() {
  const handleScrollDown = () => {
    const paketSection = document.getElementById('paket');
    if (paketSection) {
      paketSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero" id="beranda">
      <div className="hero-overlay"></div>
      <div className="particles">
        <div className="particle" style={{ left: '10%', top: '20%', animationDelay: '0s' }}></div>
        <div className="particle" style={{ left: '80%', top: '60%', animationDelay: '2s' }}></div>
        <div className="particle" style={{ left: '60%', top: '30%', animationDelay: '4s' }}></div>
        <div className="particle" style={{ left: '30%', top: '70%', animationDelay: '6s' }}></div>
      </div>
      <div className="container">
        <div className="hero-content">
          <h1>Rental Multimedia Profesional</h1>
          <p>Solusi lengkap untuk kebutuhan multimedia acara Anda. Dari sound system hingga lighting profesional.</p>
          <a href="#paket" className="btn btn-primary" onClick={(e) => {
            e.preventDefault();
            handleScrollDown();
          }}>
            Lihat Paket <i className="fas fa-arrow-right"></i>
          </a>
        </div>
        <div className="scroll-indicator" onClick={handleScrollDown}>
          <i className="fas fa-chevron-down"></i>
        </div>
      </div>
    </section>
  );
}
