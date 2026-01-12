import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';

export default function CateringTeaser() {
  const cateringImage = PlaceHolderImages.find((img) => img.id === 'catering');

  return (
    <section className="py-16 md:py-24">
      <div className="container grid grid-cols-1 items-center gap-8 md:grid-cols-2">
        <div className="relative aspect-video h-full min-h-[300px] w-full overflow-hidden rounded-lg shadow-lg md:order-2">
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
        </div>
        <div className="md:order-1">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">
            Catering & Events
          </h2>
          <p className="mt-4 text-muted-foreground">
            Von der Familienfeier bis zum Firmenevent – wir bringen die Kunst des Genießens zu Ihnen. Lassen Sie uns Ihre Veranstaltung mit hochwertigen, lukullischen Gerichten zu einem unvergesslichen Erlebnis machen.
          </p>
          <Button asChild className="mt-8" size="lg">
            <Link href="/catering-events">Catering anfragen</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
