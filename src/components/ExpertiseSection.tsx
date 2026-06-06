"use client";

import ExpertiseCard from "./ExpertiseCard";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import Autoplay from "embla-carousel-autoplay"

import {
  Megaphone,
  Airplay,
  Video,
  Film,
  CalendarCheck,
  ShoppingBag,
} from "lucide-react";

const expertiseData = [
  {
    Icon: Megaphone,
    title: "Spot publicitaire",
    description:
      "Production de films publicitaires premium pour valoriser votre marque.",
  },
  {
    Icon: Airplay,
    title: "Vues aériennes",
    description:
      "Images et vidéos drone professionnelles pour capturer des perspectives inédites.",
  },
  {
    Icon: Video,
    title: "Clips vidéo",
    description:
      "Réalisation de clips créatifs pour artistes, marques et campagnes digitales.",
  },
  {
    Icon: Film,
    title: "Documentaires",
    description:
      "Récits visuels authentiques et immersifs pour projets de marque ou culturels.",
  },
  {
    Icon: CalendarCheck,
    title: "Reportages événements",
    description:
      "Couverture haut de gamme pour mariages, anniversaires et dotes.",
  },
  {
    Icon: ShoppingBag,
    title: "Location & vente",
    description:
      "Matériel audiovisuel professionnel disponible pour tournages et productions.",
  },
];

export default function ExpertiseSection() {
  return (
  <section id="services" className="py-section-gap bg-surface px-[20px] md:px-[64px]">
      <div className="max-w-360 mx-auto mb-14 text-center">
        <span className="text-label-md text-primary">NOS SERVICES</span>
        <h2 className="font-playfair text-headline-lg text-on-surface mt-4">
          Une offre complète pour vos contenus visuels
        </h2>
      </div>

      <Carousel 
       plugins={[
        Autoplay({
          delay: 5000,
        }),
      ]}
       className="max-w-360 mx-auto">
        <CarouselContent>
          {expertiseData.map((item) => (
            <CarouselItem key={item.title} className="md:basis-1/2 lg:basis-1/3">
              <ExpertiseCard
                Icon={item.Icon}
                title={item.title}
                description={item.description}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
}
