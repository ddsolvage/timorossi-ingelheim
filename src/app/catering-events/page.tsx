import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PartyPopper, Cake, Users } from 'lucide-react';
import AnimateIn from '@/components/layout/animate-in';

export default function CateringEventsPage() {
  const cateringImage = PlaceHolderImages.find((img) => img.id === 'catering');

  const services = [
    {
      icon: PartyPopper,
      title: "Firmenevents",
      description: "Verwöhnen Sie Ihre Kunden und Mitarbeiter mit lukullischen Highlights."
    },
    {
      icon: Cake,
      title: "Familienfeiern",
      description: "Ob Geburtstag, Jubiläum oder Taufe – wir schaffen den kulinarischen Rahmen."
    },
    {
      icon: Users,
      title: "Besondere Anlässe",
      description: "Wir entwickeln mit Ihnen das perfekte Menü für unvergessliche Momente."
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
            placeholder="blur"
            blurDataURL={cateringImage.blurDataURL}
          />
        )}
        <div className="absolute inset-0 bg-black/60" />
        <div className="container relative h-full flex flex-col justify-center items-center text-center text-white">
          <AnimateIn>
          <h1 className="font-headline text-4xl font-bold md:text-5xl">Ihre Veranstaltung – Unser Catering</h1>
          <p className="mt-4 max-w-2xl">Wir bringen die Kunst des Genießens zu Ihrem Event.</p>
          </AnimateIn>
        </div>
      </section>

      <section className="container py-12 md:py-20">
        <AnimateIn>
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl font-semibold">Maßgeschneiderter Genuss für jeden Anlass</h2>
          <p className="mt-4 text-muted-foreground">
            Von der kleinen, feinen Familienfeier bis zum repräsentativen Firmenevent – wir komponieren für Sie ein hochwertiges, mediterranes Catering, das Ihre Gäste begeistern wird. Mit besonderen Gerichten und einer Prise Raffinesse machen wir Ihre Veranstaltung zu einem lukullischen Erlebnis.
          </p>
        </div>
        </AnimateIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {services.map((service, i) => (
            <AnimateIn key={service.title} delay={i * 0.1}>
            <div className="text-center p-6 border rounded-lg">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-primary/10 rounded-full">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
              </div>
              <h3 className="font-headline text-xl font-bold">{service.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{service.description}</p>
            </div>
            </AnimateIn>
          ))}
        </div>

        <AnimateIn className="mt-16">
        <div className="text-center p-8 bg-secondary rounded-lg">
          <h2 className="font-headline text-2xl font-bold">Lassen Sie uns gemeinsam Ihr Event planen!</h2>
          <p className="mt-2 text-muted-foreground">Kontaktieren Sie uns für ein persönliches Gespräch und ein unverbindliches Angebot.</p>
          <Button asChild size="lg" className="mt-6">
            <Link href="/kontakt?anliegen=Catering">Catering anfragen</Link>
          </Button>
        </div>
        </AnimateIn>
      </section>
    </div>
  );
}
