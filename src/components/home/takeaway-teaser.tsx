import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';

export default function TakeawayTeaser() {
  const takeawayImage = PlaceHolderImages.find((img) => img.id === 'takeaway');

  return (
    <section className="bg-secondary py-16 md:py-24">
      <div className="container grid grid-cols-1 items-center gap-8 md:grid-cols-2">
        <div>
          <h2 className="font-headline text-3xl font-bold md:text-4xl">
            Tapasfreuden Abholservice
          </h2>
          <p className="mt-4 text-muted-foreground">
            Genießen Sie unsere Spezialitäten auch zu Hause. Einfach bestellen, abholen und schmecken lassen. Perfekt für einen gemütlichen Abend oder die Mittagspause.
          </p>
          <Button asChild className="mt-8" size="lg">
            <Link href="/abholservice">Zum Abholservice</Link>
          </Button>
        </div>
        <div className="relative aspect-video h-full min-h-[300px] w-full overflow-hidden rounded-lg shadow-lg">
          {takeawayImage && (
            <Image
              src={takeawayImage.imageUrl}
              alt={takeawayImage.description}
              fill
              className="object-cover"
              data-ai-hint={takeawayImage.imageHint}
            />
          )}
        </div>
      </div>
    </section>
  );
}
