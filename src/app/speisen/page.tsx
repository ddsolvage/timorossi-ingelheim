'use client';
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { useReservation } from "@/context/reservation-context";
import Link from "next/link";

export default function SpeisenPage() {
  const { openModal } = useReservation();
  const menuSections = [
    {
      id: "tapas",
      title: "Wöchentlich wechselnde Tapas",
      description: "Unsere Leidenschaft gilt den kleinen Köstlichkeiten. Jede Woche stellen wir eine neue, raffinierte Auswahl an Tapas für Sie zusammen – mal klassisch, mal modern interpretiert, aber immer mit den besten Zutaten und einer Prise Kreativität zubereitet. Perfekt zum Teilen, Entdecken und Genießen.",
      items: ["Patatas Bravas", "Gambas al Ajillo", "Pimientos de Padrón", "Chorizo al Vino", "Tortilla Española"]
    },
     {
      id: "mediterran",
      title: "Mediterrane Gerichte",
      description: "Neben unseren Tapas servieren wir Ihnen ehrliche, mediterrane Hauptgerichte. Freuen Sie sich auf frischen Fisch, zartes Fleisch und saisonale vegetarische Kreationen, die den Geschmack des Südens auf Ihren Teller bringen. Einfach, aber raffiniert.",
      items: ["Paella Valenciana (auf Vorbestellung)", "Dorade vom Grill", "Lammkarree in Kräuterkruste", "Veganes Gemüsecurry"]
    },
    {
      id: "weine",
      title: "Ausgesuchte Weine",
      description: "Ein gutes Essen verlangt nach einem guten Wein. Unsere sorgfältig zusammengestellte Weinkarte bietet Ihnen eine feine Auswahl an deutschen und internationalen Tropfen. Wir beraten Sie gerne persönlich, um den perfekten Begleiter für Ihre Speisen zu finden.",
      items: ["Rioja Crianza", "Verdejo aus Rueda", "Lokaler Riesling", "Primitivo aus Apulien"]
    },
  ];

  return (
    <div className="container py-12 md:py-20">
      <header className="text-center mb-12">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Die Kunst zu genießen</h1>
        <p className="mt-4 max-w-3xl mx-auto text-muted-foreground">
          Wir beraten Sie gerne bei der Auswahl Ihrer Speisen und des passenden Weins. Entdecken Sie unsere Leidenschaft für mediterrane Küche.
        </p>
      </header>

      <div className="space-y-16">
        {menuSections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-20">
            <div className="grid md:grid-cols-3 gap-8 items-start">
              <div className="md:col-span-1">
                <h2 className="font-headline text-3xl font-semibold sticky top-24">{section.title}</h2>
              </div>
              <div className="md:col-span-2 space-y-6">
                <p className="text-muted-foreground">{section.description}</p>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {section.items.slice(0,4).map((item) => (
                    <Card key={item} className="bg-secondary/50">
                      <CardHeader className="p-4">
                        <CardTitle className="text-base font-body font-semibold">{item}</CardTitle>
                      </CardHeader>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
      
      <div className="text-center mt-20 pt-12 border-t">
        <h2 className="font-headline text-2xl font-bold">Bereit für Ihren Genussmoment?</h2>
        <div className="mt-8 flex flex-col space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4 justify-center">
            <Button size="lg" onClick={openModal}>
                Tisch reservieren
            </Button>
            <Button size="lg" variant="outline" asChild>
                <Link href="/abholservice">Abholservice (Tapasfreuden)</Link>
            </Button>
        </div>
      </div>

    </div>
  );
}
