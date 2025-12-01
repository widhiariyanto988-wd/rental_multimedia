'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('beranda');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Update active section based on scroll position
      const sections = ['beranda', 'paket', 'galeri', 'tentang', 'kontak'];
      const scrollPosition = window.scrollY + 150;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="nav-brand">Voawsh Asia</div>
        
        <input 
          type="checkbox" 
          id="menu-toggle" 
          checked={mobileMenuOpen}
          onChange={(e) => setMobileMenuOpen(e.target.checked)}
        />
        <label htmlFor="menu-toggle" className="menu-icon">
          <span></span>
          <span></span>
          <span></span>
        </label>

        <ul className="nav-menu">
          <li>
            <a 
              href="#beranda" 
              className={activeSection === 'beranda' ? 'active' : ''}
              onClick={(e) => handleNavClick(e, 'beranda')}
            >
              Beranda
            </a>
          </li>
          <li>
            <a 
              href="#paket" 
              className={activeSection === 'paket' ? 'active' : ''}
              onClick={(e) => handleNavClick(e, 'paket')}
            >
              Paket
            </a>
          </li>
          <li>
            <a 
              href="#galeri" 
              className={activeSection === 'galeri' ? 'active' : ''}
              onClick={(e) => handleNavClick(e, 'galeri')}
            >
              Galeri
            </a>
          </li>
          <li>
            <a 
              href="#tentang" 
              className={activeSection === 'tentang' ? 'active' : ''}
              onClick={(e) => handleNavClick(e, 'tentang')}
            >
              Tentang
            </a>
          </li>
          <li>
            <a 
              href="#kontak" 
              className={activeSection === 'kontak' ? 'active' : ''}
              onClick={(e) => handleNavClick(e, 'kontak')}
            >
              Kontak
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
