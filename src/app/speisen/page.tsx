'use client';
import { Button } from "@/components/ui/button";
import { useReservation } from "@/context/reservation-context";
import { Utensils, Wine } from "lucide-react";
import { DISHES, MENU_BLOCKS } from '@/lib/menu-data';
import type { Dish } from '@/lib/menu-data';

export default function SpeisenPage() {
  const { openModal } = useReservation();

  const tapasBlock = MENU_BLOCKS.find(block => block.id === 'tapas-block');
  const hauptspeisenBlock = MENU_BLOCKS.find(block => block.id === 'hauptspeisen-block');

  const DecorativeFork = () => (
    <div className="flex justify-center items-center my-8">
      <div className="w-20 h-px bg-border"></div>
      <Utensils className="h-5 w-5 mx-4 text-muted-foreground" />
      <div className="w-20 h-px bg-border"></div>
    </div>
  );
  
  return (
    <div className="container py-12 md:py-20">
      <div className="max-w-3xl mx-auto bg-card rounded-lg shadow-xl overflow-hidden">
        
        {tapasBlock && (
          <section className="relative p-8 md:p-12">
            <div className="absolute top-0 left-0 border-l border-t border-primary w-8 h-8 mt-4 ml-4 opacity-50"></div>
            <div className="text-center mb-10">
              <h1 className="font-headline text-4xl text-primary">{tapasBlock.title}</h1>
              <p className="text-sm font-semibold tracking-widest text-muted-foreground mt-1">WÖCHENTLICH WECHSELND</p>
              <p className="font-mono text-sm mt-2">{tapasBlock.price}</p>
              <p className="text-sm text-muted-foreground mt-4 max-w-prose mx-auto">{tapasBlock.short_de} {tapasBlock.sharing_hint}</p>
            </div>
            
            <div className="space-y-6">
              {tapasBlock.dishIds.map((dishId) => {
                const dish: Dish | undefined = DISHES[dishId];
                if (!dish) return null;
                return (
                  <div key={dishId}>
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-headline text-xl text-foreground">{dish.name_de}</h3>
                       <div className="flex-1 border-b border-dotted border-muted-foreground mx-4"></div>
                    </div>
                     <p className="text-muted-foreground text-sm mt-1">{dish.desc_de}</p>
                     <p className="text-xs text-muted-foreground/80 mt-1 italic">{dish.name_es}</p>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        <DecorativeFork />

        {hauptspeisenBlock && (
          <section className="p-8 md:p-12 pt-0">
            <div className="text-center mb-10">
              <h2 className="font-headline text-4xl text-primary">{hauptspeisenBlock.title}</h2>
              <p className="text-sm font-semibold tracking-widest text-muted-foreground mt-1">MEDITERRANE KLASSIKER</p>
              <p className="font-mono text-sm mt-2">{hauptspeisenBlock.price}</p>
               <p className="text-sm text-muted-foreground mt-4 max-w-prose mx-auto">{hauptspeisenBlock.short_de}</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {hauptspeisenBlock.dishIds.map((dishId) => {
                const dish: Dish | undefined = DISHES[dishId];
                if (!dish) return null;
                return (
                  <div key={dishId} className="bg-background/50 border border-border/50 rounded-lg p-6">
                    <h3 className="font-headline text-xl text-foreground">{dish.name_de}</h3>
                    <p className="text-muted-foreground text-sm mt-2">{dish.desc_de}</p>
                    <p className="text-xs text-muted-foreground/80 mt-1 italic">{dish.name_es}</p>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      
        {/* Weine Section */}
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
      </div>
    </div>
  );
}
