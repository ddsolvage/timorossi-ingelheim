'use client';
import { Button } from "@/components/ui/button";
import { useReservation } from "@/context/reservation-context";
import { Wine, MessageSquareQuote, Check, ChevronDown } from "lucide-react";
import { DISHES, MENU_BLOCKS, SINGLE_TAPAS_IDS } from '@/lib/menu-data';
import type { Dish } from '@/lib/menu-data';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function SpeisenPage() {
  const { openModal } = useReservation();

  const singleTapas = SINGLE_TAPAS_IDS.map(id => DISHES[id]).filter(Boolean);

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

  const DishItem = ({ dish }: { dish: Dish }) => (
    <div>
      <div className="flex justify-between items-baseline gap-4">
        <h3 className="font-headline text-lg md:text-xl text-foreground">{dish.name_de}</h3>
        <div className="flex-1 border-b border-dotted border-border/70"></div>
        {dish.price && <p className="font-mono text-sm text-foreground">{dish.price}</p>}
      </div>
      <p className="text-muted-foreground text-sm mt-1">{dish.desc_de}</p>
    </div>
  );

  return (
    <>
      {/* Hero Section */}
      <section className="bg-secondary/50 border-b">
        <div className="container text-center py-16 md:py-24">
          <h1 className="font-headline text-4xl font-bold md:text-5xl lg:text-6xl">
            Tapas zum Teilen
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Erleben Sie authentische spanische Esskultur. Bei uns steht das gemeinsame Genießen im Mittelpunkt.
          </p>
        </div>
      </section>

      {/* Guide Card Section */}
      <section className="container py-12 md:py-16">
        <Card className="max-w-4xl mx-auto shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 font-headline text-2xl">
              <MessageSquareQuote className="h-6 w-6 text-primary"/>
              So genießt ihr bei uns
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            <GuideStep
              icon={Check}
              title="1. Wählt euer Menü"
              description="Wir empfehlen 3 Tapas pro Person, eine Mischung aus kalt und warm."
            />
            <GuideStep
              icon={Check}
              title="2. Teilen ist alles"
              description="Die Tapas werden in die Tischmitte gestellt. Jeder probiert von allem."
            />
            <GuideStep
              icon={Check}
              title="3. Gang für Gang"
              description="Wir servieren die Gerichte nach und nach, damit ihr entspannt genießen könnt."
            />
            <GuideStep
              icon={Check}
              title="4. Lust auf mehr?"
              description="Bestellt jederzeit einzelne Tapas aus unserer Auswahl dazu."
            />
          </CardContent>
        </Card>
      </section>

      {/* Menu Blocks Section */}
      <div className="container pb-12 md:pb-20">
        <div className="max-w-3xl mx-auto space-y-12">
            {MENU_BLOCKS.map((block) => (
              <section key={block.id}>
                <div className="text-center mb-8">
                  <h2 className="font-headline text-3xl md:text-4xl text-primary">{block.title}</h2>
                  <p className="mt-2 text-muted-foreground">{block.short_de}</p>
                   {block.sharing_hint && <p className="mt-2 font-semibold text-sm">{block.sharing_hint}</p>}
                </div>
                <div className="space-y-6">
                  {block.dishIds.map((dishId) => {
                    const dish = DISHES[dishId];
                    if (!dish) return null;
                    return <DishItem key={dishId} dish={dish} />;
                  })}
                </div>
              </section>
            ))}
        </div>

         {/* Singles Section */}
        <div className="max-w-3xl mx-auto mt-16">
           <Accordion type="single" collapsible>
                <AccordionItem value="item-1" className="border-none">
                    <AccordionTrigger className="text-lg font-semibold text-muted-foreground hover:no-underline hover:text-foreground justify-center">
                       <span className="flex items-center gap-2">
                         Einzelne Tapas anzeigen
                         <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
                       </span>
                    </AccordionTrigger>
                    <AccordionContent>
                       <div className="space-y-6 pt-8">
                         {singleTapas.map((dish) => (
                           dish ? <DishItem key={dish.name_es} dish={dish} /> : null
                         ))}
                       </div>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
      </div>
      
      {/* Reservation CTA Section */}
      <section className="bg-foreground text-background">
        <div className="container py-16 md:py-20 text-center">
            <Wine className="h-10 w-10 text-[#b89b5e] mx-auto mb-4" />
            <h2 className="font-headline text-4xl text-[#b89b5e]">Begleitende Weine</h2>
            <p className="max-w-2xl mx-auto mt-4 text-muted">
                Unsere Weinkarte umfasst über 40 Positionen aus Rheinhessen, der Pfalz, Spanien und Italien. Fragen Sie uns nach der perfekten Empfehlung.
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