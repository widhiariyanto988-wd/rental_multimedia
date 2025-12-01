import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Packages from '@/components/Packages';
import Gallery from '@/components/Gallery';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Packages />
        <Gallery />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
