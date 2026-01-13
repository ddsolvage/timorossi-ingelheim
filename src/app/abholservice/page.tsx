'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CONTACT_INFO } from "@/lib/constants";
import { Phone, Clock, ShoppingBag, CheckCircle, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function AbholservicePage() {
    const heroImage = PlaceHolderImages.find((img) => img.id === 'takeaway');

    const steps = [
        {
            icon: ShoppingBag,
            title: "1. Auswählen",
            description: "Wählen Sie Ihre Favoriten oder lassen Sie sich überraschen."
        },
        {
            icon: Clock,
            title: "2. Bestellen",
            description: "Telefonisch oder hier online vorbestellen (bis 16:00 Uhr)."
        },
        {
            icon: CheckCircle,
            title: "3. Genießen",
            description: "Abholung zwischen 16:30 und 18:00 Uhr."
        }
    ]

  return (
    <div className="bg-background">
       <section className="relative h-64 md:h-80">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
            placeholder="blur"
            blurDataURL={heroImage.blurDataURL}
          />
        )}
        <div className="absolute inset-0 bg-black/60" />
        <div className="container relative h-full flex flex-col justify-center items-center text-center text-white">
          <h1 className="font-headline text-4xl font-bold md:text-5xl">Tapasfreuden für zu Hause</h1>
          <p className="mt-4 max-w-2xl">Genießen Sie unsere raffinierten Tapas und mediterranen Köstlichkeiten ganz bequem, wo immer Sie möchten.</p>
        </div>
      </section>
      
      <div className="container py-16 md:py-24">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-lg text-muted-foreground">
            Manchmal ist es zu Hause am schönsten. Damit Sie dabei nicht auf mediterrane Köstlichkeiten verzichten müssen, bieten wir Ihnen unseren "Tapasfreuden"-Abholservice an.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-20 text-center">
            {steps.map(step => (
                <div key={step.title}>
                    <div className="flex justify-center mb-4">
                        <div className="p-4 bg-primary/10 rounded-full">
                            <step.icon className="w-8 h-8 text-primary" />
                        </div>
                    </div>
                    <h3 className="font-headline text-xl font-bold">{step.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
                </div>
            ))}
        </div>

        <div className="mt-24">
            <Card className="max-w-2xl mx-auto shadow-lg">
                <CardContent className="p-8 text-center">
                    <h2 className="font-headline text-3xl font-bold">Jetzt bestellen</h2>
                    <p className="mt-2 text-muted-foreground">Wählen Sie Ihren Weg zu den Tapasfreuden.</p>
                    <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
                         <Button size="lg" asChild>
                            <Link href="/kontakt?anliegen=Abholung">Online vorbestellen</Link>
                        </Button>
                        <Button size="lg" variant="outline" asChild>
                            <a href={`tel:${CONTACT_INFO.phone1}`}>
                                <Phone className="mr-2 h-4 w-4" />
                                Telefonisch bestellen
                            </a>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
