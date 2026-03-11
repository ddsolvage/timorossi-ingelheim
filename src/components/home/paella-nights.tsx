'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { Check } from 'lucide-react';
import { useState } from 'react';
import Lightbox from '@/components/layout/lightbox';
import Link from 'next/link';

export default function PaellaNights() {
  const paellaImagePlaceholder = PlaceHolderImages.find((img) => img.id === 'gallery-2');
  const paellaImage = paellaImagePlaceholder ? {
    ...paellaImagePlaceholder,
    imageUrl: "/images/gallery-preview-2.webp",
  } : null;
  const secondImage = PlaceHolderImages.find((img) => img.id === 'gallery-4');

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const openLightbox = (index: number) => {
    if (index === -1) return;
    setSelectedIndex(index);
    setLightboxOpen(true);
  };
  
  const paellaImages: (ImagePlaceholder & { caption: string })[] = [];
  if (paellaImage) paellaImages.push({ ...paellaImage, caption: 'Paella' });
  if (secondImage) paellaImages.push({ ...secondImage, caption: 'Events' });


  return (
    <>
      <section className="bg-secondary/30 py-16 md:py-24">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
            <div className="relative h-80 md:h-96 lg:h-[450px]">
              {secondImage && (
                 <div 
                    className="group cursor-pointer absolute bottom-0 right-0 w-2/3 h-2/3 rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300 rotate-3" 
                    style={{boxShadow: '0 20px 40px rgba(0,0,0,0.08)', borderRadius: '16px'}}
                    onClick={() => openLightbox(paellaImages.findIndex(i => i.id === secondImage.id))}
                  >
                  <Image
                    src={secondImage.imageUrl}
                    alt={secondImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={secondImage.imageHint}
                    sizes="(max-width: 768px) 66vw, 33vw"
                    placeholder="blur"
                    blurDataURL={secondImage.blurDataURL}
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              )}
              {paellaImage && (
                <div 
                  className="group cursor-pointer absolute top-0 left-0 w-3/4 h-3/4 rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300 z-10 -rotate-6" 
                  style={{boxShadow: '0 20px 40px rgba(0,0,0,0.08)', borderRadius: '16px'}}
                  onClick={() => openLightbox(paellaImages.findIndex(i => i.id === paellaImage.id))}
                >
                  <Image
                    src={paellaImage.imageUrl}
                    alt={paellaImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint="gourmet dish"
                    sizes="(max-width: 768px) 75vw, 40vw"
                    placeholder="blur"
                    blurDataURL={paellaImage.blurDataURL}
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              )}
            </div>
            <div>
              <span className="font-logo tracking-wider" style={{ color: '#556B2F' }}>UNSER HIGHLIGHT</span>
              <h2 className="font-headline text-3xl md:text-4xl font-bold mt-2">
                Paella-Abende
              </h2>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                Erleben Sie ein Stück spanische Tradition. Unsere Paella wird frisch in der großen Pfanne zubereitet – ein geselliges Erlebnis zum Teilen.
              </p>
              <ul className="mt-8 space-y-4">
                <li className="flex items-start">
                  <Check className="h-5 w-5 mr-3 mt-1 flex-shrink-0" style={{ color: '#556B2F' }}/>
                  <span>Termine im Sommer</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 mr-3 mt-1 flex-shrink-0" style={{ color: '#556B2F' }}/>
                  <span>Authentischer Geschmack und frische Zutaten</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 mr-3 mt-1 flex-shrink-0" style={{ color: '#556B2F' }}/>
                  <span>Auch für Gruppen und Events buchbar</span>
                </li>
              </ul>
              <Button asChild size="lg" className="mt-10" style={{ backgroundColor: '#556B2F' }}>
                <Link href="/kontakt?anliegen=Catering">
                  Event anfragen
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      {lightboxOpen && (
        <Lightbox
          images={paellaImages.map(img => ({ src: img.imageUrl, alt: img.description, caption: img.caption || '' }))}
          selectedIndex={selectedIndex}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </>
  );
}
