import { useCallback, useState } from 'react';
import { useGlobalScrollReveal } from './hooks/useScrollReveal';
import ScrollProgress from './components/ScrollProgress';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import WhyChooseUs from './components/WhyChooseUs';
import DoctorSection from './components/DoctorSection';
import TestimonialsSection from './components/TestimonialsSection';
import GallerySection from './components/GallerySection';
import AppointmentSection from './components/AppointmentSection';
import LocationContact from './components/LocationContact';
import Footer from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('');

  useGlobalScrollReveal();

  const handleSelectService = useCallback((serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const appointmentEl = document.getElementById('appointment');
    if (appointmentEl) {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      appointmentEl.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <ScrollProgress />
      <Header />
      <main id="main-content">
        <Hero />
        <AboutSection />
        <ServicesSection onSelectService={handleSelectService} />
        <WhyChooseUs />
        <DoctorSection />
        <TestimonialsSection />
        <GallerySection />
        <AppointmentSection selectedService={selectedService} />
        <LocationContact />
      </main>
      <Footer />
    </>
  );
}
