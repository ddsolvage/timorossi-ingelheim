
'use client';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { MENU_BLOCKS, DISHES, DESSERT_ITEMS } from '@/lib/menu-data';
import type { MenuBlock } from '@/lib/menu-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Separator } from '@/components/ui/separator';
import { useReservation } from '@/context/reservation-context';
import { Wine, Check, Info } from "lucide-react";
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

function MenuBlockCard({ block }: { block: MenuBlock }) {
  return (
    <Card id={block.id} className="flex flex-col h-full bg-card shadow-sm rounded-lg overflow-hidden scroll-mt-32">
      <CardHeader className="pb-4">
        <Badge variant="outline" className="w-fit font-normal text-xs mb-2">
            {block.temp === 'cold' ? 'Kalt' : 'Warm'}
        </Badge>
        <div className="flex justify-between items-baseline gap-4">
          <CardTitle className="font-headline text-2xl md:text-3xl text-primary">{block.title}</CardTitle>
          <p className="font-mono text-lg font-bold text-foreground shrink-0">{block.price}</p>
        </div>
      </CardHeader>
      <CardContent className="flex-grow pt-0">
        <Separator className="mb-6"/>
        <TooltipProvider delayDuration={100}>
          <ul className="space-y-4 leading-relaxed">
            {block.items.map((item, index) => (
              <li key={index} className="flex items-start">
                <span className="text-primary mr-3 mt-1.5 text-xs">●</span>
                <span className="text-muted-foreground">
                  {item.text}
                  {item.tooltip && (
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button className="inline-flex align-middle ml-2 -translate-y-px p-0 border-none bg-transparent cursor-pointer">
                          <Info className="h-4 w-4 text-muted-foreground/60 hover:text-primary transition-colors" />
                        </button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>{item.tooltip}</p>
                      </TooltipContent>
                    </Tooltip>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </TooltipProvider>
      </CardContent>
    </Card>
  );
}

const SubNav = () => {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const sections = [
    { id: 'erklrung', label: 'Erklärung' },
    { id: 'kalte-tapas', label: 'Kalte Tapas' },
    { id: 'warme-tapas', label: 'Warme Tapas' },
    { id: 'einzeltapas', label: 'Einzeltapas' },
    { id: 'dessert', label: 'Dessert' },
  ];
  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observer.current = new IntersectionObserver(
      (entries) => {
        const intersectingEntry = entries.find(entry => entry.isIntersecting);
        if (intersectingEntry) {
          setActiveSection(intersectingEntry.target.id);
        }
      },
      { rootMargin: '-25% 0px -75% 0px' }
    );

    const { current: currentObserver } = observer;

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) {
        currentObserver.observe(element);
      }
    });

    return () => {
        sections.forEach((section) => {
            const element = document.getElementById(section.id);
            if (element) {
                currentObserver.unobserve(element);
            }
        });
    };
  }, []);

  return (
    <div className="sticky top-20 z-40 bg-background/95 backdrop-blur-sm border-b">
      <nav className="container flex items-center justify-center">
        <div className="flex gap-4 overflow-x-auto py-3 no-scrollbar md:gap-8 snap-x snap-mandatory">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(section.id)?.scrollIntoView({
                  behavior: 'smooth'
                });
              }}
              className={cn(
                'snap-center shrink-0 whitespace-nowrap px-1 text-sm font-medium transition-colors hover:text-primary',
                activeSection === section.id
                  ? 'text-primary'
                  : 'text-muted-foreground'
              )}
            >
              {section.label}
            </a>
          ))}
        </div>
      </nav>
    </div>
  );
};


