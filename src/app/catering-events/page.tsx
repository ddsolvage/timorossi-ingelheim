import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PartyPopper, Cake, Users } from 'lucide-react';

export default function CateringEventsPage() {
  const cateringImage = PlaceHolderImages.find((img) => img.id === 'catering');

  const services = [
    {
      icon: PartyPopper,
      title: "Firmenevents",
      description: "Beeindrucken Sie Kunden und Mitarbeiter mit mediterranen Köstlichkeiten."
    },
    {
      icon: Cake,
      title: "Private Feiern",
      description: "Ob Geburtstag, Jubiläum oder Familientreffen – wir machen Ihr Fest besonders."
    },
    {
      icon: Users,
      title: "Geschlossene Gesellschaften",
      description: "Buchen Sie unser Bistro exklusiv für Ihre Veranstaltung."
    }
  ];

  return (
    <div>
      <section className="relative h-64 md:h-80">
        {cateringImage && (
          <Image
            src={cateringImage.imageUrl}
            alt={cateringImage.description}
            fill
            className="object-cover"
            data-ai-hint={cateringImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/60" />
        <div className="container relative h-full flex flex-col justify-center items-center text-center text-white">
          <h1 className="font-headline text-4xl font-bold md:text-5xl">Catering & Events</h1>
          <p className="mt-4 max-w-2xl">Wir bringen den Geschmack von Timorossi zu Ihrer Veranstaltung.</p>
        </div>
      </section>

      <section className="container py-12 md:py-20">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl font-semibold">Ihre Feier, unser Service</h2>
          <p className="mt-4 text-muted-foreground">
            Von der Planung bis zur Durchführung stehen wir Ihnen zur Seite, um Ihre Veranstaltung zu einem kulinarischen Erfolg zu machen. Wir bieten maßgeschneiderte Catering-Lösungen, die auf Ihre Wünsche und Bedürfnisse zugeschnitten sind.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {services.map(service => (
            <div key={service.title} className="text-center p-6 border rounded-lg">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-primary/10 rounded-full">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
              </div>
              <h3 className="font-headline text-xl font-bold">{service.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-16 p-8 bg-secondary rounded-lg">
          <h2 className="font-headline text-2xl font-bold">Lassen Sie uns Ihre nächste Veranstaltung planen!</h2>
          <p className="mt-2 text-muted-foreground">Kontaktieren Sie uns für ein unverbindliches Angebot.</p>
          <Button asChild size="lg" className="mt-6">
            <Link href="/kontakt">Jetzt anfragen</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
