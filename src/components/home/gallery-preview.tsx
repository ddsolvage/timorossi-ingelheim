'use client';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import Lightbox from '@/components/layout/lightbox';
import type { ImagePlaceholder } from '@/lib/placeholder-images';

export default function GalleryPreview() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
    setLightboxOpen(true);
  };
  
  const galleryPlaceholders = [
    PlaceHolderImages.find((img) => img.id === 'gallery-1'),
    PlaceHolderImages.find((img) => img.id === 'gallery-2'),
    PlaceHolderImages.find((img) => img.id === 'gallery-3'),
    PlaceHolderImages.find((img) => img.id === 'gallery-4'),
  ];

  const galleryImages = [
      { localSrc: '/images/gallery-preview-1.webp', caption: 'Stimmung im Restaurant', ...galleryPlaceholders[0] },
      { localSrc: '/images/gallery-preview-2.webp', caption: 'Gourmet-Tapas', ...galleryPlaceholders[1] },
      { localSrc: '/images/gallery-preview-3.webp', caption: 'Außenansicht bei Nacht', ...galleryPlaceholders[2] },
      { localSrc: '/images/gallery-preview-4.webp', caption: 'Besondere Anlässe', ...galleryPlaceholders[3] },
  ];
  
  const rotations = ['sm:-rotate-6', 'sm:rotate-2', 'sm:rotate-[7deg]', 'sm:-rotate-3'];


  return (
    <>
      <section className="bg-secondary py-16 md:py-24 overflow-x-clip">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-headline text-3xl font-bold md:text-4xl">
              Ein Abend wie in <span className="underline decoration-4 underline-offset-4" style={{ textDecorationColor: '#7a1e1e' }}>Spanien</span>
            </h2>
            <p className="mt-6 text-muted-foreground text-lg">
              Gemeinsame Abende, gute Gespräche und kleine Teller, die man miteinander teilt. Ein Glas Wein, ein voller Tisch – und plötzlich vergeht die Zeit wie im Urlaub.
            </p>
          </div>

          <div className="mt-20 mb-8 grid grid-cols-2 gap-4 sm:flex sm:h-80 sm:items-center sm:justify-center sm:-space-x-8">
              {galleryImages.map((image, index) =>
              image && image.id ? (
                <div
                  key={image.id}
                  style={{
                    zIndex: index,
                    borderRadius: '16px',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
                  }}
                  className={cn(
                    "relative aspect-square w-full sm:w-64 overflow-hidden transition-transform duration-300 sm:hover:!z-20 sm:hover:scale-110 cursor-pointer group",
                    rotations[index]
                  )}
                  onClick={() => openLightbox(index)}
                >
                  <Image
                    src={image.localSrc}
                    alt={image.description!}
                    fill
                    className="object-cover"
                    data-ai-hint={image.imageHint}
                    sizes="(max-width: 640px) 50vw, 16rem"
                    placeholder="blur"
                    blurDataURL={image.blurDataURL!}
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              ) : null
            )}
          </div>
          
          <div className="mt-12 text-center">
            <Button asChild size="lg" style={{ backgroundColor: '#7a1e1e' }}>
              <Link href="/galerie">Mehr Eindrücke</Link>
            </Button>
          </div>
        </div>
      </section>
      {lightboxOpen && (
        <Lightbox
          images={galleryImages.filter(img => img.id).map(img => ({ src: img.imageUrl!, alt: img.description!, caption: img.caption! }))}
          selectedIndex={selectedIndex}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </>
  );
}
