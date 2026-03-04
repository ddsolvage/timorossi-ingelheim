'use client';
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter, SheetClose } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { MENU_BLOCKS, DISHES, ALLERGENS_MAP, TAGS_MAP, SINGLE_TAPAS_IDS } from '@/lib/menu-data';
import type { MenuBlock, Dish } from '@/lib/menu-data';
import { Separator } from '@/components/ui/separator';
import { useReservation } from '@/context/reservation-context';
import { Wine, Info, MessageSquareQuote, Check } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const GuideStep = ({ icon: Icon, title, description }: { icon: React.ElementType, title: string, description: string }) => (
    <div className="flex items-start gap-4">
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 flex-shrink-0">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <div>
        <h4 className="font-semibold text-foreground">{title}</h4>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );

function MenuBlockCard({ block, onDetailsClick }: { block: MenuBlock, onDetailsClick: () => void }) {
  return (
    <Card className="flex flex-col h-full bg-card/80 backdrop-blur-sm shadow-xl hover:shadow-2xl transition-shadow duration-300 border-border/50 rounded-lg overflow-hidden group">
      <CardHeader className="pb-4">
        <div className="flex justify-between items-start gap-4">
          <CardTitle className="font-headline text-2xl md:text-3xl text-primary">{block.title}</CardTitle>
          <p className="font-mono text-xl font-bold text-foreground whitespace-nowrap bg-primary/10 px-3 py-1 rounded-md">{block.price}</p>
        </div>
        <CardDescription className="pt-2 !mt-2">{block.short_de}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <Separator className="mb-4" />
        <ul className="space-y-4">
          {block.dishIds.map(dishId => {
            const dish = DISHES[dishId];
            if (!dish) return null;
            return (
              <li key={dishId} className="text-sm">
                <p className="font-semibold text-foreground">{dish.name_de}</p>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {dish.tags.map(tag => {
                    const tagInfo = TAGS_MAP[tag];
                    if(!tagInfo) return null;
                    return (
                        <Badge key={tag} variant="outline" className="px-2 py-0.5 text-xs font-normal border-primary/50 text-primary/80 bg-primary/5">
                            {tagInfo.label}
                        </Badge>
                    )
                  })}
                </div>
              </li>
            );
          })}
        </ul>
      </CardContent>
      <CardFooter className="bg-muted/50 p-4 mt-auto">
        <Button variant="link" className="font-semibold text-primary p-0 h-auto" onClick={onDetailsClick}>
            Details & Allergene <Info className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}

function DishDetailSheet({ block, open, onOpenChange }: { block: MenuBlock | null, open: boolean, onOpenChange: (open: boolean) => void }) {
  if (!block) return null;

  const allAllergens = new Set<string>();
  block.dishIds.forEach(id => {
    DISHES[id]?.allergens.forEach(allergen => allAllergens.add(allergen));
  });

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="max-h-[85vh] flex flex-col rounded-t-lg">
        <SheetHeader className="text-left">
          <SheetTitle className="font-headline text-3xl text-primary">{block.title}</SheetTitle>
          <SheetDescription>{block.short_de}</SheetDescription>
        </SheetHeader>
        <div className="flex-grow overflow-y-auto py-4 space-y-6 pr-6">
          {block.dishIds.map(dishId => {
            const dish = DISHES[dishId];
            if (!dish) return null;
            return (
              <div key={dishId}>
                <h4 className="font-headline text-xl font-semibold">{dish.name_de}</h4>
                <p className="text-muted-foreground mt-1">{dish.desc_de}</p>
                {dish.allergens.length > 0 && 
                  <p className="text-xs text-muted-foreground mt-1">Allergene: {dish.allergens.join(', ')}</p>
                }
              </div>
            );
          })}
        </div>
        {allAllergens.size > 0 && (
          <div className="border-t pt-4">
            <h5 className="font-semibold mb-2">Allergen-Legende</h5>
            <p className="text-xs text-muted-foreground grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-4 gap-y-1">
              {Array.from(allAllergens).sort().map(allergen => (
                 <span key={allergen}><span className="font-bold">{allergen}:</span> {ALLERGENS_MAP[allergen] || 'Unbekannt'}</span>
              ))}
            </p>
          </div>
        )}
         <SheetFooter className="mt-4">
          <SheetClose asChild>
            <Button>Schließen</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

// Main Page Component
export default function SpeisenPage() {
  const [selectedBlock, setSelectedBlock] = useState<MenuBlock | null>(null);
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
            <CardTitle className="flex items-center gap-3 font-headline text-2xl">
              <MessageSquareQuote className="h-6 w-6 text-primary"/>
              So genießt ihr bei uns
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            <GuideStep
              icon={Check}
              title="1. Menüblöcke wählen"
              description="Stellt euch aus kalten, warmen & süßen Blöcken euer Menü zusammen."
            />
            <GuideStep
              icon={Check}
              title="2. Teilen ist alles"
              description="Die Tapas werden in die Tischmitte gestellt, damit jeder probieren kann."
            />
             <GuideStep
              icon={Check}
              title="3. Empfehlung des Hauses"
              description="Wir empfehlen 3 Tapas pro Person für ein ausgewogenes Geschmackserlebnis."
            />
            <GuideStep
              icon={Check}
              title="4. Lust auf mehr?"
              description="Bestellt jederzeit einzelne Tapas aus unserer wechselnden Auswahl dazu."
            />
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
              <MenuBlockCard key={block.id} block={block} onDetailsClick={() => setSelectedBlock(block)} />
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
              <MenuBlockCard key={block.id} block={block} onDetailsClick={() => setSelectedBlock(block)} />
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
              <MenuBlockCard key={block.id} block={block} onDetailsClick={() => setSelectedBlock(block)} />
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

      {/* Sheet for details */}
      <DishDetailSheet
        block={selectedBlock}
        open={!!selectedBlock}
        onOpenChange={(isOpen) => { if (!isOpen) setSelectedBlock(null); }}
      />
    </>
  );
}
    