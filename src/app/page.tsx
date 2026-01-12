import HeroSection from '@/components/home/hero-section';
import CulinaryTeaser from '@/components/home/culinary-teaser';
import TakeawayTeaser from '@/components/home/takeaway-teaser';
import CateringTeaser from '@/components/home/catering-teaser';
import GalleryPreview from '@/components/home/gallery-preview';
import ArtPreview from '@/components/home/art-preview';
import ContactSnippet from '@/components/home/contact-snippet';

export default function Home() {
  return (
    <>
      <HeroSection />
      <CulinaryTeaser />
      <TakeawayTeaser />
      <CateringTeaser />
      <GalleryPreview />
      <ArtPreview />
      <ContactSnippet />
    </>
  );
}
