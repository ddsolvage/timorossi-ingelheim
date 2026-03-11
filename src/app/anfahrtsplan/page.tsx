'use client';
import { CONTACT_INFO } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Car, Train, ParkingCircle } from "lucide-react";
import { useState } from "react";
import AnimateIn from "@/components/layout/animate-in";

export default function AnfahrtsplanPage() {
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${CONTACT_INFO.name}, ${CONTACT_INFO.address}`)}`;
  const [mapConsent, setMapConsent] = useState(false);

  return (
    <div className="container py-12 md:py-20">
      <AnimateIn>
      <header className="text-center mb-12">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">So finden Sie uns in Ingelheim!</h1>
        <p className="mt-4 max-w-3xl mx-auto text-muted-foreground">
          Der Weg zum Genuss im Herzen von Ingelheim.
        </p>
      </header>
      </AnimateIn>
      
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <AnimateIn className="lg:col-span-3">
          <div className="aspect-video w-full bg-secondary rounded-lg flex flex-col items-center justify-center text-center p-8 relative overflow-hidden">
            {mapConsent ? (
                 <iframe
                    src={`https://www.google.com/maps/embed/v1/place?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&q=${encodeURIComponent(CONTACT_INFO.address)}`}
                    width="100%"
                    height="100%"
                    className="absolute inset-0 border-0"
                    allowFullScreen={false}
                    loading="lazy"
                    title="Kartenansicht des Timorossi Standorts"
                ></iframe>
            ) : (
              <>
                <MapPin className="h-12 w-12 text-primary mb-4" />
                <h3 className="font-headline text-xl font-semibold mb-2">Karte anzeigen</h3>
                <p className="text-muted-foreground mb-4 text-sm max-w-sm">
                  Aus Datenschutzgründen wird die interaktive Karte von Google Maps erst nach Ihrer Zustimmung geladen.
                </p>
                <Button onClick={() => setMapConsent(true)}>
                  Karte laden (Einwilligung)
                </Button>
              </>
            )}
          </div>
        </AnimateIn>

        <AnimateIn className="lg:col-span-2" delay={0.1}>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl flex items-center">
                <MapPin className="h-6 w-6 mr-3 text-primary" />
                Unsere Adresse
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-semibold">{CONTACT_INFO.name}</p>
              <p>{CONTACT_INFO.address.split('·')[0].trim()}</p>
              <p>{CONTACT_INFO.address.split('·')[1].trim()}</p>
              <Button asChild className="w-full mt-4">
                <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer">
                  In Karten-App öffnen
                </a>
              </Button>
            </CardContent>
          </Card>

          <div className="mt-8 space-y-4">
            <div className="flex items-start">
              <Car className="h-5 w-5 mr-3 mt-1 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-semibold">Mit dem Auto</h3>
                <p className="text-sm text-muted-foreground">Geben Sie einfach die <span className="font-semibold text-foreground">Hammergasse 6, 55218 Ingelheim am Rhein</span> in Ihr Navigationssystem ein.</p>
              </div>
            </div>
             <div className="flex items-start">
              <ParkingCircle className="h-5 w-5 mr-3 mt-1 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-semibold">Parken</h3>
                <p className="text-sm text-muted-foreground">In den umliegenden Straßen und im nahegelegenen Parkhaus finden Sie ausreichend Parkmöglichkeiten.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Train className="h-5 w-5 mr-3 mt-1 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-semibold">Öffentliche Verkehrsmittel</h3>
                <p className="text-sm text-muted-foreground">Der Bahnhof Ingelheim ist nur wenige Gehminuten von unserem Restaurant entfernt.</p>
              </div>
            </div>
          </div>
        </AnimateIn>
      </div>
    </div>
  );
}
