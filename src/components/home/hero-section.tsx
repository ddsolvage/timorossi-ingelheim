'use client';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { useReservation } from '@/context/reservation-context';

export default function HeroSection() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');
  const { openModal } = useReservation();

  return (
    <section className="relative h-[80vh] min-h-[500px] w-full text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
          placeholder="blur"
          blurDataURL={heroImage.blurDataURL}
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="container relative z-10 flex h-full flex-col items-center justify-center text-center">
        <h1 className="font-headline text-4xl font-bold md:text-6xl lg:text-7xl">
          Die Kunst zu genießen
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-primary-foreground/90 md:text-xl">
          Entdecken Sie mediterrane Küche und erlesene Weine in einem Ambiente, das von Kunst inspiriert ist.
        </p>
        <div className="mt-8 flex flex-col space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4">
          <Button size="lg" onClick={openModal}>
            Tisch reservieren
          </Button>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/abholservice">Außer Haus bestellen</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
