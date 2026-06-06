'use client';

import TopNavBar from '@/components/TopNavBar';
import HeroSection from '@/components/HeroSection';
import ExpertiseSection from '@/components/ExpertiseSection';
import AboutSection from '@/components/AboutSection';
import GallerySection from '@/components/GallerySection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Pages() {
  return (
    <main className="w-full bg-white">
      <TopNavBar />
      <HeroSection />
      <ExpertiseSection />
      <GallerySection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
