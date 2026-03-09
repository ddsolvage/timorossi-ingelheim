'use client';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';

export default function GalleryPreview() {
  const galleryPlaceholders = [
    PlaceHolderImages.find((img) => img.id === 'gallery-1'),
    PlaceHolderImages.find((img) => img.id === 'gallery-2'),
    PlaceHolderImages.find((img) => img.id === 'gallery-3'),
    PlaceHolderImages.find((img) => img.id === 'gallery-4'),
  ].filter(Boolean);

  const galleryImages = [
      { localSrc: '/images/gallery-preview-1.webp', ...galleryPlaceholders[0] },
      { localSrc: '/images/gallery-preview-2.webp', ...galleryPlaceholders[1] },
      { localSrc: '/images/gallery-preview-3.webp', ...galleryPlaceholders[2] },
      { localSrc: '/images/gallery-preview-4.webp', ...galleryPlaceholders[3] },
  ];


  return (
    <section className="bg-secondary py-16 md:py-24">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">
            Ein Abend wie in Spanien
          </h2>
          <p className="mt-6 text-muted-foreground text-lg">
            Bei Timorossi geht es nicht nur um Tapas. Es geht um gemeinsame Abende, gute Gespräche und kleine Teller, die man miteinander teilt. Ein Glas Wein, ein voller Tisch – und plötzlich vergeht die Zeit wie im Urlaub.
          </p>
        </div>
        <div className="mt-12 grid h-auto grid-cols-2 gap-4 md:h-80 md:grid-cols-[3fr_2fr_2fr_3fr]">
          {galleryImages.map((image, index) =>
            image && image.id ? (
              <div
                key={image.id}
                className="relative aspect-[4/5] w-full overflow-hidden rounded-lg shadow-lg md:aspect-auto"
              >
                <Image
                  src={image.localSrc}
                  alt={image.description!}
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-105"
                  data-ai-hint={image.imageHint}
                  sizes="(max-width: 768px) 50vw, 30vw"
                  placeholder="blur"
                  blurDataURL={image.blurDataURL}
                />
              </div>
            ) : null
          )}
        </div>
        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/galerie">Mehr Eindrücke</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
