"use client";

import { Button } from "./ui/button";

export default function ContactSection() {
  return (
    <section id="contact" className="py-section-gap bg-surface-container px-[20px] md:px-[64px]">
      <div className="max-w-360 mx-auto rounded-4xl border border-surface-container bg-white/5 p-8 shadow-xl shadow-black/5">
        <div className="md:grid md:grid-cols-3 md:gap-10">
          <div className="md:col-span-2">
            <span className="text-label-md text-primary">CONTACT</span>
            <h2 className="font-playfair text-headline-lg text-on-surface mt-4">
              Parlons de votre prochaine production
            </h2>
            <p className="mt-6 max-w-2xl text-body-lg text-on-surface/80 leading-8">
              Contactez-nous pour un devis, une collaboration ou une prestation audiovisuelle sur mesure.
              Nous répondons rapidement et accompagnons votre projet avec créativité et efficacité.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:mt-0 md:col-span-1">
            <div className="rounded-3xl bg-surface p-6">
              <p className="text-label-md text-primary uppercase tracking-[0.2em]">Email</p>
              <p className="mt-3 text-body-md text-on-surface">Bemediahouse229@gmail.com</p>
            </div>
            <div className="rounded-3xl bg-surface p-6">
              <p className="text-label-md text-primary uppercase tracking-[0.2em]">Téléphone</p>
              <p className="mt-3 text-body-md text-on-surface">+229 0154165737 / +229 0167702232</p>
            </div>
            <div className="rounded-3xl bg-surface p-6">
              <p className="text-label-md text-primary uppercase tracking-[0.2em]">Adresse</p>
              <p className="mt-3 text-body-md text-on-surface">Womey, Bénin</p>
  
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
