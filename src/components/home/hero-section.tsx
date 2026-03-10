'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function HeroSection() {

  return (
    <section className="relative h-[calc(100vh-5rem)] w-full text-white mb-28 md:mb-64">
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
        <div className="relative z-10 flex flex-grow flex-col items-center justify-center">
            <h1 className="font-headline text-5xl [text-shadow:2px_2px_4px_rgba(0,0,0,0.5)] md:text-7xl lg:text-8xl">
              Tapas, Wein und lange Abende.
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-primary-foreground/90 [text-shadow:1px_1px_2px_rgba(0,0,0,0.5)] md:text-xl">
              Ein Glas. Zwei Tapas. Und plötzlich sind drei Stunden vergangen.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="https://www.opentable.de/r/timorossi-ingelheim-am-rhein" target="_blank">
                  Tisch reservieren
                </Link>
              </Button>
              <Button asChild size="lg" className="bg-[#7A1E1E] text-white hover:bg-[#631818] shadow-sm">
                <Link href="/speisen">Zur Speisekarte</Link>
              </Button>
            </div>
        </div>
        <div className="absolute bottom-0 w-full max-w-xl translate-y-1/2 md:max-w-3xl lg:max-w-5xl xl:max-w-6xl">
            <div className="relative">
                <Image
                    src="/images/timorossi-tapas.webp"
                    width={600}
                    height={400}
                    alt="Eine Schale mit spanischen Tapas"
                    className="w-full drop-shadow-2xl"
                />
            </div>
        </div>
      </div>
    </section>
  );
}
