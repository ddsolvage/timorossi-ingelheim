'use client';
import Image from 'next/image';
import Lightbox from '@/components/layout/lightbox';
import { useState, useEffect } from 'react';
import AnimateIn from '@/components/layout/animate-in';

// Define a type for our gallery images
interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  hint: string;
}

export default function GaleriePage() {
  // Combine all images into a single array
  const galleryImages: GalleryImage[] = [
    { src: '/images/timorossi-tapas-ingelheim-spanien-am-tisch.webp', alt: 'Vielfältige Tapas auf einem Tisch angerichtet', caption: 'Spanien am Tisch', hint: 'tapas spread' },
    { src: '/images/timorossi-tapas-ingelheim-tischrunde.webp', alt: 'Eine Gruppe von Freunden teilt sich Tapas und Getränke', caption: 'Gesellige Runden', hint: 'friends sharing food' },
    { src: '/images/gallery-preview-2.webp', alt: 'Eine große Paella-Pfanne', caption: 'Frische Paella', hint: 'paella dish' },
    { src: '/images/gallery-preview-1.webp', alt: 'Stimmung im Restaurant Timorossi', caption: 'Stimmung im Restaurant', hint: 'restaurant interior' },
    { src: '/images/timorossi-tapas-shrimps.webp', alt: 'Tapas mit Garnelen', caption: 'Gambas al Ajillo', hint: 'shrimp tapas' },
    { src: '/images/gallery-preview-3.webp', alt: 'Außenansicht des Timorossi bei Nacht', caption: 'Außenansicht bei Nacht', hint: 'restaurant exterior' },
    { src: '/images/timorossi-tapas-honighähnchen.webp', alt: 'Tapas mit Honighähnchen', caption: 'Honighähnchen', hint: 'chicken tapas' },
    { src: '/images/timorossi-tapas-ingelheim-spanische-drinks.webp', alt: 'Erfrischende spanische Getränke', caption: 'Drinks & Wein', hint: 'spanish drinks' },
    { src: '/images/gallery-preview-4.webp', alt: 'Ein gedeckter Tisch für ein Event im Timorossi', caption: 'Besondere Anlässe', hint: 'restaurant event' },
    { src: '/images/timorossi-tapas-kroketten.webp', alt: 'Tapas-Kroketten', caption: 'Kroketten', hint: 'croquettes tapas' },
    { src: '/images/timorossi-tapas-bratkartoffeln.webp', alt: 'Bratkartoffel-Tapas', caption: 'Patatas Bravas', hint: 'potato tapas' },
  ];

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
        <AnimateIn>
        <header className="text-center mb-12">
          <h1 className="font-headline text-4xl font-bold md:text-5xl">Galerie</h1>
          <p className="mt-4 max-w-3xl mx-auto text-muted-foreground">
            Einblicke in unsere Gerichte und das besondere Ambiente des Timorossi. Jeder Moment eine kleine Kunst.
          </p>
        </header>
        </AnimateIn>

        <AnimateIn>
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {galleryImages.map((image, index) => (
            <figure 
              key={`${image.src}-${index}`} 
              className="overflow-hidden rounded-lg shadow-md break-inside-avoid group relative cursor-pointer"
              onClick={() => openLightbox(index)}
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={500}
                height={imageHeights[index] || 600}
                className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                data-ai-hint={image.hint}
                priority={index < 8}
              />
              <figcaption className="absolute bottom-0 left-0 w-full bg-black/50 p-2 text-white text-xs font-semibold text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {image.caption}
              </figcaption>
            </figure>
          ))}
        </div>
        </AnimateIn>
      </div>
      {lightboxOpen && (
        <Lightbox
          images={galleryImages.map(img => ({ src: img.src, alt: img.alt, caption: img.caption }))}
          selectedIndex={selectedIndex}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </>
  );
}
