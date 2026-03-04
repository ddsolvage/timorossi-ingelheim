
'use client';
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { MENU_BLOCKS, DISHES, DESSERT_ITEMS } from '@/lib/menu-data';
import type { MenuBlock } from '@/lib/menu-data';
import { Separator } from '@/components/ui/separator';
import { useReservation } from '@/context/reservation-context';
import { Wine } from "lucide-react";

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

      {/* 5. Einzeln & Kombiniert */}
      <section className="container py-16 md:py-24 bg-muted/50 rounded-lg my-16 md:my-24">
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
      <section className="container py-16 md:py-24">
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
