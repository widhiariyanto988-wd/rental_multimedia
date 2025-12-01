'use client';

import { useState } from 'react';
import { socialLinks } from '@/lib/data';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validateForm = () => {
    const newErrors = {};

    if (formData.name.trim().length < 3) {
      newErrors.name = 'Nama harus minimal 3 karakter';
    }

    if (!validateEmail(formData.email)) {
      newErrors.email = 'Email tidak valid';
    }

    if (formData.message.trim().length < 10) {
      newErrors.message = 'Pesan harus minimal 10 karakter';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({ 
          type: 'success', 
          message: 'Terima kasih! Pesan Anda telah berhasil dikirim.' 
        });
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus({ 
          type: 'error', 
          message: data.error || 'Terjadi kesalahan. Silakan coba lagi.' 
        });
      }
    } catch (error) {
      setStatus({ 
        type: 'error', 
        message: 'Gagal mengirim pesan. Silakan coba lagi.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="kontak" id="kontak">
      <div className="container">
        <div className="section-header">
          <h2>Hubungi Kami</h2>
          <p>Ada pertanyaan? Jangan ragu untuk menghubungi kami</p>
        </div>

        <div className="kontak-content">
          <div className="kontak-info">
            <h3>Informasi Kontak</h3>
            <p>Kami siap membantu kebutuhan multimedia acara Anda. Hubungi kami melalui:</p>
            
            <div className="contact-numbers">
              <div className="contact-number">
                <i className="fab fa-whatsapp"></i>
                <div>
                  <strong>WhatsApp / Telepon 1:</strong>
                  <a href="https://wa.me/6288128148855" target="_blank" rel="noopener noreferrer">
                    0881-2814-8855
                  </a>
                </div>
              </div>
              
              <div className="contact-number">
                <i className="fab fa-whatsapp"></i>
                <div>
                  <strong>WhatsApp / Telepon 2:</strong>
                  <a href="https://wa.me/6285292496845" target="_blank" rel="noopener noreferrer">
                    0852-9249-6845
                  </a>
                </div>
              </div>
            </div>
            
            <div className="social-links">
              <a 
                href={socialLinks.instagram} 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link instagram"
              >
                <i className="fab fa-instagram"></i>
                <span>Instagram</span>
              </a>
              <a 
                href={socialLinks.youtube} 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link youtube"
              >
                <i className="fab fa-youtube"></i>
                <span>YouTube</span>
              </a>
            </div>
          </div>

          <div className="kontak-form">
            {status.message && (
              <div className={`alert alert-${status.type}`}>
                {status.message}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Nama Lengkap *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={errors.name ? 'error' : ''}
                  placeholder="Masukkan nama lengkap Anda"
                  required
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? 'error' : ''}
                  placeholder="nama@email.com"
                  required
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="message">Pesan *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  className={errors.message ? 'error' : ''}
                  placeholder="Tulis pesan Anda di sini..."
                  required
                ></textarea>
                {errors.message && <span className="error-message">{errors.message}</span>}
              </div>

              <button 
                type="submit" 
                className="btn btn-primary btn-block"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i> Mengirim...
                  </>
                ) : (
                  <>
                    <i className="fas fa-paper-plane"></i> Kirim Pesan
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
