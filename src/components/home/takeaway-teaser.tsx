
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Clock } from 'lucide-react';

export default function TakeawayTeaser() {
  const takeawayImage = PlaceHolderImages.find((img) => img.id === 'takeaway');

  return (
    <section className="bg-secondary/60 py-16 md:py-24">
      <div className="container grid grid-cols-1 items-center gap-12 md:grid-cols-2">
        <div>
          <p className="text-sm font-semibold tracking-widest text-primary uppercase mb-2">FÜR ZUHAUSE</p>
          <h2 className="font-headline text-3xl font-bold md:text-4xl">
            Tapasfreuden to go
          </h2>
          <p className="mt-4 text-muted-foreground">
            Holen Sie sich den Geschmack des Timorossi nach Hause. Unsere wöchentlich wechselnden Tapas und mediterranen Spezialitäten gibt es auch zum Mitnehmen. Einfach anrufen, bestellen und abholen.
          </p>
          <div className="mt-8">
            <p className="text-xs font-medium text-primary mb-2 flex items-center justify-start">
              <Clock className="h-4 w-4 mr-2" />
              Abholung: Mo-Sa, 16:30 – 17:30 Uhr
            </p>
            <Button asChild size="lg">
                <Link href="/abholservice">Zum Abholservice</Link>
            </Button>
          </div>
        </div>
        <div className="relative aspect-video h-full min-h-[300px] w-full overflow-hidden rounded-md shadow-lg">
          {takeawayImage && (
            <Image
              src={takeawayImage.imageUrl}
              alt={takeawayImage.description}
              fill
              className="object-cover"
              data-ai-hint={takeawayImage.imageHint}
              placeholder="blur"
              blurDataURL={takeawayImage.blurDataURL}
            />
          )}
        </div>
      </div>
    </section>
  );
}
