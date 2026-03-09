'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useReservation } from '@/context/reservation-context';
import { Check } from 'lucide-react';

export default function PaellaNights() {
  const { openModal } = useReservation();
  const paellaImage = PlaceHolderImages.find((img) => img.id === 'culinary-1');
  const secondImage = PlaceHolderImages.find((img) => img.id === 'gallery-4');


  return (
    <section className="bg-secondary/30 py-16 md:py-24">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div className="relative h-80 md:h-96 lg:h-[450px]">
            {secondImage && (
               <div className="absolute bottom-0 right-0 w-2/3 h-2/3 rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300 rotate-3">
                <Image
                  src={secondImage.imageUrl}
                  alt={secondImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={secondImage.imageHint}
                  sizes="(max-width: 768px) 66vw, 33vw"
                  placeholder="blur"
                  blurDataURL={secondImage.blurDataURL}
                />
              </div>
            )}
            {paellaImage && (
              <div className="absolute top-0 left-0 w-3/4 h-3/4 rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300 z-10 -rotate-6">
                <Image
                  src={paellaImage.imageUrl}
                  alt="Eine große, dampfende Paella in einer traditionellen Pfanne"
                  fill
                  className="object-cover"
                  data-ai-hint="paella pan"
                  sizes="(max-width: 768px) 75vw, 40vw"
                  placeholder="blur"
                  blurDataURL={paellaImage.blurDataURL}
                />
              </div>
            )}
          </div>
          <div>
            <span className="text-primary font-logo tracking-wider">UNSER HIGHLIGHT</span>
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
