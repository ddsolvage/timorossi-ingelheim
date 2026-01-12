import HeroSection from '@/components/home/hero-section';
import CulinaryTeaser from '@/components/home/culinary-teaser';
import TakeawayTeaser from '@/components/home/takeaway-teaser';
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
      
      <CulinaryTeaser />
      <TakeawayTeaser />
      <GalleryPreview />
      <ArtPreview />
      <ContactSnippet />
    </>
  );
}
