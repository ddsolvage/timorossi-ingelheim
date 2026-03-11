'use client';
import Image from 'next/image';
import Link from 'next/link';
import * as React from 'react';
import Autoplay from "embla-carousel-autoplay"

import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"


export default function HeroSection() {
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false })
  )

  const carouselImages = [
    { src: "/images/timorossi-tapas-shrimps.webp", alt: "Tapas mit Garnelen" },
    { src: "/images/timorossi-tapas-bratkartoffeln.webp", alt: "Bratkartoffel-Tapas" },
    { src: "/images/timorossi-tapas-honighähnchen.webp", alt: "Tapas mit Honighähnchen" },
    { src: "/images/timorossi-tapas-kroketten.webp", alt: "Tapas-Kroketten" },
  ];

  return (
    <section className="relative h-[calc(100vh-5rem)] w-full text-white mb-28 md:mb-64">
      <Image
        src="/images/timorossi-tapas-restaurant-ingelheim-mainz-bingen.webp"
        alt="Eine Auswahl an köstlichen Tapas, serviert im Timorossi in Ingelheim"
        fill
        className="object-cover"
        priority
        placeholder="blur"
        blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAACCAYAAAB/8+uLAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAJUlEQVR4nGPYv3//P3O4sDA2sLAwMPz/P2ZgYGD78+cPAwwKAAhawyqgWZtAAAAAAElFTkSuQmCC"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
      <div className="container relative z-10 flex h-full flex-col items-center justify-center text-center">
        <div className="relative z-10 flex flex-grow flex-col items-center justify-center pb-32">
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
      <div className="absolute bottom-0 w-full translate-y-1/2">
        <div className="max-w-7xl mx-auto">
            <Carousel
            plugins={[plugin.current]}
            className="w-full"
            opts={{
                loop: true,
            }}
            onMouseEnter={plugin.current.stop}
            onMouseLeave={plugin.current.reset}
            >
            <CarouselContent className="-ml-0">
                {carouselImages.map((image, index) => (
                <CarouselItem key={index} className="pl-0">
                    <Image
                        src={image.src}
                        width={1920}
                        height={1080}
                        alt={image.alt}
                        className="w-full aspect-[16/9] object-cover"
                    />
                </CarouselItem>
                ))}
            </CarouselContent>
            </Carousel>
        </div>
    </div>
    </section>
  );
}
