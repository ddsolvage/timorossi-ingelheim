'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useReservation } from '@/context/reservation-context';

export default function HeroSection() {
  const { openModal } = useReservation();

  return (
    <section className="relative h-[90vh] min-h-[600px] w-full text-white mb-40 md:mb-48">
      <Image
        src="/images/timorossi-hero.webp"
        alt="Einladende Ansicht des Restaurant-Innenraums"
        fill
        className="object-cover"
        priority
        placeholder="blur"
        blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAACCAYAAAB/8+uLAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAJUlEQVR4nGPYv3//P3O4sDA2sLAwMPz/P2ZgYGD78+cPAwwKAAhawyqgWZtAAAAAAElFTkSuQmCC"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
      <div className="container relative z-10 flex h-full flex-col items-center justify-center text-center">
        <div className="flex-grow flex flex-col items-center justify-center">
            <h1 className="font-logo text-5xl font-bold [text-shadow:2px_2px_4px_rgba(0,0,0,0.5)] md:text-7xl lg:text-8xl">
              TAPAS, WEIN UND LANGE ABENDE.
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-primary-foreground/90 [text-shadow:1px_1px_2px_rgba(0,0,0,0.5)] md:text-xl">
              Bei Timorossi geht es nicht nur ums Essen. Es geht um gemeinsame Abende, kleine Teller zum Teilen und das Gefühl, für ein paar Stunden in Spanien zu sitzen.
            </p>
        </div>
        <div className="absolute bottom-0 w-full transform translate-y-1/2">
            <div className="relative mx-auto max-w-xl md:max-w-3xl lg:max-w-5xl xl:max-w-6xl">
                <Image
                    src="/images/timorossi-tapas.webp"
                    width={600}
                    height={400}
                    alt="Eine Schale mit spanischen Tapas"
                    className="w-full drop-shadow-2xl"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                    <Button size="lg" onClick={openModal}>
                        Tisch reservieren
                    </Button>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}
