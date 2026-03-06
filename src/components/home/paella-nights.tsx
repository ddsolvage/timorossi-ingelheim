'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useReservation } from '@/context/reservation-context';

const IconIdeal = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
    </svg>
);

const IconGemeinsam = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
    </svg>
);

const IconSpanisch = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M10.32,6.41L11.5,4.5L14,4.68L15.35,3.62L16.2,3.87L16.2,4.86L17.5,5.17L18.43,5.16L19.5,6L19.24,6.83L17.7,7.18L16.84,8.1L15.9,8.27L15.1,9.6L14.4,9.5L12.91,10.9L12,10.64L11.33,11.38L11.7,12.2L11.1,12.7L10.3,12.1L9.5,12.5L9.3,14.7L8.2,15.2L7,14.6L6.5,14.7L6.2,16.5L5,16.8L3.9,16.2L3.6,15.4L4.3,14.4L3.7,13.2L4.6,12L4.2,11L5.8,9.75L5.7,8.6L6.2,8L7.6,7.7L7.5,6.8L8.3,6.3L10.32,6.41Z" />
    </svg>
);


export default function PaellaNights() {
  const { openModal } = useReservation();
  const paellaImage = PlaceHolderImages.find((img) => img.id === 'culinary-1');

  const features = [
    {
        icon: IconIdeal,
        text: 'IDEAL FÜR GRUPPEN',
        iconColor: '#8f3610',
    },
    {
        icon: IconGemeinsam,
        text: 'GEMEINSAM GENIESSEN',
        iconColor: '#ac1715',
    },
    {
        icon: IconSpanisch,
        text: 'SPANISCHES ERLEBNIS',
        iconColor: '#ea8925'
    }
  ];

  return (
    <section className="relative text-white py-20 md:py-32">
        {paellaImage && (
            <Image
                src={paellaImage.imageUrl}
                alt="Eine große Pfanne mit frischer Paella"
                fill
                className="object-cover"
                data-ai-hint="paella pan"
                sizes="100vw"
                placeholder="blur"
                blurDataURL={paellaImage.blurDataURL}
            />
        )}
        <div className="absolute inset-0 bg-black/60" />

        <div className="container relative z-10 flex flex-col items-center text-center gap-12 md:gap-20">
            
            <div className="bg-[#d1b79f]/90 p-6 md:p-8 rounded-lg max-w-2xl w-full backdrop-blur-sm shadow-xl">
                <h2 className="font-logo text-4xl md:text-5xl font-bold uppercase">
                    <span className="text-[#ac1715]">PA</span> <span className="text-[#ac1715]">LA</span> <span className="text-white [text-shadow:1px_1px_1px_rgba(0,0,0,0.2)]">ABENDE</span>
                </h2>
                <p className="mt-4 text-base md:text-lg text-slate-800">
                    Erleben Sie das Herzstück der spanischen Küche. Unsere Paella wird in riesigen Pfannen frisch zubereitet – ein Erlebnis für alle Sinne.
                </p>
            </div>

            <div className="flex flex-col md:flex-row justify-center items-start md:items-center gap-12 md:gap-16">
                {features.map((feature, index) => (
                    <div key={index} className="flex flex-col items-center gap-4 text-center w-40">
                        <div className="w-28 h-28 rounded-full bg-[#d1b79f] flex items-center justify-center shadow-lg">
                            <feature.icon className="h-14 w-14" style={{ color: feature.iconColor }} />
                        </div>
                        <p className="font-logo text-lg tracking-wider text-white [text-shadow:1px_1px_3px_rgba(0,0,0,0.8)]">{feature.text}</p>
                    </div>
                ))}
            </div>

            <Button 
                size="lg" 
                onClick={openModal} 
                className="mt-4 h-14 px-10 text-lg bg-[#5b6c1d] hover:bg-[#5b6c1d]/90 text-white rounded-full border-2 border-white/80 shadow-xl font-logo tracking-wider"
                style={{
                  textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
                }}
            >
              PAELLA EVENT ANFRAGEN
            </Button>

        </div>
    </section>
  );
}
