'use client';
import { Button } from "@/components/ui/button";
import { useReservation } from "@/context/reservation-context";
import Link from "next/link";
import { Utensils, Wine } from "lucide-react";

export default function SpeisenPage() {
  const { openModal } = useReservation();

  const tapas = [
    { title: "Datteln im Speckmantel", description: "Süße Datteln, krosser Speck, Mandeln" },
    { title: "Pimientos de Padrón", description: "In Meersalz geschwenkte Bratpaprika" },
    { title: "Gambas al Ajillo", description: "Garnelen in brutzelndem Knoblauchöl" },
    { title: "Chorizo al Vino Tinto", description: "Pikante Paprikawurst in Rotweinsud" },
    { title: "Albóndigas", description: "Hausgemachte Hackbällchen in Tomatensauce" },
    { title: "Manchego & Oliven", description: "Marinierte Oliven und gereifter Käse" },
  ];

  const hauptspeisen = [
    { title: "Paella Valenciana", description: "Der Klassiker mit Safranreis, Huhn, Kaninchen und grünen Bohnen. (Auf Vorbestellung ab 2 Personen)" },
    { title: "Lammkarree", description: "Zartes Lamm vom Grill mit Rosmarinkartoffeln und Ratatouille." },
    { title: "Dorade Royal", description: "Im Ganzen gegrillt mit frischen Kräutern, Zitrone und Salatbouquet." },
    { title: "Vegetarische Tapas-Platte", description: "Eine bunte Auswahl unserer besten fleischlosen Kreationen." },
  ];

  const DecorativeFork = () => (
    <div className="flex justify-center items-center my-8">
      <div className="w-20 h-px bg-border"></div>
      <Utensils className="h-5 w-5 mx-4 text-muted-foreground" />
      <div className="w-20 h-px bg-border"></div>
    </div>
  );
  
  return (
    <div className="bg-card">
      <div className="container py-12 md:py-20">
        <div className="max-w-3xl mx-auto">
          
          {/* Tapas Section */}
          <section className="relative mb-16">
            <div className="absolute top-0 left-0 border-l border-t border-primary w-8 h-8 -mt-2 -ml-2 opacity-50"></div>
            <div className="text-center mb-10">
              <h1 className="font-headline text-5xl text-primary">Tapas</h1>
              <p className="text-sm font-semibold tracking-widest text-muted-foreground mt-1">WÖCHENTLICH WECHSELND</p>
            </div>
            
            <div className="space-y-6">
              {tapas.map((item, index) => (
                <div key={index}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-headline text-xl text-foreground">{item.title}</h3>
                    <div className="flex-1 border-b border-dotted border-muted-foreground mx-4"></div>
                  </div>
                  <p className="text-muted-foreground text-sm mt-1">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="text-center mt-8">
              <Button variant="link" asChild className="text-muted-foreground tracking-wider text-sm">
                <Link href="/abholservice">Auch zum Abholen bestellen</Link>
              </Button>
            </div>
          </section>

          <DecorativeFork />

          {/* Hauptspeisen Section */}
          <section className="mb-16">
            <div className="text-center mb-10">
              <h2 className="font-headline text-5xl text-accent">Hauptspeisen</h2>
              <p className="text-sm font-semibold tracking-widest text-muted-foreground mt-1">MEDITERRANE KLASSIKER</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {hauptspeisen.map((item, index) => (
                <div key={index} className="bg-background/50 border border-border/50 rounded-lg p-6">
                  <h3 className="font-headline text-xl text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground text-sm mt-2">{item.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
      
      {/* Weine Section */}
      <section className="bg-foreground text-background">
        <div className="container py-16 md:py-20 text-center">
            <Wine className="h-10 w-10 text-[#b89b5e] mx-auto mb-4" />
            <h2 className="font-headline text-4xl text-[#b89b5e]">Begleitende Weine</h2>
            <p className="max-w-2xl mx-auto mt-4 text-muted">
                Unsere Weinkarte umfasst über 40 Positionen aus Rheinhessen, der Pfalz, Spanien und Italien. Fragen Sie uns nach der perfekten Empfehlung.
            </p>
            <div className="mt-8">
                <Button size="lg" variant="outline" onClick={openModal} className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                    Tisch reservieren
                </Button>
            </div>
        </div>
      </section>
    </div>
  );
}
