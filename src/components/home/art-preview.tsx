import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function ArtPreview() {
  const artImage1 = PlaceHolderImages.find((img) => img.id === 'art-1');
  const artImage2 = PlaceHolderImages.find((img) => img.id === 'art-2');
  const artImage3 = PlaceHolderImages.find((img) => img.id === 'art-3');

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start mb-12">
            <div>
                 <p className="text-sm font-semibold tracking-widest text-primary uppercase mb-2">Kultur</p>
                 <h2 className="font-headline text-3xl font-bold md:text-4xl">
                    Kunst im Raum
                </h2>
            </div>
            <div className="text-muted-foreground md:pt-4">
                <p>
                    Wir sind mehr als nur ein Restaurant. Im Timorossi verschmelzen kulinarische Genüsse mit visueller Inspiration. Entdecken Sie wechselnde Ausstellungen faszinierender Kunstfotografie, die unser Ambiente bereichern und eine einzigartige, kultivierte Atmosphäre schaffen.
                </p>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 md:grid-rows-2 gap-4 md:h-[600px]">
            {artImage1 && (
                <div className="md:col-span-1 md:row-span-2 relative overflow-hidden rounded-lg aspect-[4/5] md:aspect-auto">
                    <Image
                        src={artImage1.imageUrl}
                        alt={artImage1.description}
                        fill
                        className="object-cover"
                        data-ai-hint={artImage1.imageHint}
                        placeholder="blur"
                        blurDataURL={artImage1.blurDataURL}
                    />
                </div>
            )}
             <div className="md:col-span-1 md:row-span-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {artImage2 && (
                    <div className="relative overflow-hidden rounded-lg aspect-square">
                        <Image
                            src={artImage2.imageUrl}
                            alt={artImage2.description}
                            fill
                            className="object-cover"
                            data-ai-hint={artImage2.imageHint}
                            placeholder="blur"
                            blurDataURL={artImage2.blurDataURL}
                        />
                    </div>
                )}
                {artImage3 && (
                    <div className="relative overflow-hidden rounded-lg aspect-square">
                        <Image
                            src={artImage3.imageUrl}
                            alt={artImage3.description}
                            fill
                            className="object-cover"
                            data-ai-hint={artImage3.imageHint}
                            placeholder="blur"
                            blurDataURL={artImage3.blurDataURL}
                        />
                    </div>
                )}
            </div>
            <div className="md:col-span-1 md:row-span-1 bg-foreground text-background rounded-lg flex flex-col justify-center items-center text-center p-8 min-h-[250px]">
                 <h3 className="font-headline text-2xl text-[#b89b5e]">Aktuelle Ausstellung</h3>
                 <Button variant="link" asChild className="mt-4 font-semibold tracking-widest text-background">
                    <Link href="/kunst">
                        Entdecken
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                 </Button>
            </div>
        </div>
      </div>
    </section>
  );
}