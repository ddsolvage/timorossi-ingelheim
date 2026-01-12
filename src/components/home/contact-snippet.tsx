import Link from 'next/link';
import { CONTACT_INFO } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function ContactSnippet() {
  return (
    <section className="border-t py-16 md:py-24">
      <div className="container text-center">
        <h2 className="font-headline text-3xl font-bold md:text-4xl">Besuchen Sie uns</h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Wir freuen uns darauf, Sie im Bistro Timorossi begrüßen zu dürfen.
        </p>

        <div className="mx-auto mt-8 max-w-md space-y-4 text-left">
            <div className="flex items-start">
                <MapPin className="mr-4 mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span>{CONTACT_INFO.address}</span>
            </div>
            <div className="flex items-start">
                <Phone className="mr-4 mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span>
                    {CONTACT_INFO.phone1} <br /> {CONTACT_INFO.phone2}
                </span>
            </div>
            <div className="flex items-start">
                <Mail className="mr-4 mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span>{CONTACT_INFO.email}</span>
            </div>
        </div>

        <div className="mt-8">
            <Button size="lg" asChild>
                <Link href="/anfahrtsplan">Anfahrt planen</Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
