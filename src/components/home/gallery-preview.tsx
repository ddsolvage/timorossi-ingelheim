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
            Ingelheims kleines Wohnzimmer
          </h2>
          <p className="mt-6 text-muted-foreground text-lg">
            Bei uns im Timorossi geht es um mehr als nur gutes Essen. Es geht um die Freude am Zusammensein, um herzliche Gastfreundschaft und um die kleinen Momente, die das Leben besonders machen. Fühlen Sie sich wie zu Hause – nur mit besserem Wein.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {galleryImages.map((image, index) =>
            image ? (
              <div
                key={image.id}
                className={`relative aspect-[3/4] w-full overflow-hidden rounded-lg shadow-lg ${
                  index === 1 || index === 2 ? 'md:aspect-video' : 'md:aspect-[3/4]'
                }`}
              >
                <Image
                  src={image.localSrc}
                  alt={image.description!}
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-105"
                  data-ai-hint={image.imageHint}
                  sizes="(max-width: 768px) 50vw, 25vw"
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
