import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CONTACT_INFO } from "@/lib/constants";
import { Phone, Clock, ShoppingBag } from "lucide-react";

export default function AbholservicePage() {
  return (
    <div className="container py-12 md:py-20">
      <header className="text-center mb-12">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Abholservice</h1>
        <p className="mt-4 max-w-3xl mx-auto text-muted-foreground">
          Genießen Sie Timorossi-Qualität ganz bequem zu Hause.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl flex items-center">
                <ShoppingBag className="w-6 h-6 mr-3 text-primary" />
                So funktioniert's
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p><strong>1. Bestellung:</strong> Rufen Sie uns an, um Ihre Bestellung aufzugeben. Unsere aktuelle Abholkarte finden Sie hier in Kürze.</p>
              <p><strong>2. Abholzeit:</strong> Wir vereinbaren mit Ihnen eine Abholzeit, damit Ihr Essen frisch und heiß auf Sie wartet.</p>
              <p><strong>3. Abholung:</strong> Kommen Sie zur vereinbarten Zeit in unserem Bistro vorbei und nehmen Sie Ihre Bestellung entgegen. Zahlung ist vor Ort möglich.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Unsere Abhol-Highlights</CardTitle>
            </CardHeader>
            <CardContent className="grid sm:grid-cols-2 gap-4">
              {["Tapas-Platte 'Mixta'", "Paella für Zwei", "Frische Salate", "Saisonale Spezialitäten"].map(item => (
                <div key={item} className="p-4 bg-secondary rounded-lg">
                  <h3 className="font-semibold">{item}</h3>
                  <p className="text-sm text-muted-foreground">Fragen Sie nach unseren aktuellen Angeboten.</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl flex items-center">
                <Phone className="w-6 h-6 mr-3 text-primary" />
                Bestellung
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>Rufen Sie uns an, um zu bestellen:</p>
              <Button variant="default" className="w-full" asChild>
                <a href={`tel:${CONTACT_INFO.phone1}`}>{CONTACT_INFO.phone1}</a>
              </Button>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl flex items-center">
                <Clock className="w-6 h-6 mr-3 text-primary" />
                Abholzeiten
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p><strong>Di - Sa:</strong> 17:30 - 21:00 Uhr</p>
              <p><strong>So & Mo:</strong> Ruhetag</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
