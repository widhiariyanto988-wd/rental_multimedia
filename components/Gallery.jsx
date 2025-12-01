'use client';

import { useState, useEffect, useRef } from 'react';
import { galleryItems } from '@/lib/data';
import Image from 'next/image';

export default function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState({ src: '', title: '' });
  const itemsRef = useRef([]);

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

    itemsRef.current.forEach((item) => {
      if (item) observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (lightboxOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [lightboxOpen]);

  const openLightbox = (image, title) => {
    setCurrentImage({ src: image, title });
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setCurrentImage({ src: '', title: '' });
  };

  return (
    <>
      <section className="galeri" id="galeri">
        <div className="container">
          <div className="section-header">
            <h2>Galeri Portfolio</h2>
            <p>Dokumentasi acara yang telah kami layani</p>
          </div>
          <div className="galeri-grid">
            {galleryItems.map((item, index) => (
              <div 
                key={index}
                className="galeri-item"
                ref={(el) => (itemsRef.current[index] = el)}
                onClick={() => openLightbox(item.image, item.title)}
              >
                <Image 
                  src={item.image} 
                  alt={item.title}
                  width={600}
                  height={400}
                  style={{ objectFit: 'cover' }}
                />
                <div className="galeri-overlay">
                  <h4>{item.title}</h4>
                  <i className="fas fa-search-plus"></i>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {lightboxOpen && (
        <div className="lightbox" onClick={closeLightbox}>
          <span className="lightbox-close" onClick={closeLightbox}>
            <i className="fas fa-times"></i>
          </span>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <Image 
              src={currentImage.src} 
              alt={currentImage.title}
              width={1200}
              height={800}
              style={{ objectFit: 'contain' }}
            />
            <h3>{currentImage.title}</h3>
          </div>
        </div>
      )}
    </>
  );
}
