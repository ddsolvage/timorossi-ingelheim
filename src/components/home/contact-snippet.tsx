'use client';
import Link from 'next/link';
import { CONTACT_INFO } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function ContactSnippet() {
  
  return (
    <section 
      className="relative border-t py-16 md:py-24 bg-cover bg-center text-white"
      style={{ backgroundImage: "url('/images/timorossi-tapas-steinwand.webp')" }}
    >
      <div className="absolute inset-0 bg-stone-900/80" />
      <div className="container relative text-center">
        <h2 className="font-headline text-3xl font-bold md:text-4xl [text-shadow:1px_1px_2px_rgba(0,0,0,0.5)]">Besuchen Sie uns</h2>
        <p className="mx-auto mt-4 max-w-2xl text-white/80 [text-shadow:1px_1px_2px_rgba(0,0,0,0.5)]">
          Wir freuen uns darauf, Sie im Timorossi begrüßen zu dürfen und mit Ihnen die Kunst des Genießens zu zelebrieren.
        </p>

        <div className="mx-auto mt-8 max-w-md space-y-4 text-left text-white/90">
            <div className="flex items-start">
                <MapPin className="mr-4 mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span dangerouslySetInnerHTML={{ __html: CONTACT_INFO.address.replace(' · ', '<br />') }}></span>
            </div>
            <div className="flex items-start">
                <Phone className="mr-4 mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span>
                   <a href={`tel:${CONTACT_INFO.phone1}`} className="hover:text-primary">{CONTACT_INFO.phone1}</a><br />
                   <a href={`tel:${CONTACT_INFO.phone2}`} className="hover:text-primary">{CONTACT_INFO.phone2}</a>
                </span>
            </div>
            <div className="flex items-start">
                <Mail className="mr-4 mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                 <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-primary">{CONTACT_INFO.email}</a>
            </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
            <Button size="lg" asChild className="w-full sm:w-auto">
                <Link href="https://pages.resmio.com/bistro-timorossi/de" target="_blank">
                  Tisch reservieren
                </Link>
            </Button>
             <Button size="lg" variant="outline" asChild className="w-full sm:w-auto border-white/50 text-white hover:bg-white hover:text-black">
                <Link href="/anfahrtsplan">Anfahrt planen</Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
