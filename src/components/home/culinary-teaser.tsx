import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function CulinaryTeaser() {
  const teaserImages = {
    tapas: PlaceHolderImages.find((img) => img.id === 'culinary-1'),
    wine: PlaceHolderImages.find((img) => img.id === 'culinary-2'),
    salad: PlaceHolderImages.find((img) => img.id === 'culinary-3'),
  };

  const teasers = [
    {
      title: 'Tapasfreuden',
      description: 'Eine Auswahl unserer besten Tapas, perfekt zum Teilen.',
      image: teaserImages.tapas,
      link: '/speisen#tapas',
    },
    {
      title: 'Erlesene Weine',
      description: 'Entdecken Sie unsere Weinkarte mit lokalen und internationalen Tropfen.',
      image: teaserImages.wine,
      link: '/speisen#weine',
    },
    {
      title: 'Frische Kreationen',
      description: 'Saisonale Gerichte, zubereitet mit den besten Zutaten der Region.',
      image: teaserImages.salad,
      link: '/speisen',
    },
  ];

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">Kulinarik</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Lassen Sie sich von unserer mediterranen Küche verführen.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {teasers.map((teaser) => (
            <Card key={teaser.title} className="flex flex-col overflow-hidden">
              {teaser.image && (
                <div className="aspect-video relative">
                  <Image
                    src={teaser.image.imageUrl}
                    alt={teaser.image.description}
                    fill
                    className="object-cover"
                    data-ai-hint={teaser.image.imageHint}
                  />
                </div>
              )}
              <CardHeader>
                <CardTitle className="font-headline">{teaser.title}</CardTitle>
                <CardDescription>{teaser.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow"></CardContent>
              <CardFooter>
                <Button variant="link" asChild className="p-0">
                  <Link href={teaser.link}>
                    Mehr entdecken <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
