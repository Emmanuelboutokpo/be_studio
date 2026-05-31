"use client";

import { useRef } from "react";
import ExpertiseCard from "./ExpertiseCard";

const expertiseData = [
  {
    icon: "photo_camera",
    title: "Shooting Studio & Mode",
    description:
      "Portraits artistiques, lookbooks de marques de mode africaines, éditoriaux haut de gamme.",
  },
  {
    icon: "videocam",
    title: "Production Vidéographie",
    description:
      "Films de marque publicitaires, teasers d'événements, clips, documentaires d'art.",
  },
  {
    icon: "groups",
    title: "Événementiel de Prestige",
    description:
      "Mariages de luxe, galas corporatifs, lancements et festivals culturels d'Afrique.",
  },
  {
    icon: "layers",
    title: "Post-Prod & Retouche",
    description:
      "Sublimation d'images (détourage, étalonnage de couleurs, lissage cutané haut de gamme).",
  },
];

export default function ExpertiseSection() {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const scrollAmount = direction === "left" ? -320 : 320;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="py-[120px] overflow-hidden reveal">
      {/* Header */}
      <div className="flex justify-between items-end px-[20px] md:px-[64px] max-w-[1440px] mx-auto mb-16">
        <div>
          <span className="text-label-md text-primary">NOTRE EXPERTISE</span>
          <h2 className="font-playfair text-headline-lg text-on-surface">
            Nos Domaines
          </h2>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => scroll("left")}
            className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center text-on-surface hover:border-primary hover:text-primary transition-colors"
            aria-label="Scroll left"
          >
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <button
            onClick={() => scroll("right")}
            className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center text-on-surface hover:border-primary hover:text-primary transition-colors"
            aria-label="Scroll right"
          >
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
      </div>

      {/* Carousel */}
      <div
        id="expertise-carousel"
        ref={carouselRef}
        className="flex gap-[24px] px-[20px] md:px-[64px] overflow-x-auto no-scrollbar pb-8 expertise-carousel-container"
      >
        {expertiseData.map((item) => (
          <ExpertiseCard
            key={item.title}
            icon={item.icon}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </section>
  );
}
