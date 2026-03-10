'use client';
import { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { MENU_BLOCKS, DESSERT_ITEMS } from '@/lib/menu-data';
import type { MenuBlock } from '@/lib/menu-data';
import { Separator } from '@/components/ui/separator';
import { Wine, Info } from "lucide-react";
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import Link from 'next/link';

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
  const kalteBlocks = MENU_BLOCKS.filter(b => b.temp === 'cold');
  const warmeBlocks = MENU_BLOCKS.filter(b => b.temp === 'warm');

  return (
    <>
      {/* 1. Hero Section */}
      <section
        className="relative border-b bg-cover bg-center text-white"
        style={{ backgroundImage: "url('/images/timorossi-speisekarte.webp')" }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="container relative z-10 text-center py-16 md:py-24">
          <h1 className="font-headline text-4xl font-bold md:text-5xl lg:text-6xl">
            Tapas für den Tisch
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-primary-foreground/90 leading-relaxed">
            Bei Timorossi bestellt man Tapas für den Tisch. Kleine Gerichte werden gemeinsam probiert, geteilt und genossen.
          </p>
          <p className="mt-4 max-w-3xl mx-auto text-base text-primary-foreground/90">
            Wählen Sie eine unserer Tapas-Auswahlen oder stellen Sie sich Ihre eigenen Favoriten zusammen.
          </p>
        </div>
      </section>

      {/* 2. Tapas explanation section */}
      <section id="erklrung" className="container py-16 md:py-24 scroll-mt-32">
        <Card className="relative max-w-4xl mx-auto shadow-lg bg-card/80 backdrop-blur-sm overflow-hidden">
           <div
            className="absolute top-0 left-0 w-16 h-16"
            style={{
              backgroundColor: 'hsl(var(--logo))',
              clipPath: 'polygon(0 0, 100% 0, 0 100%)',
            }}
          />
          <div
            className="absolute bottom-0 right-0 w-12 h-12"
            style={{
              backgroundColor: 'hsl(var(--primary))',
              borderRadius: '100% 0 0 0',
            }}
          />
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
      
      <SubNav />

      {/* 3. Kalte Tapas */}
      <section id="kalte-tapas" className="container pt-16 md:pt-24 scroll-mt-32">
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

      <Separator className="container max-w-5xl mx-auto mt-16 md:mt-24" />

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

            <div className="bg-card p-6 rounded-lg border md:col-span-2">
              <h3 className="font-headline text-2xl">DELICIA</h3>
              <p className="text-sm text-muted-foreground mt-2">Besondere Empfehlungen des Hauses.</p>
              <Separator className="my-4" />
              <div className="space-y-3">
                <div className="flex justify-between items-baseline text-sm">
                    <p className="text-muted-foreground">Gambas al ajillo frisch aus der Pfanne mit Aioli und Brot</p>
                    <div className="flex-1 border-b border-dotted mx-2"></div>
                    <p className="font-mono text-foreground">16,50 €</p>
                </div>
                <div className="flex justify-between items-baseline text-sm">
                    <p className="text-muted-foreground">Große Portion Patatas Bravas in roter Mojosauce</p>
                    <div className="flex-1 border-b border-dotted mx-2"></div>
                    <p className="font-mono text-foreground">8,50 €</p>
                </div>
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
                <Button size="lg" variant="outline" asChild className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                    <Link href="https://pages.resmio.com/bistro-timorossi/de" target="_blank">
                      Tisch reservieren
                    </Link>
                </Button>
            </div>
        </div>
      </section>
    </>
  );
}
