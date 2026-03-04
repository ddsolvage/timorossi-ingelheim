
'use client';
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { MENU_BLOCKS, DISHES, SINGLE_TAPAS_IDS } from '@/lib/menu-data';
import type { MenuBlock } from '@/lib/menu-data';
import { Separator } from '@/components/ui/separator';
import { useReservation } from '@/context/reservation-context';
import { Wine } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

function MenuBlockCard({ block }: { block: MenuBlock }) {
  return (
    <Card className="flex flex-col h-full bg-card shadow-sm rounded-lg overflow-hidden">
      <CardHeader>
        <div className="flex justify-between items-start gap-4">
          <CardTitle className="font-headline text-2xl md:text-3xl text-primary">{block.title}</CardTitle>
          <p className="font-mono text-lg font-bold text-foreground pt-1">{block.price}</p>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <Separator className="mb-6" />
        <ul className="space-y-3">
          {block.items.map((item, index) => (
            <li key={index} className="flex items-start">
              <span className="text-primary mr-2 mt-1">•</span>
              <span className="text-muted-foreground">{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

// Main Page Component
export default function SpeisenPage() {
  const { openModal } = useReservation();
  
  const kalteBlocks = MENU_BLOCKS.filter(b => b.temp === 'cold');
  const warmeBlocks = MENU_BLOCKS.filter(b => b.temp === 'warm');
  const dessertBlocks = MENU_BLOCKS.filter(b => b.temp === 'dessert');
  const singleTapas = SINGLE_TAPAS_IDS.map(id => DISHES[id]).filter(Boolean);

  return (
    <>
      {/* 1. Hero Section */}
      <section className="bg-secondary/50 border-b">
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
      <section className="container py-16 md:py-24">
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
      
      <Separator className="container max-w-5xl mx-auto" />

      {/* 3. Kalte Tapas */}
      <section className="container py-16 md:py-24">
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
      <section className="container py-16 md:py-24">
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

      {/* 5. Einzeltapas */}
      <section className="container py-16 md:py-24 bg-muted/50 rounded-lg my-16 md:my-24">
        <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Einzelne Tapas</h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              Noch nicht satt? Oder einfach nur Lust auf eine bestimmte Kleinigkeit? Stellt euch eure Auswahl selbst zusammen oder ergänzt euer Menü.
            </p>
        </div>
        <div className="max-w-3xl mx-auto mt-12">
           <Accordion type="single" collapsible className="bg-background rounded-lg px-6 shadow">
                <AccordionItem value="item-1" className="border-b-0">
                    <AccordionTrigger className="text-lg font-semibold text-foreground hover:no-underline justify-center py-4">
                       <span className="flex items-center gap-2">
                         Einzelne Tapas anzeigen
                       </span>
                    </AccordionTrigger>
                    <AccordionContent>
                       <div className="space-y-8 pt-4 border-t">
                         {singleTapas.map((dish) => {
                           if (!dish) return null;
                            return (
                                <div key={dish.name_es}>
                                    <div className="flex justify-between items-baseline gap-4">
                                        <h3 className="font-headline text-lg md:text-xl text-foreground">{dish.name_de}</h3>
                                        <div className="flex-1 border-b border-dotted border-border/70"></div>
                                        {dish.price && <p className="font-mono text-sm text-foreground">{dish.price}</p>}
                                    </div>
                                    <p className="text-muted-foreground text-sm mt-1">{dish.desc_de}</p>
                                </div>
                            )
                         })}
                       </div>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
      </section>

      <Separator className="container max-w-5xl mx-auto" />
      
      {/* 6. Dessert */}
      <section className="container py-16 md:py-24">
        <div className="text-center mb-12 md:mb-16">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Süßer Abschluss</h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">Der krönende Abschluss eines jeden spanischen Festmahls.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {dessertBlocks.map(block => (
              <MenuBlockCard key={block.id} block={block} />
            ))}
        </div>
      </section>
      
      {/* 7. Reservation CTA Section */}
      <section className="bg-foreground text-background">
        <div className="container py-16 md:py-20 text-center">
            <Wine className="h-10 w-10 text-[#b89b5e] mx-auto mb-4" />
            <h2 className="font-headline text-4xl text-[#b89b5e]">Begleitende Weine</h2>
            <p className="max-w-2xl mx-auto mt-4 text-muted">
                Unsere Weinkarte umfasst über 40 Positionen. Fragen Sie uns nach der perfekten Empfehlung zu Ihren Tapas.
            </p>
            <div className="mt-8">
                <Button size="lg" variant="outline" onClick={openModal} className="border-[#b89b5e] text-[#b89b5e] hover:bg-[#b89b5e] hover:text-foreground">
                    Tisch reservieren
                </Button>
            </div>
        </div>
      </section>
    </>
  );
}
