import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Story from './components/Story';
import Education from './components/Education';
import MenuHighlights from './components/MenuHighlights';
import SocialProof from './components/SocialProof';
import Locations from './components/Locations';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import Join from './components/Join';
import DeliveryModal from './components/DeliveryModal';
import MobileQuickMenu from './components/MobileQuickMenu';
import CookieConsent from './components/CookieConsent';
import VotingPopup from './components/VotingPopup';
import VotingBanner from './components/VotingBanner';
import { startAnalytics } from './src/analytics';


export type Language = 'GR' | 'EN';

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isDeliveryOpen, setIsDeliveryOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState<string | null>(null);

  // Default Language is Greek as requested
  const [language, setLanguage] = useState<Language>('GR');

  // Update html lang attribute when language changes
  useEffect(() => {
    document.documentElement.lang = language === 'GR' ? 'el' : 'en';
  }, [language]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    // Only runs if the visitor has accepted cookies before
    startAnalytics();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  const handleOpenContact = (subject?: string) => {
    setContactSubject(subject || null);
    setIsContactOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans w-full overflow-x-clip">
      <VotingBanner language={language} />
      <Navbar
        scrolled={scrolled}
        onOpenContact={() => handleOpenContact()}
        onOpenDelivery={() => setIsDeliveryOpen(true)}
        language={language}
        setLanguage={setLanguage}
      />
      <MobileQuickMenu language={language} onOpenDelivery={() => setIsDeliveryOpen(true)} />
      <CookieConsent language={language} />
      <VotingPopup language={language} />

      {/* Modals */}
      <ContactForm
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        language={language}
        initialSubject={contactSubject}
      />

      <DeliveryModal
        isOpen={isDeliveryOpen}
        onClose={() => setIsDeliveryOpen(false)}
        language={language}
      />

      <main className="flex-grow">
        {/* Home/Hero Section */}
        <section id="home">
          <Hero language={language} onOpenDelivery={() => setIsDeliveryOpen(true)} />
        </section>

        {/* Our Story Section */}
        <section id="about">
          <Story language={language} />
        </section>

        {/* Gelato vs ice cream */}
        <section id="difference">
          <Education language={language} />
        </section>

        {/* Menu Section - ID matches Navbar link */}
        <section id="menu">
          <MenuHighlights language={language} onOpenDelivery={() => setIsDeliveryOpen(true)} />
        </section>

        {/* Reviews Section */}
        <section id="reviews">
          <SocialProof language={language} />
        </section>

        {/* Jobs, franchise and partnerships */}
        <section id="join">
          <Join language={language} onOpenContact={handleOpenContact} />
        </section>

        {/* Locations Section - ID matches Navbar link */}
        <section id="locations">
          <Locations language={language} />
        </section>

      </main>
      <Footer language={language} onOpenContact={handleOpenContact} />
    </div>
  );
}