// Main Page Component
export default function SpeisenPage() {
  const { openModal } = useReservation();
  
  const kalteBlocks = MENU_BLOCKS.filter(b => b.temp === 'cold');
  const warmeBlocks = MENU_BLOCKS.filter(b => b.temp === 'warm');

  const collageImages = {
    large: PlaceHolderImages.find(p => p.id === 'culinary-1'),
    small1: PlaceHolderImages.find(p => p.id === 'gallery-2'),
    small2: PlaceHolderImages.find(p => p.id === 'culinary-3'),
  }

  const recommendationsData = [
    {
      blockId: 'tapas-kalt-clasica',
      vibe: 'Der perfekte Einstieg – einmal quer durch Spanien.',
      label: 'Ideal für den ersten Besuch',
    },
    {
      blockId: 'tapas-warm-carne',
      vibe: 'Herzhaft, warm, intensiv – Tapas wie in einer spanischen Bar.',
      label: 'Für Fleischliebhaber',
    },
    {
      blockId: 'tapas-warm-vegana',
      vibe: 'Mediterran, frisch, überraschend – komplett pflanzlich.',
      label: 'Vegan & leicht',
    },
  ];

  const recommendedBlocks = recommendationsData.map(rec => {
    const block = MENU_BLOCKS.find(b => b.id === rec.blockId);
    if (!block) return null;
    return { ...block, ...rec };
  });

  return (
    <>
      <SubNav />

      {/* 1. Hero Section */}
      <section className="border-b">
        <div className="container text-center py-16 md:py-24">
          <h1 className="font-headline text-4xl font-bold md:text-5xl lg:text-6xl">
            Tapas zum Teilen.
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground leading-relaxed">
            Bei Timorossi bestellt man Tapas für den Tisch.
            Mehrere kleine Gerichte werden gemeinsam probiert und geteilt.
          </p>
          <p className="mt-4 max-w-3xl mx-auto text-base text-muted-foreground">
            Wählen Sie eine unserer Tapas-Auswahlen oder stellen Sie sich Ihre eigenen Favoriten zusammen.
          </p>
          <div className="mt-8">
            <Button size="lg" onClick={openModal}>
              Tisch reservieren
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Tapas explanation section */}
      <section id="erklrung" className="container py-16 md:py-24 scroll-mt-32">
        <Card className="max-w-4xl mx-auto shadow-lg bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-center font-headline text-3xl">
              So funktioniert Tapas bei uns
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-y-8 md:gap-x-4 pt-6 text-center">
            <div className="md:px-4">
              <h3 className="font-headline text-xl font-semibold">Tapas zum Teilen</h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">Tapas werden traditionell gemeinsam bestellt und in der Mitte des Tisches geteilt.</p>
            </div>
            <div className="md:border-x md:px-8">
              <h3 className="font-headline text-xl font-semibold">Unsere Tapas-Blöcke</h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">Unsere Küchenchefs stellen verschiedene Tapas-Auswahlen zusammen, die perfekt miteinander harmonieren.</p>
            </div>
            <div className="md:px-4">
              <h3 className="font-headline text-xl font-semibold">Auch einzeln möglich</h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">Warme Tapas können auch einzeln bestellt werden.</p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* 2.5 Immersive Section */}
      <section className="bg-secondary/50 py-16 md:py-24">
        <div className="container max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            
            <div className="text-left">
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground mb-6">
                Spanien am Tisch.
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Tapas sind nicht “ein Gericht”. Tapas sind ein Abend. Man bestellt zusammen, stellt alles in die Mitte, probiert, teilt und bleibt länger sitzen.
              </p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-primary mr-3 mt-1 flex-shrink-0" />
                  <span className="text-muted-foreground">Für den Tisch gemacht</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-primary mr-3 mt-1 flex-shrink-0" />
                  <span className="text-muted-foreground">Perfekt mit Wein & Drinks</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-primary mr-3 mt-1 flex-shrink-0" />
                  <span className="text-muted-foreground">Ideal für Freunde & Dates</span>
                </li>
              </ul>
              <Button asChild variant="link" className="p-0 h-auto text-base text-primary font-semibold group">
                <Link href="#kalte-tapas">
                  Tapas auswählen
                  <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </Button>
            </div>

            {collageImages.large && collageImages.small1 && collageImages.small2 && (
              <div className="grid grid-cols-2 grid-rows-2 gap-4 h-[450px] lg:h-[500px]">
                <div className="col-span-1 row-span-2 relative rounded-lg overflow-hidden shadow-md">
                  <Image
                      src={collageImages.large.imageUrl}
                      alt={collageImages.large.description}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1023px) 50vw, 25vw"
                      data-ai-hint={collageImages.large.imageHint}
                      placeholder="blur"
                      blurDataURL={collageImages.large.blurDataURL}
                    />
                </div>
                <div className="col-span-1 row-span-1 relative rounded-lg overflow-hidden shadow-md">
                  <Image
                      src={collageImages.small1.imageUrl}
                      alt={collageImages.small1.description}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1023px) 25vw, 12.5vw"
                      data-ai-hint={collageImages.small1.imageHint}
                      placeholder="blur"
                      blurDataURL={collageImages.small1.blurDataURL}
                    />
                </div>
                <div className="col-span-1 row-span-1 relative rounded-lg overflow-hidden shadow-md">
                  <Image
                      src={collageImages.small2.imageUrl}
                      alt={collageImages.small2.description}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1023px) 25vw, 12.5vw"
                      data-ai-hint={collageImages.small2.imageHint}
                      placeholder="blur"
                      blurDataURL={collageImages.small2.blurDataURL}
                    />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* NEW RECOMMENDATIONS SECTION */}
      <section className="container py-16 md:py-24">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Unsere Empfehlungen</h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">Drei kuratierte Auswahlen für einen unvergesslichen Abend.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {recommendedBlocks.filter((b): b is NonNullable<typeof b> => b !== null).map(block => (
            <div key={block.id} className="bg-card p-6 rounded-lg border border-border flex flex-col transition-shadow hover:shadow-md">
              <div className="flex-grow">
                <div className="w-12 h-1 bg-primary mb-4" /> {/* Accent line */}
                <p className="text-sm font-semibold text-primary mb-2">{block.label}</p>
                <h3 className="font-headline text-2xl font-bold mb-3">{block.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{block.vibe}</p>
              </div>
              <div className="flex justify-between items-end mt-4">
                <p className="font-mono text-xl font-bold">{block.price}</p>
                <Button asChild variant="link" className="p-0 h-auto text-primary">
                  <Link href={`#${block.id}`} className="font-semibold group">
                    Zum Block
                    <span aria-hidden="true" className="ml-1 transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      <Separator className="container max-w-5xl mx-auto" />

      {/* 3. Kalte Tapas */}
      <section id="kalte-tapas" className="container py-16 md:py-24 scroll-mt-32">
        <div className="text-center mb-12 md:mb-16">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Kalte Tapas</h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">Beginnen Sie Ihr Geschmackserlebnis mit unseren frischen und leichten kalten Tapas-Blöcken.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {kalteBlocks.map(block => (
              <MenuBlockCard key={block.id} block={block} />
            ))}
        </div>
      </section>

      <Separator className="container max-w-5xl mx-auto" />

      {/* 4. Warme Tapas */}
      <section id="warme-tapas" className="container py-16 md:py-24 scroll-mt-32">
        <div className="text-center mb-12 md:mb-16">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Warme Tapas</h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">Setzen Sie Ihre kulinarische Reise mit herzhaften und aromatischen warmen Tapas fort.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {warmeBlocks.map(block => (
              <MenuBlockCard key={block.id} block={block} />
            ))}
        </div>
      </section>

      {/* 5. Einzeln & Kombiniert */}
      <section id="einzeltapas" className="container py-16 md:py-24 my-16 md:my-24 scroll-mt-32">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Einzeln &amp; Kombiniert</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
              Stellen Sie sich Ihre eigene Auswahl zusammen oder ergänzen Sie Ihr Menü mit einzelnen Favoriten.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            
            <div className="bg-card p-6 rounded-lg border">
              <h3 className="font-headline text-2xl">Warme Tapas einzeln</h3>
              <p className="text-sm text-muted-foreground mt-2">Alle warmen Speisen aus unseren Blöcken sind auch als einzelne Tapa erhältlich.</p>
              <Separator className="my-4" />
              <div className="space-y-3">
                <div className="flex justify-between items-baseline text-sm"><p className="text-muted-foreground">Vegetarische oder vegane Tapa</p><div className="flex-1 border-b border-dotted mx-2"></div><p className="font-mono text-foreground">7,00 €</p></div>
                <div className="flex justify-between items-baseline text-sm"><p className="text-muted-foreground">Fleisch- oder Käse-Tapa</p><div className="flex-1 border-b border-dotted mx-2"></div><p className="font-mono text-foreground">8,00 €</p></div>
                <div className="flex justify-between items-baseline text-sm"><p className="text-muted-foreground">Fisch-Tapa</p><div className="flex-1 border-b border-dotted mx-2"></div><p className="font-mono text-foreground">9,00 €</p></div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border">
              <h3 className="font-headline text-2xl">Trilogie von kalten Tapas</h3>
              <p className="text-sm text-muted-foreground mt-2">3 kalte Tapas aus unserer Vitrine als Trilogie bestellen.</p>
              <Separator className="my-4" />
              <div className="space-y-3">
                 <div className="flex justify-between items-baseline text-sm"><p className="text-muted-foreground">Preis pro Stück</p><div className="flex-1 border-b border-dotted mx-2"></div><p className="font-mono text-foreground">6,50 €</p></div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Separator className="container max-w-5xl mx-auto" />
      
      {/* 6. Dessert */}
      <section id="dessert" className="container py-16 md:py-24 scroll-mt-32">
        <div className="text-center mb-12 md:mb-16">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Postre | Dessert</h2>
        </div>
        <div className="max-w-2xl mx-auto">
          <div className="space-y-8 text-center">
            {DESSERT_ITEMS.map((item) => (
              <div key={item.name}>
                <h3 className="text-xl font-headline tracking-wider font-semibold">{item.name}</h3>
                {item.description && <p className="text-sm text-muted-foreground">{item.description}</p>}
                <p className="font-mono mt-1">{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* 7. Reservation CTA Section */}
      <section className="bg-foreground text-background">
        <div className="container py-16 md:py-20 text-center">
            <Wine className="h-10 w-10 text-primary mx-auto mb-4" />
            <h2 className="font-headline text-4xl text-primary">Begleitende Weine</h2>
            <p className="max-w-2xl mx-auto mt-4 text-background/80">
                Unsere Weinkarte umfasst über 40 Positionen. Fragen Sie uns nach der perfekten Empfehlung zu Ihren Tapas.
            </p>
            <div className="mt-8">
                <Button size="lg" variant="outline" onClick={openModal} className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                    Tisch reservieren
                </Button>
            </div>
        </div>
      </section>
    </>
  );
}
