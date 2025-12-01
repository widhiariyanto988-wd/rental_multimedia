'use client';

import { useEffect, useRef } from 'react';
import { paketList } from '@/lib/data';
import Image from 'next/image';

export default function Packages() {
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -100px 0px' }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID').format(price);
  };

  const getWhatsAppLink = (paket) => {
    const message = `Halo, saya tertarik dengan ${paket.nama} seharga Rp ${formatPrice(paket.harga)}. Mohon informasi lebih lanjut.`;
    return `https://wa.me/6288128148855?text=${encodeURIComponent(message)}`;
  };

  return (
    <section className="paket" id="paket">
      <div className="container">
        <div className="section-header">
          <h2>Paket Rental Kami</h2>
          <p>Pilih paket yang sesuai dengan kebutuhan acara Anda</p>
        </div>
        <div className="paket-grid">
          {paketList.map((paket, index) => (
            <div 
              key={paket.id}
              className="paket-card"
              ref={(el) => (cardsRef.current[index] = el)}
            >
              <div className={`badge ${paket.badge_class}`}>{paket.badge}</div>
              <div className="paket-image">
                <Image 
                  src={paket.image} 
                  alt={paket.nama}
                  width={400}
                  height={300}
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div className="paket-content">
                <h3>{paket.nama}</h3>
                <p className="paket-desc">{paket.deskripsi}</p>
                <div className="paket-price">
                  <span className="price-label">Mulai dari</span>
                  <span className="price">Rp {formatPrice(paket.harga)}</span>
                </div>
                <ul className="fitur-list">
                  {paket.fitur.map((fitur, idx) => (
                    <li key={idx}>
                      <i className="fas fa-check-circle"></i> {fitur}
                    </li>
                  ))}
                </ul>
                <div className="whatsapp-buttons">
                  <a 
                    href={`https://wa.me/6288128148855?text=${encodeURIComponent(`Halo, saya tertarik dengan ${paket.nama} seharga Rp ${formatPrice(paket.harga)}. Mohon informasi lebih lanjut.`)}`}
                    className="btn btn-primary btn-half"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fab fa-whatsapp"></i> WA 1
                  </a>
                  <a 
                    href={`https://wa.me/6285292496845?text=${encodeURIComponent(`Halo, saya tertarik dengan ${paket.nama} seharga Rp ${formatPrice(paket.harga)}. Mohon informasi lebih lanjut.`)}`}
                    className="btn btn-primary btn-half"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fab fa-whatsapp"></i> WA 2
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
