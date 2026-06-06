'use client';

import { useEffect, useRef } from 'react';
import { Button } from './ui/button';

export default function HeroSection() {
  const staggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      staggerRef.current?.classList.add('stagger-active');
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
      {/* Background image with ken-burns animation */}
      <img
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBq9HeofKrSputPRGZ95nYHlmZZsH0EmYLSVO5KCaomGqhKn9Gs0mNDr9YKNZo_gQtFOEhc6vLn-KfFeuBiqw_GpMTwUY0jt9YW4XJlqW4yxBpVdnd8YXlUISWwmAx5dyG5GKs04OBDOvR-ogN2gWtYdWzoPlvjZr5HqBHJwFNHHrDdVrZJDPT5brXmSlSVK02vghFJsTqJeWiI9XVnEsqlJjGzd9L4Bx4wYkhezJcA_lrOkADxAHdczqNQw9s3RY4NgkKunfEt6Ew"
        alt="Be.Media HOUSE hero background"
        className="ken-burns absolute inset-0 w-full h-full object-cover"
      />

      {/* Black overlay 40% */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div ref={staggerRef} className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Label */}
        <p className="stagger-item uppercase tracking-widest text-white/90 text-label-md mb-6">
          L&apos;EXCELLENCE VISUELLE AFRICAINE
        </p>

        {/* Heading */}
        <h1 className="stagger-item font-playfair text-display-lg-mobile md:text-display-lg text-white font-bold mb-6">
          FAIRE VIBRER L&apos;IMAGE.
        </h1>

        {/* Paragraph */}
        <p className="stagger-item text-body-lg text-white/90 max-w-2xl mx-auto mb-10">
          Be.Media HOUSE crée des contenus visuels sur mesure : spots publicitaires, clips, documentaires,
          reportages événements, vlogs et productions TikTok, avec location et vente de matériel audiovisuel.
        </p>

        {/* CTA Buttons */}
        <div className="stagger-item flex flex-col sm:flex-row items-center justify-center gap-6">
          <Button type="button" onClick={() => scrollToSection('services')}>
            NOS SERVICES
          </Button>
          <Button type="button" variant="secondary" onClick={() => scrollToSection('contact')}>
            NOUS CONTACTER
          </Button>
        </div>
      </div>
    </section>
  );
}
