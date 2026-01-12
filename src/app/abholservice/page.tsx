import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CONTACT_INFO } from "@/lib/constants";
import { Phone, Clock, ShoppingBag } from "lucide-react";

export default function AbholservicePage() {
  return (
    <div className="container py-12 md:py-20">
      <header className="text-center mb-12">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Tapasfreuden für zu Hause</h1>
        <p className="mt-4 max-w-3xl mx-auto text-muted-foreground">
          Genießen Sie unsere raffinierten Tapas und mediterranen Köstlichkeiten ganz bequem, wo immer Sie möchten.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl flex items-center">
                <ShoppingBag className="w-6 h-6 mr-3 text-primary" />
                So einfach geht's
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 text-muted-foreground text-base">
              <p><strong>1. Auswählen & Anrufen:</strong> Stöbern Sie in unserer Auswahl und geben Sie Ihre Bestellung telefonisch bei uns auf. Wir beraten Sie gerne bei der Auswahl.</p>
              <p><strong>2. Abholzeit vereinbaren:</strong> Wir besprechen mit Ihnen, wann Ihre "Tapasfreuden" frisch für Sie zubereitet und abholbereit sind.</p>
              <p><strong>3. Abholen & Genießen:</strong> Holen Sie Ihre Bestellung in der <span className="font-semibold text-foreground">Hammergasse 6</span> ab und erleben Sie den Timorossi-Genuss zu Hause.</p>
            </CardContent>
          </Card>
           <div className="text-center lg:text-left">
             <Button size="lg" asChild>
                <a href={`tel:${CONTACT_INFO.phone1}`}>Jetzt Tapasfreuden bestellen</a>
            </Button>
           </div>
        </div>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl flex items-center">
                <Clock className="w-6 h-6 mr-3 text-primary" />
                Bestell- & Abholzeiten
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p><strong>Montag - Samstag:</strong></p>
              <p className="text-muted-foreground">16:30 - 17:30 Uhr</p>
              <br />
              <p><strong>Sonntag:</strong> Ruhetag</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl flex items-center">
                <Phone className="w-6 h-6 mr-3 text-primary" />
                Bestellung
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>Rufen Sie uns zur Bestellzeit an:</p>
              <Button variant="default" className="w-full" asChild>
                <a href={`tel:${CONTACT_INFO.phone1}`}>{CONTACT_INFO.phone1}</a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
