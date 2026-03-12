'use client';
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
import type { LucideProps } from 'lucide-react';

const CateringIcon = (props: LucideProps) => (
  <ChefHat {...props} />
);


export default function CulinaryTeaser() {
  const teasers = [
    {
      title: 'Küche & Tapas',
      description: 'Traditionelle Tapas, mediterrane Aromen und viele kleine Gerichte, die man am liebsten gemeinsam genießt.',
      link: '/speisen',
      linkText: 'SPEISEKARTE',
      icon: UtensilsCrossed,
      isFeatured: false,
      color: '#A3471F',
    },
    {
      title: 'Wein & Sein',
      description: 'Ein gutes Glas Wein gehört zum Abend dazu. Entdecken Sie ausgewählte Weine, die perfekt zu unseren Tapas passen.',
      link: '/speisen#weine',
      linkText: 'Weinkarte',
      icon: Wine,
      isFeatured: true,
      color: '#7A1E1E',
    },
    {
      title: 'Catering & Events',
      description: 'Holen Sie sich das Timorossi-Gefühl zu Ihrer Feier – mit Tapas, Paella und mediterraner Atmosphäre.',
      link: '/catering-events',
      linkText: 'Anfragen',
      icon: CateringIcon,
      isFeatured: false,
      color: '#556B2F',
    },
  ];

  return (
    <section 
      className="relative py-16 md:py-24 bg-cover bg-center"
      style={{ backgroundImage: "url('/images/timorossi-tapas-steinwand.webp')" }}
    >
      <div className="absolute inset-0 bg-stone-900/70" />
      <div className="container relative">
        <div className="text-center text-white">
          <h2 className="font-headline text-3xl md:text-4xl font-bold [text-shadow:1px_1px_2px_rgba(0,0,0,0.5)]">
            So schmeckt ein Abend bei Timorossi
          </h2>
        </div>
        <div className="mt-20 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-4">
          {teasers.map((teaser, index) => (
            <div
              key={teaser.title}
              className={cn(
                'relative pt-8 transition-transform duration-300 ease-out group hover:-translate-y-2',
                teaser.isFeatured && 'md:-translate-y-10 md:hover:-translate-y-12'
              )}
            >
              <div
                className={cn(
                  'absolute top-0 left-1/2 -translate-x-1/2 flex h-16 w-16 items-center justify-center rounded-full',
                  'bg-transparent'
                )}
              >
                <div
                  className={cn(
                    'flex h-14 w-14 items-center justify-center rounded-full'
                  )}
                  style={{ backgroundColor: teaser.color }}
                >
                  <teaser.icon
                    className={cn(
                      'h-7 w-7 text-white'
                    )}
                  />
                </div>
              </div>
              <Card
                className={cn(
                  'flex h-full flex-col text-center transition-shadow hover:shadow-xl text-white'
                )}
                style={{ backgroundColor: teaser.color }}
              >
                <CardHeader className="pt-12">
                  <CardTitle
                    className={cn(
                      'font-headline text-3xl'
                    )}
                  >
                    {teaser.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow px-8">
                  <p
                    className={cn('text-white/80')}
                  >
                    {teaser.description}
                  </p>
                </CardContent>
                <CardFooter className="flex-col justify-center pb-8">
                   <Button variant="link" asChild className={cn('tracking-widest', 'text-white hover:text-white/90')}>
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
