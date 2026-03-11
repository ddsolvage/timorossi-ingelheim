'use client';
import Image from 'next/image';
import Link from 'next/link';
import * as React from 'react';

import { Button } from '@/components/ui/button';

export default function HeroSection() {

  return (
    <section className="relative h-screen w-full text-white">
      <Image
        src="/images/timorossi-tapas-restaurant-ingelheim-mainz-bingen.webp"
        alt="Eine Auswahl an köstlichen Tapas, serviert im Timorossi in Ingelheim"
        fill
        className="object-cover"
        priority
        blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAACCAYAAAB/8+uLAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAJUlEQVR4nGPYv3//P3O4sDA2sLAwMPz/P2ZgYGD78+cPAwwKAAhawyqgWZtAAAAAAElFTkSuQmCC"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.45) 40%, rgba(0,0,0,0.65) 100%)',
        }}
      />
      <div className="container relative z-10 flex h-full flex-col items-center justify-center pt-20 text-center">
        <div className="relative z-10 flex flex-col items-center justify-center">
            <h1 className="font-headline text-5xl [text-shadow:2px_2px_4px_rgba(0,0,0,0.5)] md:text-7xl lg:text-8xl">
              Tapas, Wein und lange Abende.
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-primary-foreground/90 [text-shadow:1px_1px_2px_rgba(0,0,0,0.5)] md:text-xl">
              Ein Glas. Zwei Tapas. Und plötzlich sind drei Stunden vergangen.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="https://pages.resmio.com/bistro-timorossi/de" target="_blank">
                  Tisch reservieren
                </Link>
              </Button>
              <Button asChild size="lg" className="bg-[#7A1E1E] text-white hover:bg-[#631818] shadow-sm">
                <Link href="/speisen">Zur Speisekarte</Link>
              </Button>
            </div>
        </div>
      </div>
    </section>
  );
}
