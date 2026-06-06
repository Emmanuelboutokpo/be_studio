"use client";

import { Button } from "./ui/button";

export default function AboutSection() {
  return (
    <section id="about" className="py-section-gap bg-surface px-[20px] md:px-[64px]">
      <div className="max-w-360 mx-auto mb-14 text-center">
        <span className="text-label-md text-primary">À PROPOS</span>
        <h2 className="font-playfair text-headline-lg text-on-surface mt-4">
          Une vision créative ancrée en Afrique
        </h2>
      </div>

      <div className="max-w-360 mx-auto grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <p className="text-body-lg text-on-surface/80 max-w-2xl leading-8">
            <span className="text-primary font-bold">Be.Media HOUSE</span> accompagne les marques, les artistes et les événements avec des productions
            visuelles raffinées et efficaces. Nos projets fusionnent esthétique, narration et stratégie
            pour créer des contenus mémorables.
          </p>
          <div className="mt-8 hidden md:flex flex-wrap gap-3">
            <Button variant="secondary" size="sm">
              Stratégie créative
            </Button>
            <Button variant="secondary" size="sm">
              Production premium
            </Button>
            <Button variant="secondary" size="sm">
              Diffusion digitale
            </Button>
          </div>
        </div>

          <div className="rounded-4xl border border-surface-container bg-white/5 overflow-hidden">
          <div className="text-body-md text-on-surface/80 space-y-5">
              <img
            src="images/img1.jpeg"
            alt="Production visuelle créative"
            className="h-[300] w-full rounded-4xl object-cover"
          />
          </div>
        </div>
      </div>
    </section>
  );
}
