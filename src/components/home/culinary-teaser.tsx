import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, ChefHat, UtensilsCrossed, Wine } from 'lucide-react';
import { cn } from '@/lib/utils';

const CateringIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-6 w-6"
  >
    <path d="M3 15C3 9.477 7.477 5 13 5a10 10 0 0 1 10 10H3z" />
    <path d="M8 15v7" />
    <path d="M18 15v7" />
  </svg>
);


export default function CulinaryTeaser() {
  const teasers = [
    {
      title: 'Küche & Tapas',
      description: 'Von der klassischen Paella bis zur modernen Tapas-Kreation. Unsere Karte lebt vom Wandel der Jahreszeiten.',
      link: '/speisen',
      linkText: 'Karte ansehen',
      icon: UtensilsCrossed,
      isFeatured: false,
    },
    {
      title: 'Wein & Sein',
      description: 'Ein gutes Glas Wein erzählt vom Boden, der Sonne und dem Winzer. Entdecken Sie unsere kuratierte Auswahl.',
      link: '/speisen#weine',
      linkText: 'Weinkarte',
      icon: Wine,
      isFeatured: true,
    },
    {
      title: 'Catering',
      description: 'Holen Sie sich das Timorossi-Gefühl nach Hause oder in Ihre Firma. Lukullisch, individuell, besonders.',
      link: '/catering-events',
      linkText: 'Anfragen',
      icon: CateringIcon,
      isFeatured: false,
    },
  ];

  return (
    <section className="py-16 md:py-32">
      <div className="container">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">Die Kunst zu genießen</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Lassen Sie sich von unserer mediterranen Küche verführen. Frisch, ehrlich und immer mit einer besonderen Note.
          </p>
        </div>
        <div className="mt-20 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-4">
          {teasers.map((teaser, index) => (
            <div
              key={teaser.title}
              className={cn(
                'relative pt-8',
                teaser.isFeatured && 'md:-translate-y-10'
              )}
            >
              <div
                className={cn(
                  'absolute top-0 left-1/2 -translate-x-1/2 flex h-16 w-16 items-center justify-center rounded-full',
                  teaser.isFeatured
                    ? 'bg-primary'
                    : 'bg-card'
                )}
              >
                <div
                  className={cn(
                    'flex h-14 w-14 items-center justify-center rounded-full',
                     teaser.isFeatured
                      ? 'bg-primary'
                      : 'border bg-card'
                  )}
                >
                  <teaser.icon
                    className={cn(
                      'h-7 w-7',
                      teaser.isFeatured ? 'text-primary-foreground' : 'text-primary'
                    )}
                  />
                </div>
              </div>
              <Card
                className={cn(
                  'flex h-full flex-col text-center transition-shadow hover:shadow-xl',
                  teaser.isFeatured
                    ? 'bg-foreground text-background'
                    : 'bg-card'
                )}
              >
                <CardHeader className="pt-12">
                  <CardTitle
                    className={cn(
                      'font-headline text-3xl',
                      teaser.isFeatured && 'text-primary'
                    )}
                  >
                    {teaser.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow px-8">
                  <p
                    className={cn(
                      teaser.isFeatured ? 'text-muted' : 'text-muted-foreground'
                    )}
                  >
                    {teaser.description}
                  </p>
                </CardContent>
                <CardFooter className="flex-col justify-center pb-8">
                   <Button variant="link" asChild className={cn('font-semibold tracking-widest', teaser.isFeatured ? 'text-background' : 'text-foreground')}>
                     <Link href={teaser.link}>{teaser.linkText}</Link>
                   </Button>
                </CardFooter>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
