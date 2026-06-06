"use client";

import { Card, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Button } from "./ui/button";

const servicesData = [
  {
    icon: "campaign",
    title: "Spot publicitaire",
    description:
      "Réalisations de films impactants pour promouvoir vos marques et vos lancements.",
  },
  {
    icon: "air",
    title: "Vues aériennes",
    description:
      "Captures drone professionnelles pour une image immersive et spectaculaire.",
  },
  {
    icon: "videocam",
    title: "Clips vidéo",
    description:
      "Clips dynamiques pour artistes, influenceurs et contenus éditoriaux.",
  },
  {
    icon: "movie",
    title: "Documentaires",
    description:
      "Récits visuels authentiques qui racontent des histoires fortes et mémorables.",
  },
  {
    icon: "celebration",
    title: "Reportages événementiels",
    description:
      "Captures haut de gamme pour mariages, anniversaires, dotés et événements corporate.",
  },
  {
    icon: "devices",
    title: "Location & vente",
    description:
      "Matériel audiovisuel professionnel disponible pour tournages et productions.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-section-gap bg-surface-container px-[20px] md:px-[64px]">
      <div className="max-w-360 mx-auto mb-14 text-center">
        <span className="text-label-md text-primary">NOS SERVICES</span>
        <h2 className="font-playfair text-headline-lg text-on-surface mt-4">
          Une offre complète pour vos contenus visuels
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {servicesData.map((service) => (
          <Card key={service.title} className="border-surface-container">
            <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary text-2xl">
              <span className="material-symbols-outlined">{service.icon}</span>
            </div>
            <CardHeader>
              <CardTitle>{service.title}</CardTitle>
            </CardHeader>
            <CardDescription>{service.description}</CardDescription>
            <Button className="mt-8" variant="ghost">
              En savoir plus
            </Button>
          </Card>
        ))}
      </div>
    </section>
  );
}
