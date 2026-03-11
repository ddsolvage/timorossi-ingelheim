'use client';

import HeroSection from '@/components/home/hero-section';
import CulinaryTeaser from '@/components/home/culinary-teaser';
import GalleryPreview from '@/components/home/gallery-preview';
import ContactSnippet from '@/components/home/contact-snippet';
import PaellaNights from '@/components/home/paella-nights';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MENU_BLOCKS } from '@/lib/menu-data';
import { Check } from "lucide-react";
import { useState, useRef } from 'react';
import Lightbox from '@/components/layout/lightbox';
import Autoplay from "embla-carousel-autoplay"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import AnimateIn from '@/components/layout/animate-in';


export default function Home() {
  const collageImages = {
    large: {
      src: '/images/timorossi-tapas-ingelheim-spanien-am-tisch.webp',
      alt: 'Vielfältige Tapas auf einem Tisch angerichtet',
      hint: 'tapas spread',
      caption: 'Spanien am Tisch'
    },
    small1: {
      src: '/images/timorossi-tapas-ingelheim-tischrunde.webp',
      alt: 'Eine Gruppe von Freunden teilt sich Tapas und Getränke',
      hint: 'friends sharing food',
      caption: 'Gesellige Runden'
    },
    small2: {
      src: '/images/timorossi-tapas-ingelheim-spanische-drinks.webp',
      alt: 'Erfrischende spanische Getränke',
      hint: 'spanish drinks',
      caption: 'Drinks & Wein'
    }
  };


  const recommendationsData = [
    {
      blockId: 'tapas-kalt-clasica',
      vibe: 'Der perfekte Einstieg – einmal quer durch Spanien.',
      label: 'Ideal für den ersten Besuch',
      color: '#7A1E1E',
      imageSrc: '/images/timorossi-tapas-clasica.webp',
    },
    {
      blockId: 'tapas-warm-carne',
      vibe: 'Herzhaft, warm, intensiv – Tapas wie in einer spanischen Bar.',
      label: 'Für Fleischliebhaber',
      color: '#D28C2C',
      imageSrc: '/images/timorossi-tapas-carne.webp',
    },
    {
      blockId: 'tapas-warm-vegana',
      vibe: 'Mediterran, frisch, überraschend – komplett pflanzlich.',
      label: 'Vegan & leicht',
      color: '#7A1E1E',
      imageSrc: '/images/timorossi-tapas-vegana.webp',
    },
  ];

  const recommendedBlocks = recommendationsData.map(rec => {
    const block = MENU_BLOCKS.find(b => b.id === rec.blockId);
    if (!block) return null;
    return { ...block, ...rec };
  });
  
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
    setLightboxOpen(true);
  };
  
  const allCollageImages = [collageImages.large, collageImages.small1, collageImages.small2];

  const plugin = useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false })
  )

  const carouselImages = [
    { src: "/images/timorossi-tapas-shrimps.webp", alt: "Tapas mit Garnelen" },
    { src: "/images/timorossi-tapas-bratkartoffeln.webp", alt: "Bratkartoffel-Tapas" },
    { src: "/images/timorossi-tapas-honighähnchen.webp", alt: "Tapas mit Honighähnchen" },
    { src: "/images/timorossi-tapas-kroketten.webp", alt: "Tapas-Kroketten" },
  ];

  return (
    <div className="-mt-20">
      <HeroSection />

      <section className="relative z-10 w-full md:-mt-40 -mt-24">
        <Carousel
          plugins={[plugin.current]}
          className="w-full"
          opts={{
              loop: true,
          }}
        >
          <CarouselContent className="-ml-4">
              {carouselImages.map((image, index) => (
              <CarouselItem key={index} className="pl-4 basis-full md:basis-1/2">
                  <Image
                      src={image.src}
                      width={960}
                      height={540}
                      alt={image.alt}
                      className="w-full aspect-[16/9] object-cover"
                  />
              </CarouselItem>
              ))}
          </CarouselContent>
        </Carousel>
      </section>
      
      <AnimateIn>
        <CulinaryTeaser />
      </AnimateIn>

      <section className="bg-secondary/50 py-16 md:py-24">
       <AnimateIn>
        <div className="container max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            
            <div className="text-left">
              <span className="font-logo tracking-wider" style={{ color: '#A3471F' }}>UNSERE ATMOSPHÄRE</span>
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
                Spanien am Tisch.
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Tapas sind nicht “ein Gericht”. Tapas sind ein Abend. Man bestellt zusammen, stellt alles in die Mitte, probiert, teilt und bleibt länger sitzen.
              </p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-start">
                  <Check className="h-5 w-5 mr-3 mt-1 flex-shrink-0" style={{ color: '#A3471F' }} />
                  <span className="text-foreground">Für den Tisch gemacht</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 mr-3 mt-1 flex-shrink-0" style={{ color: '#A3471F' }} />
                  <span className="text-foreground">Perfekt mit Wein & Drinks</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 mr-3 mt-1 flex-shrink-0" style={{ color: '#A3471F' }} />
                  <span className="text-foreground">Ideal für Freunde & Dates</span>
                </li>
              </ul>
              <Button asChild style={{ backgroundColor: '#A3471F' }}>
                <Link href="/speisen#kalte-tapas">
                  Tapas auswählen
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-2 grid-rows-2 gap-4 h-[450px] lg:h-[500px]">
              <div 
                className="col-span-2 row-span-1 relative rounded-2xl overflow-hidden shadow-lg group cursor-pointer"
                style={{borderRadius: '16px', boxShadow: '0 20px 40px rgba(0,0,0,0.08)'}}
                onClick={() => openLightbox(0)}
              >
                <Image
                    src={collageImages.large.src}
                    alt={collageImages.large.alt}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 1023px) 90vw, 50vw"
                    data-ai-hint={collageImages.large.hint}
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div 
                className="col-span-1 row-span-1 relative rounded-2xl overflow-hidden shadow-lg group cursor-pointer"
                style={{borderRadius: '16px', boxShadow: '0 20px 40px rgba(0,0,0,0.08)'}}
                onClick={() => openLightbox(1)}
              >
                <Image
                    src={collageImages.small1.src}
                    alt={collageImages.small1.alt}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 1023px) 45vw, 25vw"
                    data-ai-hint={collageImages.small1.hint}
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div 
                className="col-span-1 row-span-1 relative rounded-2xl overflow-hidden shadow-lg group cursor-pointer"
                style={{borderRadius: '16px', boxShadow: '0 20px 40px rgba(0,0,0,0.08)'}}
                onClick={() => openLightbox(2)}
              >
                <Image
                    src={collageImages.small2.src}
                    alt={collageImages.small2.alt}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 1023px) 45vw, 25vw"
                    data-ai-hint={collageImages.small2.hint}
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>

          </div>
        </div>
        </AnimateIn>
      </section>

      <section className="container py-16 md:py-24">
        <AnimateIn>
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Unsere Empfehlungen</h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">Drei kuratierte Auswahlen für einen unvergesslichen Abend.</p>
        </div>
        </AnimateIn>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-20 md:gap-y-24 max-w-7xl mx-auto mt-24">
          {recommendedBlocks.filter((b): b is NonNullable<typeof b> & { imageSrc: string } => b !== null && !!b.imageSrc).map((block, i) => (
            <AnimateIn key={block.id} delay={i * 0.1}>
            <div 
              className="relative"
            >
               <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-56 z-10 transform-gpu transition-transform hover:scale-110 duration-300">
                <Image
                  src={block.imageSrc}
                  alt={`Tapas-Empfehlung: ${block.title}`}
                  width={224}
                  height={150}
                  className="drop-shadow-2xl object-contain"
                />
              </div>
              <div 
                className="p-6 rounded-lg flex flex-col transition-shadow hover:shadow-xl text-white h-full pt-20 text-center"
                style={{ backgroundColor: block.color }}
              >
                <div className="flex-grow">
                  <p className="text-sm text-white/90 mb-2">{block.label}</p>
                  <h3 className="font-headline text-2xl font-bold mb-3">{block.title}</h3>
                  <p className="text-white/80 text-sm mb-4 min-h-[40px]">{block.vibe}</p>
                </div>
                <div className="flex justify-between items-end mt-4">
                  <p className="font-mono text-xl font-bold">{block.price}</p>
                  <Button asChild variant="link" className="p-0 h-auto text-white hover:text-white/90">
                    <Link href={`/speisen#${block.id}`} className="group">
                      Details
                      <span aria-hidden="true" className="ml-1 transition-transform group-hover:translate-x-1">→</span>
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
            </AnimateIn>
          ))}
        </div>
      </section>

      <AnimateIn><PaellaNights /></AnimateIn>
      <AnimateIn><GalleryPreview /></AnimateIn>
      <AnimateIn><ContactSnippet /></AnimateIn>
      
      {lightboxOpen && (
        <Lightbox
          images={allCollageImages.map(img => ({ src: img.src, alt: img.alt, caption: img.caption }))}
          selectedIndex={selectedIndex}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </div>
  );
}
