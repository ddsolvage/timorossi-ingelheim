'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useReservation } from '@/context/reservation-context';
import { CookingPot } from 'lucide-react';

export default function PaellaNights() {
  const { openModal } = useReservation();
  const paellaImage = PlaceHolderImages.find((img) => img.id === 'culinary-1');

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          <div className="relative aspect-square rounded-lg overflow-hidden shadow-xl order-last md:order-first">
            {paellaImage && (
              <Image
                src={paellaImage.imageUrl}
                alt={paellaImage.description}
                fill
                className="object-cover"
                data-ai-hint="paella pan"
                sizes="(max-width: 768px) 100vw, 50vw"
                placeholder="blur"
                blurDataURL={paellaImage.blurDataURL}
              />
            )}
          </div>
          <div className="text-left">
             <div className="flex items-center gap-3 mb-4">
                <CookingPot className="h-8 w-8 text-primary" />
                <h2 className="font-headline text-3xl font-bold md:text-4xl text-primary">Paella-Abende</h2>
             </div>
            <h3 className="font-headline text-2xl font-semibold text-foreground mb-4">
                Das Ritual der großen Pfanne
            </h3>
            <div className="prose prose-neutral dark:prose-invert max-w-none text-muted-foreground">
                <p>
                    Erleben Sie ein Stück authentische spanische Kultur mit unseren besonderen Paella-Abenden. Im Sommer verwandeln wir unsere Terrasse in eine kleine Plaza und bereiten die Paella traditionell vor Ihren Augen in der riesigen Pfanne zu.
                </p>
                <p>
                    Paella ist mehr als nur ein Gericht – es ist ein gesellschaftliches Ereignis. Es geht um das Zusammenkommen, das Teilen und den gemeinsamen Genuss. Der Duft von Safran, Meeresfrüchten und frischem Gemüse, das Zischen der Pfanne und die Vorfreude auf das fertige Gericht schaffen eine einzigartige, gemeinschaftliche Atmosphäre.
                </p>
                 <p>
                    Seien Sie dabei, wenn wir dieses Ritual zelebrieren. Perfekt für einen Abend mit Freunden und Familie. Da die Plätze begehrt und die Zubereitung aufwendig ist, bitten wir um rechtzeitige Reservierung.
                </p>
            </div>
            <Button size="lg" onClick={openModal} className="mt-8">
              Für Paella-Abend reservieren
            </Button>
          </div>
        </div>
      </div>
       <style jsx global>{`
          .prose p {
            line-height: 1.6;
          }
        `}</style>
    </section>
  );
}
