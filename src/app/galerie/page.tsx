import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function GaleriePage() {
  const galleryImages = [
    { id: 'gallery-1', hint: 'people restaurant' },
    { id: 'culinary-1', hint: 'tapas food' },
    { id: 'gallery-2', hint: 'gourmet dish' },
    { id: 'art', hint: 'art wall' },
    { id: 'gallery-3', hint: 'restaurant exterior' },
    { id: 'culinary-2', hint: 'red wine' },
    { id: 'gallery-4', hint: 'restaurant event' },
    { id: 'culinary-3', hint: 'mediterranean salad' },
    { id: 'takeaway', hint: 'food takeaway' },
    { id: 'hero', hint: 'bistro interior' },
  ].map(item => {
    const placeholder = PlaceHolderImages.find(p => p.id === item.id);
    return placeholder ? { ...placeholder, imageHint: item.hint } : null;
  }).filter(Boolean);

  return (
    <div className="container py-12 md:py-20">
      <header className="text-center mb-12">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Galerie</h1>
        <p className="mt-4 max-w-3xl mx-auto text-muted-foreground">
          Visuelle Eindrücke aus dem Bistro Timorossi – von unseren Gerichten bis zur Atmosphäre.
        </p>
      </header>

      <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
        {galleryImages.map((image, index) =>
          image ? (
            <div key={`${image.id}-${index}`} className="overflow-hidden rounded-lg shadow-md break-inside-avoid">
              <Image
                src={image.imageUrl}
                alt={image.description}
                width={500}
                height={Math.random() > 0.5 ? 750 : 500}
                className="w-full h-auto object-cover transition-transform duration-300 hover:scale-105"
                data-ai-hint={image.imageHint}
              />
            </div>
          ) : null
        )}
      </div>
    </div>
  );
}
