'use client';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import Lightbox from '@/components/layout/lightbox';
import { useState, useEffect } from 'react';
import type { ImagePlaceholder } from '@/lib/placeholder-images';

export default function GaleriePage() {
  const galleryItems = [
    { id: 'culinary-3', hint: 'mediterranean salad', caption: 'Burrata' },
    { id: 'gallery-2', hint: 'gourmet dish', caption: 'Garnelen' },
    { id: 'culinary-1', hint: 'tapas food', caption: 'Paella' },
    { id: 'art', hint: 'art wall', caption: 'Ambiente' },
    { id: 'gallery-3', hint: 'restaurant exterior', caption: 'Lamm Carré' },
    { id: 'culinary-2', hint: 'red wine', caption: 'Erlesene Weine' },
    { id: 'gallery-4', hint: 'restaurant event', caption: 'Events' },
    { id: 'takeaway', hint: 'food takeaway', caption: 'Tapasfreuden' },
  ];
  
  const galleryImages = galleryItems.map(item => {
    const placeholder = PlaceHolderImages.find(p => p.id === item.id);
    return placeholder ? { ...placeholder, imageHint: item.hint, caption: item.caption } : null;
  }).filter((image): image is ImagePlaceholder & {caption: string} => !!image);

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
    setLightboxOpen(true);
  };
  
  const [imageHeights, setImageHeights] = useState<number[]>([]);

  useEffect(() => {
    // Generate random heights only on the client-side to avoid hydration mismatch
    const heights = galleryImages.map(() => Math.floor(Math.random() * (750 - 500 + 1)) + 500);
    setImageHeights(heights);
  }, [galleryImages.length]);


  return (
    <>
      <div className="container py-12 md:py-20">
        <header className="text-center mb-12">
          <h1 className="font-headline text-4xl font-bold md:text-5xl">Galerie</h1>
          <p className="mt-4 max-w-3xl mx-auto text-muted-foreground">
            Einblicke in unsere Gerichte und das besondere Ambiente des Timorossi. Jeder Moment eine kleine Kunst.
          </p>
        </header>

        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {galleryImages.map((image, index) =>
            image ? (
              <figure 
                key={`${image.id}-${index}`} 
                className="overflow-hidden rounded-lg shadow-md break-inside-avoid group relative cursor-pointer"
                onClick={() => openLightbox(index)}
              >
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  width={500}
                  height={imageHeights[index] || 600}
                  className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint={image.imageHint}
                  placeholder="blur"
                  blurDataURL={image.blurDataURL}
                  priority={index < 4}
                />
                <figcaption className="absolute bottom-0 left-0 w-full bg-black/50 p-2 text-white text-xs font-semibold text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {image.caption}
                </figcaption>
              </figure>
            ) : null
          )}
        </div>
      </div>
      {lightboxOpen && (
        <Lightbox
          images={galleryImages.map(img => ({ src: img.imageUrl, alt: img.description, caption: img.caption }))}
          selectedIndex={selectedIndex}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </>
  );
}
