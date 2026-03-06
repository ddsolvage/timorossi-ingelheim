'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useReservation } from '@/context/reservation-context';
import { Check } from 'lucide-react';

export default function PaellaNights() {
  const { openModal } = useReservation();
  const paellaImage = PlaceHolderImages.find((img) => img.id === 'culinary-1');

  return (
    <section className="bg-secondary/30 py-16 md:py-24">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative aspect-square rounded-lg overflow-hidden shadow-xl transform md:hover:scale-105 transition-transform duration-300">
            {paellaImage && (
              <Image
                src={paellaImage.imageUrl}
                alt="Eine große, dampfende Paella in einer traditionellen Pfanne"
                fill
                className="object-cover"
                data-ai-hint="paella pan"
                sizes="(max-width: 768px) 100vw, 50vw"
                placeholder="blur"
                blurDataURL={paellaImage.blurDataURL}
              />
            )}
          </div>
          <div>
            <span className="text-primary font-semibold font-logo tracking-wider">UNSER HIGHLIGHT</span>
            <h2 className="font-headline text-4xl md:text-5xl font-bold mt-2">
              Paella-Abende
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Erleben Sie ein Stück spanische Tradition. Unsere Paella wird für Sie und Ihre Gäste frisch in der großen Pfanne zubereitet – ein geselliges Fest für die Sinne, perfekt zum Teilen.
            </p>
            <ul className="mt-8 space-y-4">
              <li className="flex items-start">
                <Check className="h-5 w-5 text-primary mr-3 mt-1 flex-shrink-0" />
                <span>Auf Vorbestellung für Gruppen ab 4 Personen</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-primary mr-3 mt-1 flex-shrink-0" />
                <span>Wahlweise mit Fleisch, Fisch oder vegetarisch</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-primary mr-3 mt-1 flex-shrink-0" />
                <span>Authentischer Geschmack und frische Zutaten</span>
              </li>
            </ul>
            <Button size="lg" onClick={openModal} className="mt-10">
              Event anfragen
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
