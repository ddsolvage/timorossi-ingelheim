'use client';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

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
  
  const rotations = ['-rotate-6', 'rotate-2', 'rotate-[7deg]', '-rotate-3'];


  return (
    <section className="bg-secondary py-16 md:py-24 overflow-x-clip">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">
            Ein Abend wie in Spanien
          </h2>
          <p className="mt-6 text-muted-foreground text-lg">
            Bei Timorossi geht es nicht nur um Tapas. Es geht um gemeinsame Abende, gute Gespräche und kleine Teller, die man miteinander teilt. Ein Glas Wein, ein voller Tisch – und plötzlich vergeht die Zeit wie im Urlaub.
          </p>
        </div>

        <div className="mt-20 mb-8 flex h-56 items-center justify-center -space-x-12 sm:h-72 sm:-space-x-16">
            {galleryImages.map((image, index) =>
            image && image.id ? (
              <div
                key={image.id}
                style={{zIndex: index}}
                className={cn(
                  "relative aspect-[10/16] w-32 sm:w-48 overflow-hidden rounded-lg shadow-xl transition-transform duration-300 hover:!z-20 hover:scale-110",
                  rotations[index]
                )}
              >
                <Image
                  src={image.localSrc}
                  alt={image.description!}
                  fill
                  className="object-cover"
                  data-ai-hint={image.imageHint}
                  sizes="(max-width: 640px) 40vw, 25vw"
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
