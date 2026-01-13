'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useReservation } from '@/context/reservation-context';

export default function HeroSection() {
  const { openModal } = useReservation();

  return (
    <section className="relative h-[90vh] min-h-[600px] w-full text-white">
      <Image
        src="/images/timorossi-hero.webp"
        alt="Einladende Ansicht des Bistro-Innenraums"
        fill
        className="object-cover"
        priority
        placeholder="blur"
        blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAACCAYAAAB/8+uLAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAJUlEQVR4nGPYv3//P3O4sDA2sLAwMPz/P2ZgYGD78+cPAwwKAAhawyqgWZtAAAAAAElFTkSuQmCC"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
      <div className="container relative z-10 flex h-full flex-col items-center justify-center text-center">
        <h1 className="font-headline text-5xl font-bold [text-shadow:2px_2px_4px_rgba(0,0,0,0.5)] md:text-7xl lg:text-8xl">
          Die Kunst zu genießen
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-primary-foreground/90 [text-shadow:1px_1px_2px_rgba(0,0,0,0.5)] md:text-xl">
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
