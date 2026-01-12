import { CONTACT_INFO } from "@/lib/constants";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Phone, Mail, Clock, MapPin } from "lucide-react";

export default function KontaktPage() {
  return (
    <div className="container py-12 md:py-20">
      <header className="text-center mb-12">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Kontakt & Reservierung</h1>
        <p className="mt-4 max-w-3xl mx-auto text-muted-foreground">
          Wir freuen uns auf Ihre Nachricht oder Ihren Anruf. Reservieren Sie jetzt Ihren Tisch für ein unvergessliches Erlebnis.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Schreiben Sie uns</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" placeholder="Ihr Name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">E-Mail</Label>
                  <Input id="email" type="email" placeholder="ihre@email.de" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Betreff</Label>
                <Input id="subject" placeholder="Reservierung, Frage, etc." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Nachricht</Label>
                <Textarea id="message" placeholder="Ihre Nachricht an uns..." rows={5} />
              </div>
              <Button type="submit" className="w-full sm:w-auto">Nachricht senden</Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Kontaktinformationen</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start">
                <MapPin className="h-5 w-5 mr-3 mt-1 text-primary flex-shrink-0" />
                <span>{CONTACT_INFO.address}</span>
              </div>
              <div className="flex items-start">
                <Phone className="h-5 w-5 mr-3 mt-1 text-primary flex-shrink-0" />
                <span>{CONTACT_INFO.phone1}<br/>{CONTACT_INFO.phone2}</span>
              </div>
              <div className="flex items-start">
                <Mail className="h-5 w-5 mr-3 mt-1 text-primary flex-shrink-0" />
                <span>{CONTACT_INFO.email}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Öffnungszeiten</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p><strong>Dienstag - Samstag:</strong> 17:30 - 23:00 Uhr</p>
              <p><strong>Sonntag & Montag:</strong> Ruhetag</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
