import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Paintbrush } from 'lucide-react';

export default function ArtPreview() {
  const artImage = PlaceHolderImages.find((img) => img.id === 'art');

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg shadow-lg">
            {artImage && (
              <Image
                src={artImage.imageUrl}
                alt={artImage.description}
                fill
                className="object-cover"
                data-ai-hint={artImage.imageHint}
                placeholder="blur"
                blurDataURL={artImage.blurDataURL}
              />
            )}
          </div>
          <div>
            <div className="inline-flex items-center rounded-full bg-accent/20 px-4 py-2 text-sm font-medium text-accent-foreground">
              <Paintbrush className="mr-2 h-5 w-5 text-accent" />
              Kunst im Bistro
            </div>
            <h2 className="mt-4 font-headline text-3xl font-bold md:text-4xl">
              Wo Geschmack auf Pinselstriche trifft
            </h2>
            <p className="mt-6 text-muted-foreground">
              Wir sind mehr als nur ein Restaurant. Im Timorossi verschmelzen kulinarische Genüsse mit visueller Inspiration. Entdecken Sie wechselnde Ausstellungen faszinierender Kunstfotografie, die unser Ambiente bereichern und eine einzigartige, kultivierte Atmosphäre schaffen.
            </p>
            <Button variant="outline" asChild className="mt-8">
              <Link href="/kunst">Die Kunst entdecken</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
