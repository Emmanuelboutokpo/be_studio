'use client';

import { useEffect, useRef } from 'react';

export default function HeroSection() {
  const staggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      staggerRef.current?.classList.add('stagger-active');
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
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
          Be.Media HOUSE est une agence créative spécialisée dans la photographie de prestige, la
          production vidéo cinéma et la création de contenu visuel. Basés à Lagos, Abidjan et Dakar,
          nous révélons la beauté et le dynamisme de l&apos;Afrique.
        </p>

        {/* CTA Buttons */}
        <div className="stagger-item flex flex-col sm:flex-row items-center justify-center gap-6">
          <a
            href="#portfolio"
            className="bg-primary text-white px-10 py-4 text-label-md uppercase shadow-lg transition-colors"
          >
            DÉCOUVRIR LE PORTFOLIO
          </a>
          <a
            href="#booking"
            className="border border-white text-white px-10 py-4 text-label-md uppercase transition-colors hover:bg-white hover:text-on-surface"
          >
            RÉSERVER UN SHOOTING
          </a>
        </div>
      </div>
    </section>
  );
}
