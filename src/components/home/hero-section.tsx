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
    <section className="relative h-[90vh] min-h-[600px] w-full text-white">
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
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
      <div className="container relative z-10 flex h-full flex-col items-center justify-end pb-24 text-center">
        <h1 className="font-headline text-5xl font-bold md:text-7xl lg:text-8xl">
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
            <Link href="/abholservice">Tapasfreuden abholen</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
