import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Voawsh Asia - Rental Multimedia Profesional',
  description: 'Solusi lengkap untuk kebutuhan multimedia acara Anda. Dari sound system hingga lighting profesional.',
  keywords: 'rental multimedia, sound system, lighting, proyektor, acara, event, Surabaya',
  authors: [{ name: 'Voawsh Asia' }],
  openGraph: {
    title: 'Voawsh Asia - Rental Multimedia Profesional',
    description: 'Solusi lengkap untuk kebutuhan multimedia acara Anda',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link 
          rel="stylesheet" 
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" 
        />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
