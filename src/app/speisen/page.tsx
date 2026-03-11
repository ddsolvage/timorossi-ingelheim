
'use client';
import { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MENU_BLOCKS, DESSERT_ITEMS } from '@/lib/menu-data';
import type { MenuBlock } from '@/lib/menu-data';
import { Separator } from '@/components/ui/separator';
import { Wine, Cake } from "lucide-react";
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { ImagePlaceholder } from '@/lib/placeholder-images';

const SubNav = () => {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const sections = [
    { id: 'kalte-tapas', label: 'Kalte Tapas' },
    { id: 'warme-tapas', label: 'Warme Tapas' },
    { id: 'einzeltapas', label: 'Einzeln & Kombiniert' },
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
            Wählen Sie eine unserer Tapas-Auswahlen oder stellen Sie sich Ihre eigenen Favoriten zusammen.
          </p>
        </div>
      </section>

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

      <section id="kalte-tapas" className="container pt-16 md:pt-24 scroll-mt-32">
        <div className="text-center mb-12 md:mb-16">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Kalte Tapas</h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">Beginnen Sie Ihr Geschmackserlebnis mit unseren frischen und leichten kalten Tapas-Blöcken.</p>
        </div>
        <div className="space-y-24 md:space-y-32">
          {kalteBlocks.map((block, index) => {
            const image = PlaceHolderImages.find(p => p.id === block.imageId);
            if (!image) return null;

            const imageContent = (
              <div className="relative w-full h-80 md:h-full rounded-2xl overflow-hidden shadow-2xl group">
                  <Image src={image.imageUrl} alt={image.description} fill className="object-cover" data-ai-hint={image.imageHint} placeholder="blur" blurDataURL={image.blurDataURL} sizes="(max-width: 768px) 100vw, 50vw"/>
              </div>
            );

            const textContent = (
              <div className="py-4">
                <Badge variant="secondary" className="mb-4">{block.temp === 'cold' ? 'Kalt' : 'Warm'}</Badge>
                <h3 className="font-headline text-4xl md:text-5xl font-bold text-primary">{block.title}</h3>
                <p className="mt-4 text-lg text-muted-foreground">{block.description}</p>
                <Separator className="my-8"/>
                <ul className="space-y-3">
                  {block.items.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                        <span className="text-primary mr-4 mt-1.5 text-xs">●</span>
                        <span className="text-foreground/90">{item.text}</span>
                    </li>
                  ))}
                </ul>
                <p className="font-mono text-3xl font-bold text-foreground mt-8">{block.price}</p>
              </div>
            );

            return (
              <div key={block.id} className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                {index % 2 === 0 ? (
                  <>
                    <div className="transform -rotate-2 group-hover:rotate-0 transition-transform duration-300">{imageContent}</div>
                    <div>{textContent}</div>
                  </>
                ) : (
                  <>
                    <div className="md:order-2 transform rotate-2 group-hover:rotate-0 transition-transform duration-300">{imageContent}</div>
                    <div className="md:order-1">{textContent}</div>
                  </>
                )}
              </div>
            )
          })}
        </div>
      </section>

      <Separator className="container max-w-5xl mx-auto mt-16 md:mt-24" />

      <section id="warme-tapas" className="container py-16 md:py-24 scroll-mt-32">
        <div className="text-center mb-12 md:mb-16">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Warme Tapas</h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">Setzen Sie Ihre kulinarische Reise mit herzhaften und aromatischen warmen Tapas fort.</p>
        </div>
        <div className="space-y-24 md:space-y-32">
          {warmeBlocks.map((block, index) => {
            const image = PlaceHolderImages.find(p => p.id === block.imageId);
            if (!image) return null;

            const imageContent = (
              <div className="relative w-full h-80 md:h-full rounded-2xl overflow-hidden shadow-2xl group">
                  <Image src={image.imageUrl} alt={image.description} fill className="object-cover" data-ai-hint={image.imageHint} placeholder="blur" blurDataURL={image.blurDataURL} sizes="(max-width: 768px) 100vw, 50vw"/>
              </div>
            );

            const textContent = (
              <div className="py-4">
                <Badge variant="secondary" className="mb-4">{block.temp === 'cold' ? 'Kalt' : 'Warm'}</Badge>
                <h3 className="font-headline text-4xl md:text-5xl font-bold text-primary">{block.title}</h3>
                <p className="mt-4 text-lg text-muted-foreground">{block.description}</p>
                <Separator className="my-8"/>
                <ul className="space-y-3">
                  {block.items.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                        <span className="text-primary mr-4 mt-1.5 text-xs">●</span>
                        <span className="text-foreground/90">{item.text}</span>
                    </li>
                  ))}
                </ul>
                <p className="font-mono text-3xl font-bold text-foreground mt-8">{block.price}</p>
              </div>
            );

            return (
              <div key={block.id} className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                {(kalteBlocks.length + index) % 2 === 0 ? (
                  <>
                    <div className="transform -rotate-2 group-hover:rotate-0 transition-transform duration-300">{imageContent}</div>
                    <div>{textContent}</div>
                  </>
                ) : (
                  <>
                    <div className="md:order-2 transform rotate-2 group-hover:rotate-0 transition-transform duration-300">{imageContent}</div>
                    <div className="md:order-1">{textContent}</div>
                  </>
                )}
              </div>
            )
          })}
        </div>
      </section>

      <section id="einzeltapas" className="container py-16 md:py-24 my-16 md:my-24 scroll-mt-32">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Einzeln &amp; Kombiniert</h2>
          <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
            Stellen Sie sich Ihre eigene Auswahl zusammen oder ergänzen Sie Ihr Menü mit einzelnen Favoriten.
          </p>
          
          <div className="mt-12 text-left bg-card/50 p-8 rounded-2xl border">
            <h3 className="font-headline text-2xl text-center mb-6">Warme Tapas einzeln</h3>
            <p className="text-center text-muted-foreground mb-6">Alle warmen Speisen aus unseren Blöcken sind auch als einzelne Tapa erhältlich.</p>
             <div className="space-y-4 max-w-md mx-auto">
                <div className="flex justify-between items-baseline text-lg"><p>Vegetarisch/Vegan</p><div className="flex-1 border-b-2 border-dotted mx-4"></div><p className="font-mono">7,00 €</p></div>
                <div className="flex justify-between items-baseline text-lg"><p>Fleisch/Käse</p><div className="flex-1 border-b-2 border-dotted mx-4"></div><p className="font-mono">8,00 €</p></div>
                <div className="flex justify-between items-baseline text-lg"><p>Fisch</p><div className="flex-1 border-b-2 border-dotted mx-4"></div><p className="font-mono">9,00 €</p></div>
              </div>

            <Separator className="my-10" />
            
             <h3 className="font-headline text-2xl text-center mb-6">Trilogie von kalten Tapas</h3>
             <p className="text-center text-muted-foreground mb-6">3 kalte Tapas aus unserer Vitrine als Trilogie bestellen.</p>
              <div className="space-y-4 max-w-md mx-auto">
                 <div className="flex justify-between items-baseline text-lg"><p>Preis pro Stück</p><div className="flex-1 border-b-2 border-dotted mx-4"></div><p className="font-mono">6,50 €</p></div>
              </div>

            <Separator className="my-10" />

            <h3 className="font-headline text-2xl text-center mb-6">DELICIA</h3>
            <p className="text-center text-muted-foreground mb-6">Besondere Empfehlungen des Hauses.</p>
             <div className="space-y-4 max-w-lg mx-auto">
                <div className="flex justify-between items-baseline text-lg">
                    <p>Gambas al ajillo</p>
                    <div className="flex-1 border-b-2 border-dotted mx-4"></div>
                    <p className="font-mono shrink-0">16,50 €</p>
                </div>
                 <p className="text-sm text-muted-foreground -mt-2">frisch aus der Pfanne mit Aioli und Brot</p>
                <div className="flex justify-between items-baseline text-lg pt-4">
                    <p>Große Portion Patatas Bravas</p>
                    <div className="flex-1 border-b-2 border-dotted mx-4"></div>
                    <p className="font-mono shrink-0">8,50 €</p>
                </div>
                 <p className="text-sm text-muted-foreground -mt-2">in roter Mojosauce</p>
              </div>
          </div>
        </div>
      </section>

      <Separator className="container max-w-5xl mx-auto" />
      
      <section id="dessert" className="container py-16 md:py-24 scroll-mt-32">
        <div className="text-center mb-12 md:mb-16 max-w-2xl mx-auto">
            <Cake className="h-10 w-10 text-primary mx-auto mb-4" />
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
