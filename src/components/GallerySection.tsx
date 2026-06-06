"use client";

import { Card } from "./ui/card";

const galleryItems = [
  {
    title: "Sur la natte",
    imageUrl: "/images/awoto.PNG",
    tiktokUrl:
      "https://www.tiktok.com/@bemediahouse/video/7646466164339576096?is_from_webapp=1&sender_device=pc&web_id=7647909847783015956",
  },
  {
    title: "L'arrivée de Régie Boyzz’er",
    imageUrl: "/images/boyer.PNG",
    tiktokUrl: "https://www.tiktok.com/@bemediahouse/video/7627500121105747222?is_from_webapp=1&sender_device=pc",
  },
  {
    title: "Festival Merci TALON",
    imageUrl: "/images/merci.PNG",
     tiktokUrl: "https://www.tiktok.com/@bemediahouse/video/7643802522334940449?is_from_webapp=1&sender_device=pc",
  },
  {
    title: "Festival Merci TALON",
    imageUrl: "/images/aime.PNG",
    tiktokUrl: "https://www.tiktok.com/@bemediahouse/video/7643354924914347296?is_from_webapp=1&sender_device=pc",
  },
];

export default function GallerySection() {
  return (
    <section id="gallery" className="py-section-gap bg-background px-[20px] md:px-[64px]">
      <div className="max-w-360 mx-auto mb-14 text-center">
        <span className="text-label-md text-primary">GALERIE</span>
        <h2 className="font-playfair text-headline-lg text-on-surface mt-4">
          Découvrez nos réalisations en image
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-body-md text-on-surface/80">
          Cliquez sur une image pour ouvrir la vidéo correspondante sur TikTok.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {galleryItems.map((item, idx) => (
          <a
            key={idx}
            href={item.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group"
          >
            <Card className="overflow-hidden border-surface-container p-0">
              <div className="relative h-56 overflow-hidden bg-black">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/70 to-transparent" />
                <div className="absolute left-4 bottom-4">
                  <span className="inline-flex rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-black">
                    TikTok
                  </span>
                  <p className="mt-2 text-sm font-semibold text-white">{item.title}</p>
                </div>
              </div>
            </Card>
          </a>
        ))}
      </div>
      <div className="max-w-360 mx-auto text-center">
        <a
          href="https://www.tiktok.com/@bemediahouse"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary/90"
        >
          Voir la page TikTok
        </a>
      </div>
    </section>
  );
}
