import HeroSection from '@/components/home/hero-section';
import CulinaryTeaser from '@/components/home/culinary-teaser';
import GalleryPreview from '@/components/home/gallery-preview';
import ContactSnippet from '@/components/home/contact-snippet';
import PaellaNights from '@/components/home/paella-nights';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  return (
    <>
      <HeroSection />

      <section className="bg-foreground">
        <div className="container text-center py-6">
          <p className="text-sm md:text-base font-semibold tracking-wider text-[#b89b5e]">
            Mediterrane Küche · Raffinierte, wöchentlich wechselnde Tapas · Ausgesuchte Weine
          </p>
        </div>
      </section>
      
      <CulinaryTeaser />
      <PaellaNights />
      <GalleryPreview />
      <ContactSnippet />
    </>
  );
}
