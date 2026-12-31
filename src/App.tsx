import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ProductsSection } from './components/ProductsSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyUsSection } from './components/WhyUsSection';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const [selectedProduct, setSelectedProduct] = useState('');

  const scrollToContact = (productName?: string) => {
    if (productName) {
      setSelectedProduct(productName);
    }
    const el = document.getElementById('contacto');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-slate-900">
        <Navbar onQuoteClick={() => scrollToContact()} />
        <main>
          <Hero onQuoteClick={() => scrollToContact()} />
          <AboutSection />
          <ProductsSection
            onSelectProduct={(productName) => scrollToContact(productName)}
          />
          <ServicesSection />
          <WhyUsSection />
          <GallerySection />
          <ContactSection selectedProduct={selectedProduct} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
