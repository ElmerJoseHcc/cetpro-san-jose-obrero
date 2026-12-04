import React, { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StatsBar from './components/StatsBar';
import AboutSection from './components/AboutSection';
import MissionVisionValues from './components/MissionVisionValues';
import SpecialtiesSection from './components/SpecialtiesSection';
import InstitutionalLifeSection from './components/InstitutionalLifeSection';
import AdmissionFaqSection from './components/AdmissionFaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  const [preselectedSpecialty, setPreselectedSpecialty] = useState('');

  const handleSelectSpecialty = useCallback((specialtyTitle) => {
    setPreselectedSpecialty(specialtyTitle);
  }, []);

  const handleClearPreselectedSpecialty = useCallback(() => {
    setPreselectedSpecialty('');
  }, []);

  return (
    <div className="min-h-dvh flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-200 overflow-x-clip">
      {/* Enlace de salto accesible para navegación con teclado */}
      <a
        href="#contenido-principal"
        className="visually-hidden focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-cetpro-navy focus:text-white focus:font-bold focus:shadow-lg"
      >
        Saltar al contenido principal
      </a>

      <Navbar />

      <main id="contenido-principal" className="flex-1">
        <HeroSection />
        <StatsBar />
        <AboutSection />
        <MissionVisionValues />
        <SpecialtiesSection onSelectSpecialty={handleSelectSpecialty} />
        <InstitutionalLifeSection />
        <AdmissionFaqSection />
        <ContactSection
          preselectedSpecialty={preselectedSpecialty}
          onClearPreselectedSpecialty={handleClearPreselectedSpecialty}
        />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
