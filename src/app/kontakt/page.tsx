'use client';

import { CONTACT_INFO } from "@/lib/constants";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin } from "lucide-react";
import { useSearchParams } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Link from "next/link";
import { Suspense } from "react";


function KontaktPageContent() {
  const searchParams = useSearchParams();
  // We need to handle the case where searchParams can be null during initial render.
  const anliegen = searchParams ? searchParams.get('anliegen') || 'Catering' : 'Catering';
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${CONTACT_INFO.name}, ${CONTACT_INFO.address}`)}`;


  return (
    <div className="container py-12 md:py-20">
      <header className="text-center mb-12">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Kontakt & Anfragen</h1>
        <p className="mt-4 max-w-3xl mx-auto text-muted-foreground">
          Wir freuen uns auf Ihre Nachricht. Für Tischreservierungen nutzen Sie bitte unser Online-Tool.
        </p>
        <Button asChild variant="link" size="lg" className="mt-2">
            <Link href="https://pages.resmio.com/bistro-timorossi/de" target="_blank">
                Online reservieren
            </Link>
        </Button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Schreiben Sie uns</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" placeholder="Ihr Name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact">E-Mail oder Telefon</Label>
                  <Input id="contact" placeholder="E-Mail oder Telefonnummer" />
                </div>
              </div>
               <div className="space-y-2">
                <Label htmlFor="subject">Anliegen</Label>
                 <Select defaultValue={anliegen}>
                  <SelectTrigger id="subject">
                    <SelectValue placeholder="Bitte wählen..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Catering">Catering & Events</SelectItem>
                    <SelectItem value="Sonstiges">Sonstiges</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Ihre Nachricht</Label>
                <Textarea id="message" placeholder="Wie können wir Ihnen helfen?" rows={5} />
              </div>
              <Button type="submit" size="lg" className="w-full sm:w-auto">Nachricht senden</Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Direkter Draht</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start">
                <MapPin className="h-5 w-5 mr-4 mt-1 text-primary flex-shrink-0" />
                <div>
                    <p className="font-semibold">{CONTACT_INFO.name}</p>
                    <p>{CONTACT_INFO.address.replace(' · ', '\n')}</p>
                </div>
              </div>
              <div className="flex items-start">
                <Phone className="h-5 w-5 mr-4 mt-1 text-primary flex-shrink-0" />
                <div>
                  <a href={`tel:${CONTACT_INFO.phone1}`} className="hover:text-primary">{CONTACT_INFO.phone1}</a><br/>
                  <a href={`tel:${CONTACT_INFO.phone2}`} className="hover:text-primary">{CONTACT_INFO.phone2}</a>
                </div>
              </div>
              <div className="flex items-start">
                <Mail className="h-5 w-5 mr-4 mt-1 text-primary flex-shrink-0" />
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-primary break-all">{CONTACT_INFO.email}</a>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 gap-2">
             <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                <a href={`tel:${CONTACT_INFO.phone1}`}>Jetzt anrufen</a>
            </Button>
             <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                <a href={`mailto:${CONTACT_INFO.email}`}>E-Mail senden</a>
            </Button>
             <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                <Link href="/anfahrtsplan">Route öffnen</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function KontaktPage() {
  // Wrapping with Suspense is still best practice when using useSearchParams
  // as it allows streaming the rest of the page.
  return (
    <Suspense fallback={<div>Wird geladen...</div>}>
      <KontaktPageContent />
    </Suspense>
  );
}
