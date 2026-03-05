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
      
      <CulinaryTeaser />
      <PaellaNights />
      <GalleryPreview />
      <ContactSnippet />
    </>
  );
}
