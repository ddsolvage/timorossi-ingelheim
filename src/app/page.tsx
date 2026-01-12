import HeroSection from '@/components/home/hero-section';
import CulinaryTeaser from '@/components/home/culinary-teaser';
import TakeawayTeaser from '@/components/home/takeaway-teaser';
import CateringTeaser from '@/components/home/catering-teaser';
import GalleryPreview from '@/components/home/gallery-preview';
import ArtPreview from '@/components/home/art-preview';
import ContactSnippet from '@/components/home/contact-snippet';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  return (
    <>
      <HeroSection />

      <section className="bg-secondary/30">
        <div className="container text-center py-6">
          <p className="text-sm md:text-base font-semibold tracking-wider text-muted-foreground">
            Mediterrane Küche · Raffinierte, wöchentlich wechselnde Tapas · Ausgesuchte Weine
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 text-center">
        <div className="container max-w-3xl mx-auto">
           <h2 className="font-headline text-3xl font-bold md:text-4xl">
              Ingelheims kleines Wohnzimmer
            </h2>
            <p className="mt-6 text-muted-foreground text-lg">
              Bei uns im Timorossi geht es um mehr als nur gutes Essen. Es geht um die Freude am Zusammensein, um herzliche Gastfreundschaft und um die kleinen Momente, die das Leben besonders machen. Fühlen Sie sich wie zu Hause – nur mit besserem Wein.
            </p>
        </div>
      </section>
      
      <CulinaryTeaser />
      <TakeawayTeaser />
      <CateringTeaser />
      <GalleryPreview />
      <ArtPreview />
      <ContactSnippet />
    </>
  );
}
